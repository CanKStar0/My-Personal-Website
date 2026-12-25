import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  buildSampleCsv,
  buildSampleSql,
  getB2BCategoryProducts,
  getB2BProductDetail,
  getSampleDatasetRows,
  MAX_PUBLIC_CATALOG_ITEMS,
  MAX_PUBLIC_SAMPLE_ROWS,
  queryB2BVehicleCascade,
  searchB2BProductsByCode,
} from "@/lib/wunder-demo";

const QuerySchema = z.object({
  action: z
    .enum(["search", "catalog", "detail", "vehicle-filters", "sample-export"])
    .default("search"),
  q: z.string().trim().max(40).optional(),
  category: z.enum(["all", "yag", "hava", "kabin", "yakit"]).optional(),
  page: z.coerce.number().int().min(1).max(10).optional(),
  limit: z.coerce.number().int().min(1).max(MAX_PUBLIC_CATALOG_ITEMS).optional(),
  slug: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9-]+$/i)
    .optional(),
  make: z.string().trim().max(80).optional(),
  model: z.string().trim().max(120).optional(),
  year: z.string().trim().max(40).optional(),
  engine: z.string().trim().max(120).optional(),
  format: z.enum(["csv", "json", "sql"]).optional(),
});

// Self-hosted VPS sliding-window rate limiter with strict bounded memory cap
interface RateBucket {
  minuteHits: number[];
  hourHits: number[];
  exportHits: number[];
}

const MAX_TRACKED_IPS = 5000;
const MINUTE_WINDOW_MS = 60_000;
const HOUR_WINDOW_MS = 3_600_000;
const MAX_QUERIES_PER_MINUTE = 20;
const MAX_QUERIES_PER_HOUR = 60;
const MAX_EXPORTS_PER_HOUR = 6;

const globalRateStore = globalThis as typeof globalThis & {
  __wunderDemoRateMap?: Map<string, RateBucket>;
};
const rateMap =
  globalRateStore.__wunderDemoRateMap ??
  (globalRateStore.__wunderDemoRateMap = new Map<string, RateBucket>());

const BLOCKED_BOT_UA_PATTERN =
  /(python-requests|python-urllib|aiohttp|httpx|scrapy|curl\/|wget\/|go-http-client|node-fetch|undici|axios\/|postmanruntime|insomnia|libwww-perl|java\/|okhttp|apache-httpclient|phantomjs|slimerjs|headlesschrome)/i;

const PRIVATE_NO_INDEX_HEADERS = {
  "Cache-Control": "no-store, private, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
} as const;

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "unknown";
}

function isSameOriginBrowserRequest(
  request: NextRequest,
  allowDirectNavigation: boolean
): boolean {
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || ua.length < 12 || BLOCKED_BOT_UA_PATTERN.test(ua)) {
    return false;
  }

  const secFetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (secFetchSite === "same-origin") {
    return true;
  }
  if (allowDirectNavigation && secFetchSite === "none") {
    return true;
  }

  // Fallback check via Origin / Referer host match
  const requestHost = request.nextUrl.host.toLowerCase();
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  for (const candidate of [origin, referer]) {
    if (!candidate) continue;
    try {
      if (new URL(candidate).host.toLowerCase() === requestHost) {
        return true;
      }
    } catch {
      // ignore malformed URL
    }
  }

  return false;
}

function checkRateLimit(
  ip: string,
  isExport: boolean
): { allowed: true } | { allowed: false; retryAfterSec: number; message: string } {
  const now = Date.now();

  if (rateMap.size >= MAX_TRACKED_IPS) {
    // Evict stale entries first to keep memory bounded
    for (const [key, bucket] of rateMap.entries()) {
      const latest = Math.max(
        bucket.hourHits[bucket.hourHits.length - 1] ?? 0,
        bucket.exportHits[bucket.exportHits.length - 1] ?? 0
      );
      if (now - latest > HOUR_WINDOW_MS) {
        rateMap.delete(key);
      }
    }
    if (rateMap.size >= MAX_TRACKED_IPS) {
      const oldestKey = rateMap.keys().next().value;
      if (oldestKey) rateMap.delete(oldestKey);
    }
  }

  const bucket: RateBucket = rateMap.get(ip) ?? {
    minuteHits: [],
    hourHits: [],
    exportHits: [],
  };

  bucket.minuteHits = bucket.minuteHits.filter((t) => now - t < MINUTE_WINDOW_MS);
  bucket.hourHits = bucket.hourHits.filter((t) => now - t < HOUR_WINDOW_MS);
  bucket.exportHits = bucket.exportHits.filter((t) => now - t < HOUR_WINDOW_MS);

  if (isExport) {
    if (bucket.exportHits.length >= MAX_EXPORTS_PER_HOUR) {
      const oldest = bucket.exportHits[0] ?? now;
      const retryAfterSec = Math.max(
        30,
        Math.ceil((HOUR_WINDOW_MS - (now - oldest)) / 1000)
      );
      rateMap.set(ip, bucket);
      return {
        allowed: false,
        retryAfterSec,
        message:
          "Saatlik örnek dosya indirme limitine ulaştınız. Tam veri seti veya 5 kodluk özel Excel testi için aşağıdaki formu kullanabilirsiniz.",
      };
    }
    bucket.exportHits.push(now);
    rateMap.set(ip, bucket);
    return { allowed: true };
  }

  if (bucket.minuteHits.length >= MAX_QUERIES_PER_MINUTE) {
    const oldest = bucket.minuteHits[0] ?? now;
    const retryAfterSec = Math.max(
      10,
      Math.ceil((MINUTE_WINDOW_MS - (now - oldest)) / 1000)
    );
    rateMap.set(ip, bucket);
    return {
      allowed: false,
      retryAfterSec,
      message:
        "Çok hızlı sorgu gönderildi. Lütfen kısa bir süre bekleyip tekrar deneyin.",
    };
  }

  if (bucket.hourHits.length >= MAX_QUERIES_PER_HOUR) {
    const oldest = bucket.hourHits[0] ?? now;
    const retryAfterSec = Math.max(
      60,
      Math.ceil((HOUR_WINDOW_MS - (now - oldest)) / 1000)
    );
    rateMap.set(ip, bucket);
    return {
      allowed: false,
      retryAfterSec,
      message:
        "Canlı vitrin saatlik sorgu limitine (60 sorgu/saat) ulaştınız. Kendi 5 filtre kodunuz için ücretsiz tam Excel testi talep edebilirsiniz.",
    };
  }

  bucket.minuteHits.push(now);
  bucket.hourHits.push(now);
  rateMap.set(ip, bucket);
  return { allowed: true };
}

export async function GET(request: NextRequest) {
  const rawParams = Object.fromEntries(request.nextUrl.searchParams.entries());
  const parsed = QuerySchema.safeParse(rawParams);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Geçersiz sorgu parametresi." },
      { status: 400, headers: PRIVATE_NO_INDEX_HEADERS }
    );
  }

  const { action, q, category, page, limit, slug, make, model, year, engine, format } =
    parsed.data;
  const isExport = action === "sample-export";

  // 1. Block automated scraping scripts & cross-origin hotlinking
  if (!isSameOriginBrowserRequest(request, isExport)) {
    return NextResponse.json(
      {
        error:
          "Otomatik veri çekimi engellenmiştir. Canlı önizleme yalnızca canpolatkaya.com/demo/oto-filtre üzerinden kullanılabilir.",
      },
      { status: 403, headers: PRIVATE_NO_INDEX_HEADERS }
    );
  }

  // 2. Enforce per-IP sliding-window rate limits
  const ip = getClientIp(request);
  const rateCheck = checkRateLimit(ip, isExport);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: rateCheck.message, rateLimited: true },
      {
        status: 429,
        headers: {
          ...PRIVATE_NO_INDEX_HEADERS,
          "Retry-After": String(rateCheck.retryAfterSec),
        },
      }
    );
  }

  // 3. Hardened data handlers with strict architectural caps
  if (action === "search") {
    const queryStr = q ?? "";
    const normalizedLen = queryStr.replace(/[^a-zA-Z0-9]/g, "").length;
    if (normalizedLen < 4) {
      return NextResponse.json(
        {
          error:
            "Tam kod eşleşmesi için en az 4 karakterlik filtre veya OEM kodu girin (ör. W 75/3, 55261437).",
          products: [],
        },
        { status: 400, headers: PRIVATE_NO_INDEX_HEADERS }
      );
    }
    const products = searchB2BProductsByCode(queryStr);
    return NextResponse.json(
      { query: queryStr, products, exactMatchOnly: true },
      { headers: PRIVATE_NO_INDEX_HEADERS }
    );
  }

  if (action === "catalog") {
    if ((page ?? 1) > 1) {
      return NextResponse.json(
        {
          error:
            "Canlı vitrinde veri güvenliği nedeniyle kategori başına yalnızca ilk 16 kayıt önizlenebilir. Tam 3.124 ürünlük veri seti için teklif isteyebilirsiniz.",
          previewLocked: true,
        },
        { status: 403, headers: PRIVATE_NO_INDEX_HEADERS }
      );
    }
    return NextResponse.json(
      getB2BCategoryProducts(category ?? "all", 1, limit ?? MAX_PUBLIC_CATALOG_ITEMS),
      { headers: PRIVATE_NO_INDEX_HEADERS }
    );
  }

  if (action === "detail") {
    if (!slug) {
      return NextResponse.json(
        { error: "Geçerli bir ürün kodu gerekli." },
        { status: 400, headers: PRIVATE_NO_INDEX_HEADERS }
      );
    }
    const detail = getB2BProductDetail(slug);
    if (!detail) {
      return NextResponse.json(
        { error: "Ürün bulunamadı." },
        { status: 404, headers: PRIVATE_NO_INDEX_HEADERS }
      );
    }
    return NextResponse.json(detail, { headers: PRIVATE_NO_INDEX_HEADERS });
  }

  if (action === "vehicle-filters") {
    if (!make) {
      return NextResponse.json(
        {
          models: [],
          years: [],
          engines: [],
          products: [],
          totalMatched: 0,
          previewCapped: false,
        },
        { headers: PRIVATE_NO_INDEX_HEADERS }
      );
    }
    const result = queryB2BVehicleCascade(
      make,
      model || undefined,
      year || undefined,
      engine || undefined
    );
    return NextResponse.json(result, { headers: PRIVATE_NO_INDEX_HEADERS });
  }

  if (action === "sample-export") {
    const fmt = format ?? "csv";
    if (fmt === "json") {
      const rows = getSampleDatasetRows(MAX_PUBLIC_SAMPLE_ROWS);
      return new NextResponse(JSON.stringify(rows, null, 2), {
        status: 200,
        headers: {
          ...PRIVATE_NO_INDEX_HEADERS,
          "Content-Type": "application/json; charset=utf-8",
          "Content-Disposition":
            'attachment; filename="oto-filtre-ornek-veri-24-satir.json"',
        },
      });
    }
    if (fmt === "sql") {
      const sql = buildSampleSql(12);
      return new NextResponse(sql, {
        status: 200,
        headers: {
          ...PRIVATE_NO_INDEX_HEADERS,
          "Content-Type": "text/plain; charset=utf-8",
          "Content-Disposition":
            'attachment; filename="oto-filtre-ornek-sema.sql"',
        },
      });
    }
    const csv = buildSampleCsv(MAX_PUBLIC_SAMPLE_ROWS);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        ...PRIVATE_NO_INDEX_HEADERS,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="oto-filtre-ornek-veri-24-satir.csv"',
      },
    });
  }

  return NextResponse.json(
    { error: "Geçersiz işlem." },
    { status: 400, headers: PRIVATE_NO_INDEX_HEADERS }
  );
}
