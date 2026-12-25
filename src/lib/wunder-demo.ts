import fs from "node:fs";
import path from "node:path";

export const MAX_PUBLIC_CATALOG_ITEMS = 16;
export const MAX_PUBLIC_SEARCH_RESULTS = 6;
export const MAX_PUBLIC_VEHICLE_PRODUCTS = 8;
export const MAX_PUBLIC_DETAIL_OEMS = 6;
export const MAX_PUBLIC_DETAIL_RIVALS = 8;
export const MAX_PUBLIC_DETAIL_VEHICLES = 8;
export const MAX_PUBLIC_SAMPLE_ROWS = 24;

export interface B2BWunderProduct {
  slug: string;
  wunder_code: string;
  filter_type: string;
  category: "yag" | "hava" | "kabin" | "yakit";
  category_label: string;
  local_image: string | null;
  subtitle: string;
  stock_count: number;
  list_price: number;
  discount_percent: number;
  net_price: number;
  oem_count: number;
  rival_count: number;
  sample_oems: { brand: string; code: string }[];
  sample_rivals: { brand: string; code: string }[];
}

export interface B2BProductVehicle {
  make: string;
  model: string;
  years: string;
  engine: string;
}

export interface B2BProductDetail {
  product: B2BWunderProduct;
  oems: { brand: string; code: string }[];
  rivals: { brand: string; code: string }[];
  vehicles: B2BProductVehicle[];
  totalOems: number;
  totalRivals: number;
  totalVehicles: number;
  isPreviewCapped: true;
}

interface CompactProduct {
  s: string;
  w: string;
  c: "yag" | "hava" | "kabin" | "yakit";
  cl: string;
  img: string | null;
  sub: string;
  lp: number;
  d: number;
  np: number;
  stk: number;
  o: [string, string][];
  r: [string, string][];
  t: string[];
}

// brand -> model_series -> [years, engine_label, slugs[]]
type CompactVehicleTree = Record<
  string,
  Record<string, [string, string, string[]][]>
>;

let cachedCompact: CompactProduct[] | null = null;
let cachedB2BMap: Map<string, B2BWunderProduct> | null = null;
let cachedCompactMap: Map<string, CompactProduct> | null = null;
let cachedSearchIndex: Map<string, Set<string>> | null = null;
let cachedVehicleTree: CompactVehicleTree | null = null;

export function normalizeCodeLoose(value: string): string {
  return (value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function loadCompactProducts(): CompactProduct[] {
  if (cachedCompact) return cachedCompact;
  const jsonPath = path.join(process.cwd(), "src", "data", "wunder-master-b2b.json");
  const raw = fs.readFileSync(jsonPath, "utf-8");
  cachedCompact = JSON.parse(raw) as CompactProduct[];
  return cachedCompact;
}

function toB2B(p: CompactProduct): B2BWunderProduct {
  return {
    slug: p.s,
    wunder_code: p.w,
    filter_type: p.cl,
    category: p.c,
    category_label: p.cl,
    local_image: p.img,
    subtitle: p.sub,
    stock_count: p.stk,
    list_price: p.lp,
    discount_percent: p.d,
    net_price: p.np,
    oem_count: p.o.length,
    rival_count: p.r.length,
    sample_oems: p.o.slice(0, 2).map(([brand, code]) => ({ brand, code })),
    sample_rivals: p.r.slice(0, 2).map(([brand, code]) => ({ brand, code })),
  };
}

function getMaps(): {
  b2bMap: Map<string, B2BWunderProduct>;
  compactMap: Map<string, CompactProduct>;
} {
  if (cachedB2BMap && cachedCompactMap) {
    return { b2bMap: cachedB2BMap, compactMap: cachedCompactMap };
  }
  const b2bMap = new Map<string, B2BWunderProduct>();
  const compactMap = new Map<string, CompactProduct>();
  for (const p of loadCompactProducts()) {
    b2bMap.set(p.s, toB2B(p));
    compactMap.set(p.s, p);
  }
  cachedB2BMap = b2bMap;
  cachedCompactMap = compactMap;
  return { b2bMap, compactMap };
}

function loadVehicleTree(): CompactVehicleTree {
  if (cachedVehicleTree) return cachedVehicleTree;
  const jsonPath = path.join(process.cwd(), "src", "data", "wunder-vehicles-b2b.json");
  const raw = fs.readFileSync(jsonPath, "utf-8");
  cachedVehicleTree = JSON.parse(raw) as CompactVehicleTree;
  return cachedVehicleTree;
}

export interface B2BCatalogStats {
  totalProducts: number;
  totalSearchCodes: number;
  totalOemCodes: number;
  totalRivalCodes: number;
  totalRivalBrands: number;
  totalVehicleBrands: number;
  totalVehicles: number;
  topRivalBrands: { brand: string; count: number }[];
  categoryCounts: {
    all: number;
    yag: number;
    hava: number;
    kabin: number;
    yakit: number;
  };
}

export function getB2BCatalogStats(): B2BCatalogStats {
  const all = loadCompactProducts();
  const tree = loadVehicleTree();
  let totalVehicles = 0;
  for (const models of Object.values(tree)) {
    for (const rows of Object.values(models)) {
      totalVehicles += rows.length;
    }
  }
  const uniqueTokens = new Set<string>();
  const rivalBrandCounts = new Map<string, number>();
  let totalOemCodes = 0;
  let totalRivalCodes = 0;
  const counts = { all: all.length, yag: 0, hava: 0, kabin: 0, yakit: 0 };

  for (const p of all) {
    counts[p.c] += 1;
    totalOemCodes += p.o.length;
    totalRivalCodes += p.r.length;
    for (const [brand] of p.r) {
      if (!brand) continue;
      rivalBrandCounts.set(brand, (rivalBrandCounts.get(brand) ?? 0) + 1);
    }
    for (const t of p.t) uniqueTokens.add(t);
  }

  const topRivalBrands = [...rivalBrandCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 14)
    .map(([brand, count]) => ({ brand, count }));

  return {
    totalProducts: all.length,
    totalSearchCodes: uniqueTokens.size,
    totalOemCodes,
    totalRivalCodes,
    totalRivalBrands: rivalBrandCounts.size,
    totalVehicleBrands: Object.keys(tree).length,
    totalVehicles,
    topRivalBrands,
    categoryCounts: counts,
  };
}

function isUniquePhoto(p: CompactProduct): boolean {
  if (!p.img) return false;
  if (p.img.includes("supabase.co") || p.img.includes("motoec.com")) return true;
  const fallbackMap: Record<string, string> = {
    "wy-800": "/images/demo/wunder/wy-800.png",
    "wh-303": "/images/demo/wunder/wh-303.jpg",
    "wpk-109": "/images/demo/wunder/wpk-109.jpg",
    "wb-708": "/images/demo/wunder/wb-708.jpg",
  };
  if (p.img.startsWith("/images/demo/wunder/")) {
    const isFallbackImg = Object.values(fallbackMap).includes(p.img);
    return !isFallbackImg || fallbackMap[p.s] === p.img;
  }
  return false;
}

function sortByDataRichness(list: CompactProduct[]): CompactProduct[] {
  return [...list].sort((a, b) => {
    const aScore =
      (isUniquePhoto(a) ? 200 : 0) +
      Math.min(a.r.length, 60) +
      Math.min(a.o.length, 40);
    const bScore =
      (isUniquePhoto(b) ? 200 : 0) +
      Math.min(b.r.length, 60) +
      Math.min(b.o.length, 40);
    return bScore - aScore;
  });
}

export function getB2BProducts(limit = MAX_PUBLIC_CATALOG_ITEMS): B2BWunderProduct[] {
  const safeLimit = Math.min(Math.max(1, limit), MAX_PUBLIC_CATALOG_ITEMS);
  const all = loadCompactProducts();
  return sortByDataRichness(all).slice(0, safeLimit).map(toB2B);
}

/**
 * Anti-scraping hardened public catalog preview:
 * Always capped to MAX_PUBLIC_CATALOG_ITEMS (page 1 only) so bulk pagination dumps are impossible.
 */
export function getB2BCategoryProducts(
  category: string,
  page = 1,
  limit = MAX_PUBLIC_CATALOG_ITEMS
): {
  products: B2BWunderProduct[];
  total: number;
  page: number;
  hasMore: boolean;
  previewLocked: boolean;
  previewLimit: number;
} {
  const all = loadCompactProducts();
  const filtered =
    category && category !== "all"
      ? all.filter((p) => p.c === category)
      : all;
  const prioritized = sortByDataRichness(filtered);
  const safeLimit = Math.min(Math.max(1, limit), MAX_PUBLIC_CATALOG_ITEMS);
  const safePage = Math.max(1, Math.min(1, page));

  return {
    products: prioritized.slice(0, safeLimit).map(toB2B),
    total: filtered.length,
    page: safePage,
    hasMore: false,
    previewLocked: filtered.length > safeLimit,
    previewLimit: safeLimit,
  };
}

/**
 * Anti-scraping hardened product detail preview:
 * Returns exact verified counts (totalOems, totalRivals, totalVehicles) while capping exposed rows
 * so a genuine buyer can verify data quality without allowing full-dataset extraction.
 */
export function getB2BProductDetail(slug: string): B2BProductDetail | null {
  const { b2bMap, compactMap } = getMaps();
  const b2b = b2bMap.get(slug);
  const raw = compactMap.get(slug);
  if (!b2b || !raw) return null;

  const tree = loadVehicleTree();
  const vehicles: B2BProductVehicle[] = [];
  let totalVehicles = 0;

  for (const [rawMake, models] of Object.entries(tree)) {
    const cleanMake = formatMakeDisplayName(rawMake);
    for (const [modelName, rows] of Object.entries(models)) {
      for (const [rawYear, engLabel, slugs] of rows) {
        if (slugs.includes(slug)) {
          totalVehicles += 1;
          if (vehicles.length < MAX_PUBLIC_DETAIL_VEHICLES) {
            vehicles.push({
              make: cleanMake,
              model: modelName,
              years: formatVehicleYearRange(rawYear),
              engine: engLabel,
            });
          }
        }
      }
    }
  }

  return {
    product: b2b,
    oems: raw.o
      .slice(0, MAX_PUBLIC_DETAIL_OEMS)
      .map(([brand, code]) => ({ brand, code })),
    rivals: raw.r
      .slice(0, MAX_PUBLIC_DETAIL_RIVALS)
      .map(([brand, code]) => ({ brand, code })),
    vehicles,
    totalOems: raw.o.length,
    totalRivals: raw.r.length,
    totalVehicles,
    isPreviewCapped: true,
  };
}

function getUnifiedSearchIndex(): Map<string, Set<string>> {
  if (cachedSearchIndex) return cachedSearchIndex;
  const idx = new Map<string, Set<string>>();
  for (const p of loadCompactProducts()) {
    for (const token of p.t) {
      if (!token) continue;
      let set = idx.get(token);
      if (!set) {
        set = new Set<string>();
        idx.set(token, set);
      }
      set.add(p.s);
    }
  }
  cachedSearchIndex = idx;
  return idx;
}

/**
 * Anti-scraping hardened code lookup:
 * Exact normalized code match only (min 4 alphanumeric chars) and hard cap of 6 items.
 * Substring/prefix scanning is intentionally disabled to prevent brute-force dumping.
 */
export function searchB2BProductsByCode(query: string): B2BWunderProduct[] {
  const qLoose = normalizeCodeLoose(query);
  if (qLoose.length < 4) return [];

  const idx = getUnifiedSearchIndex();
  const { b2bMap } = getMaps();
  const matchedSlugs = idx.get(qLoose);
  if (!matchedSlugs || matchedSlugs.size === 0) return [];

  const out: B2BWunderProduct[] = [];
  for (const slug of matchedSlugs) {
    const p = b2bMap.get(slug);
    if (p) {
      out.push(p);
      if (out.length >= MAX_PUBLIC_SEARCH_RESULTS) break;
    }
  }
  return out;
}

const MAKE_DISPLAY_OVERRIDES: Record<string, string> = {
  "VW (VOLKSWAGEN)": "Volkswagen",
  "MERCEDES-BENZ": "Mercedes-Benz",
  "DACIA (RENAULT GROUP)": "Dacia",
  "MINI (BMW GROUP)": "Mini",
  "CHEVROLET EUROPE / DAEWOO (GM)": "Chevrolet (Avrupa / Daewoo)",
  "CHEVROLET": "Chevrolet",
  "LADA (SHIGULI)": "Lada",
  "LANCIA (LANCIA AUTOBIANCHI)": "Lancia",
  "MG (SAIC)": "MG",
  "GWM (GREAT WALL)": "Great Wall",
  "EXEED (CHERY)": "Exeed (Chery)",
  "ALFA ROMEO": "Alfa Romeo",
  "ASTON MARTIN": "Aston Martin",
  "LAND ROVER": "Land Rover",
  "SSANGYONG": "SsangYong",
  "ROLLS-ROYCE": "Rolls-Royce",
  "FIAT": "Fiat",
  "FORD": "Ford",
  "OPEL": "Opel",
  "AUDI": "Audi",
  "SEAT": "Seat",
  "JEEP": "Jeep",
  "KIA": "Kia",
  "BMW": "BMW",
  "BYD": "BYD",
  "DS": "DS",
  "MAN": "MAN",
  "DAF": "DAF",
  "GMC": "GMC",
  "JAC": "JAC",
};

const POPULAR_TR_MAKES_ORDER = [
  "Fiat",
  "Renault",
  "Volkswagen",
  "Ford",
  "Opel",
  "Hyundai",
  "Toyota",
  "Peugeot",
  "Citroen",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Dacia",
  "Honda",
  "Skoda",
];

function formatMakeDisplayName(raw: string): string {
  const upper = raw.trim().toUpperCase();
  if (MAKE_DISPLAY_OVERRIDES[upper]) return MAKE_DISPLAY_OVERRIDES[upper];
  const noParens = raw.replace(/\s*\([^)]*\)/g, "").trim();
  if (noParens.length <= 3 && noParens === noParens.toUpperCase()) return noParens;
  return noParens
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getB2BVehiclesIndex(): {
  makes: { make: string; displayName: string }[];
} {
  const tree = loadVehicleTree();
  const makes = Object.keys(tree)
    .map((make) => ({ make, displayName: formatMakeDisplayName(make) }))
    .sort((a, b) => {
      const idxA = POPULAR_TR_MAKES_ORDER.indexOf(a.displayName);
      const idxB = POPULAR_TR_MAKES_ORDER.indexOf(b.displayName);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.displayName.localeCompare(b.displayName, "tr");
    });
  return { makes };
}

function formatVehicleYearRange(raw: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed || trimmed === "Tüm Yıllar") return "Tüm Yıllar";
  const parts = trimmed.split(/\s+-\s+/);
  const extractYear = (d: string) => {
    const m = d.match(/^(\d{4})/);
    return m ? Number(m[1]) : null;
  };
  const yFrom = extractYear(parts[0] ?? "");
  const yTo = extractYear(parts[1] ?? "");

  const fromOpen = !yFrom || yFrom <= 1905;
  const toOpen = !yTo || yTo >= 2999;

  if (fromOpen && toOpen) return "Tüm Yıllar";
  if (fromOpen && yTo) return `${yTo} Öncesi`;
  if (yFrom && toOpen) return `${yFrom} - Günümüz`;
  if (yFrom && yTo) return yFrom === yTo ? `${yFrom}` : `${yFrom} - ${yTo}`;
  return trimmed;
}

/**
 * Anti-scraping hardened vehicle cascade:
 * Requires both make + model before returning any products, and caps returned products to 8
 * while reporting totalMatched honestly.
 */
export function queryB2BVehicleCascade(
  make: string,
  model?: string,
  year?: string,
  engine?: string
): {
  models: string[];
  years: string[];
  engines: string[];
  products: B2BWunderProduct[];
  totalMatched: number;
  previewCapped: boolean;
} {
  const tree = loadVehicleTree();
  const makeNode = tree[make];
  if (!makeNode) {
    return {
      models: [],
      years: [],
      engines: [],
      products: [],
      totalMatched: 0,
      previewCapped: false,
    };
  }

  const models = Object.keys(makeNode).sort((a, b) => a.localeCompare(b, "tr"));
  const yearsSet = new Set<string>();
  const enginesSet = new Set<string>();
  const matchedSlugs = new Set<string>();

  if (model && makeNode[model]) {
    for (const [rawYear, engLabel, slugs] of makeNode[model]) {
      const cleanYear = formatVehicleYearRange(rawYear);
      yearsSet.add(cleanYear);
      if (year && cleanYear !== year) continue;
      enginesSet.add(engLabel);
      if (engine && engLabel !== engine) continue;
      for (const s of slugs) matchedSlugs.add(s);
    }
  }

  const { b2bMap } = getMaps();
  const catOrder: Record<B2BWunderProduct["category"], number> = {
    yag: 0,
    hava: 1,
    kabin: 2,
    yakit: 3,
  };
  const products: B2BWunderProduct[] = [];
  if (model && makeNode[model]) {
    for (const slug of matchedSlugs) {
      const p = b2bMap.get(slug);
      if (!p) continue;
      if (p.wunder_code.toUpperCase().includes("LIFETIME-FILTER")) continue;
      products.push(p);
    }
  }
  products.sort(
    (a, b) =>
      catOrder[a.category] - catOrder[b.category] ||
      a.wunder_code.localeCompare(b.wunder_code, "tr")
  );

  const totalMatched = products.length;
  const capped = products.slice(0, MAX_PUBLIC_VEHICLE_PRODUCTS);

  return {
    models,
    years: [...yearsSet].sort((a, b) => a.localeCompare(b, "tr")),
    engines: [...enginesSet].sort((a, b) => a.localeCompare(b, "tr")),
    products: capped,
    totalMatched,
    previewCapped: totalMatched > capped.length,
  };
}

export interface SampleExportRow {
  referans_kodu: string;
  kategori: string;
  aciklama: string;
  toplam_oem_sayisi: number;
  ornek_oem_kodlari: string;
  toplam_rakip_kod_sayisi: number;
  ornek_rakip_muadiller: string;
  gorsel_dosyasi: string;
}

export function getSampleDatasetRows(limit = MAX_PUBLIC_SAMPLE_ROWS): SampleExportRow[] {
  const safeLimit = Math.min(Math.max(1, limit), MAX_PUBLIC_SAMPLE_ROWS);
  const all = loadCompactProducts();
  const categories: CompactProduct["c"][] = ["yag", "hava", "kabin", "yakit"];
  const perCategory = Math.max(1, Math.floor(safeLimit / categories.length));
  const picked: CompactProduct[] = [];

  for (const cat of categories) {
    const rich = sortByDataRichness(all.filter((p) => p.c === cat));
    picked.push(...rich.slice(0, perCategory));
  }

  return picked.slice(0, safeLimit).map((p) => ({
    referans_kodu: p.w,
    kategori: p.cl,
    aciklama: p.sub,
    toplam_oem_sayisi: p.o.length,
    ornek_oem_kodlari: p.o
      .slice(0, 3)
      .map(([brand, code]) => `${brand}: ${code}`)
      .join(" | "),
    toplam_rakip_kod_sayisi: p.r.length,
    ornek_rakip_muadiller: p.r
      .slice(0, 4)
      .map(([brand, code]) => `${brand}: ${code}`)
      .join(" | "),
    gorsel_dosyasi: p.img ? path.basename(p.img) : "",
  }));
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? "");
  if (str.includes(";") || str.includes('"') || str.includes("\n")) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function buildSampleCsv(limit = MAX_PUBLIC_SAMPLE_ROWS): string {
  const rows = getSampleDatasetRows(limit);
  const headers = [
    "Referans Kodu",
    "Kategori",
    "Açıklama",
    "Toplam OEM Sayısı",
    "Örnek OEM Kodları (İlk 3)",
    "Toplam Rakip Kod Sayısı",
    "Örnek Rakip / Muadil Kodları (İlk 4)",
    "Görsel Dosyası",
  ];
  const lines = [
    headers.map(escapeCsvCell).join(";"),
    ...rows.map((r) =>
      [
        r.referans_kodu,
        r.kategori,
        r.aciklama,
        r.toplam_oem_sayisi,
        r.ornek_oem_kodlari,
        r.toplam_rakip_kod_sayisi,
        r.ornek_rakip_muadiller,
        r.gorsel_dosyasi,
      ]
        .map(escapeCsvCell)
        .join(";")
    ),
  ];
  return `\uFEFF${lines.join("\r\n")}`;
}

export function buildSampleSql(limit = 12): string {
  const rows = getSampleDatasetRows(Math.min(limit, 12));
  const escapeSql = (val: string) => `'${val.replaceAll("'", "''")}'`;
  const ddl = [
    "-- Oto Filtre OEM, Rakip Çapraz Kod & Araç Uyumluluk Örnek SQL Şeması",
    "-- Kaynak: canpolatkaya.com/demo/oto-filtre (Tam set: 3.124 ürün, 114.117 kod, 21.517 araç)",
    "",
    "CREATE TABLE IF NOT EXISTS filter_products (",
    "  id SERIAL PRIMARY KEY,",
    "  referans_kodu VARCHAR(64) NOT NULL UNIQUE,",
    "  kategori VARCHAR(64) NOT NULL,",
    "  aciklama TEXT,",
    "  toplam_oem_sayisi INTEGER NOT NULL DEFAULT 0,",
    "  toplam_rakip_kod_sayisi INTEGER NOT NULL DEFAULT 0,",
    "  ornek_oem_kodlari TEXT,",
    "  ornek_rakip_muadiller TEXT,",
    "  gorsel_dosyasi VARCHAR(255)",
    ");",
    "",
  ];
  const inserts = rows.map(
    (r) =>
      `INSERT INTO filter_products (referans_kodu, kategori, aciklama, toplam_oem_sayisi, toplam_rakip_kod_sayisi, ornek_oem_kodlari, ornek_rakip_muadiller, gorsel_dosyasi) VALUES (${escapeSql(r.referans_kodu)}, ${escapeSql(r.kategori)}, ${escapeSql(r.aciklama)}, ${r.toplam_oem_sayisi}, ${r.toplam_rakip_kod_sayisi}, ${escapeSql(r.ornek_oem_kodlari)}, ${escapeSql(r.ornek_rakip_muadiller)}, ${escapeSql(r.gorsel_dosyasi)});`
  );
  return [...ddl, ...inserts].join("\n");
}
