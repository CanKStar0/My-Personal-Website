"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Car,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  FileSpreadsheet,
  Filter,
  Layers,
  Loader2,
  Lock,
  Mail,
  Moon,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sun,
  Table2,
  TrendingUp,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import type {
  B2BCatalogStats,
  B2BProductDetail,
  B2BWunderProduct,
} from "@/lib/wunder-demo";
import { OTO_FILTRE_FAQS } from "@/lib/demos";
import { CONTACT_EMAIL } from "@/lib/site";
import { SearchableSelect } from "./searchable-select";

interface Props {
  initialProducts: B2BWunderProduct[];
  vehicleMakes: { make: string; displayName: string }[];
  stats: B2BCatalogStats;
}

type CategoryTab = "all" | "yag" | "hava" | "kabin" | "yakit";
type ResultViewMode = "cards" | "table" | "json";
type DetailTab = "rival" | "oem" | "vehicles" | "raw";

const QUICK_SEARCH_CODES = [
  { code: "W 75/3", hint: "MANN Yağ" },
  { code: "55261437", hint: "Fiat OEM" },
  { code: "C 2555/2", hint: "MANN Hava" },
  { code: "K 1111A", hint: "Filtron Polen" },
  { code: "WY 500", hint: "Wunder Yağ" },
];

const QUICK_VEHICLE_PRESETS = [
  {
    label: "Fiat Egea 1.6 MultiJet",
    make: "FIAT",
    model: "Tipo / Egea (356)",
    year: "2015 - 2020",
    engine: "1.6 D MultiJet · 1598cc · 120 BG · 08",
  },
  {
    label: "Renault Clio IV 1.5 dCi",
    make: "RENAULT",
    model: "Clio IV",
    year: "2012 - Günümüz",
    engine: "1.5 dCi · 1461cc · 90 BG · 08",
  },
  {
    label: "VW Golf VII 1.6 TDI",
    make: "VW (VOLKSWAGEN)",
    model: "Golf VII (5G1/BA5)",
    year: "2012 - 2017",
    engine: "1.6 TDI · 1598cc · 105 BG · 08",
  },
  {
    label: "Ford Focus III 1.6 TDCi",
    make: "FORD",
    model: "Focus III",
    year: "2011 - Günümüz",
    engine: "1.6 TDCi · 1560cc · 115 BG · 08",
  },
];

const GENERIC_FALLBACK_IMGS = new Set([
  "/images/demo/wunder/wy-800.png",
  "/images/demo/wunder/wh-303.jpg",
  "/images/demo/wunder/wpk-109.jpg",
  "/images/demo/wunder/wb-708.jpg",
]);

const CATEGORY_FALLBACK_IMG: Record<B2BWunderProduct["category"], string> = {
  yag: "/images/demo/wunder/wy-800.png",
  hava: "/images/demo/wunder/wh-303.jpg",
  kabin: "/images/demo/wunder/wpk-109.jpg",
  yakit: "/images/demo/wunder/wb-708.jpg",
};

const SCHEMA_FIELDS = [
  {
    column: "referans_kodu",
    type: "STRING",
    example: "WY 800",
    purpose: "Ana filtre referans kodu (kendi stok kodunuzla eşleştirilebilir)",
  },
  {
    column: "kategori",
    type: "ENUM",
    example: "Yağ / Hava / Polen / Yakıt",
    purpose: "4'lü bakım seti ve pazaryeri kategori ayrımı",
  },
  {
    column: "oem_kodlari",
    type: "1:N TABLO / JSON",
    example: "FIAT 55261437, RENAULT 8200768913...",
    purpose: "Araç üreticisinin orijinal parça numaraları (22.125 eşleşme)",
  },
  {
    column: "rakip_capraz_kodlar",
    type: "1:N TABLO / JSON",
    example: "MANN W 75/3, FILTRON OP 643/3, BOSCH...",
    purpose: "491 filtre markası arası anında muadil çeviri (81.769 eşleşme)",
  },
  {
    column: "arac_uyumluluk",
    type: "1:N TABLO / JSON",
    example: "Fiat · Egea (356) · 2015-2020 · 1.3 MultiJet",
    purpose: "172 marka ve 21.517 araç/motor konfigürasyonu (Trendyol/B2B uyumlu)",
  },
  {
    column: "gorsel_dosyasi",
    type: "STRING / DOSYA",
    example: "wy-800.png",
    purpose: "Ürün koduna bağlı temizlenmiş görsel dosya eşleşmesi",
  },
];

const PACKAGES = [
  {
    id: "paket-1-capraz-kod",
    name: "Paket 1 · Çapraz Kod & OEM Verisi",
    audience: "Toptancılar, plasiyerler ve tezgah satış ekipleri için",
    highlight: false,
    items: [
      "3.124 filtre ürünü + 22.125 OEM numarası",
      "491 filtre markasından 81.769 rakip çapraz kod",
      "Türkçe karakter uyumlu Excel (CSV/XLSX) teslim",
      "Mevcut ERP (Logo, Mikro, Netsis) veya Excel aramasına hazır",
    ],
  },
  {
    id: "paket-2-tam-katalog",
    name: "Paket 2 · Tam Katalog + Araç Uyumluluk",
    audience: "B2B portalları ve Trendyol / Hepsiburada / web satıcıları için",
    highlight: true,
    items: [
      "Paket 1'deki tüm OEM ve rakip çapraz kodlar dahil",
      "172 araç markası & 21.517 araç/motor uyumluluk tablosu",
      "4'lü bakım seti (Yağ-Hava-Polen-Yakıt) araç eşleşmeleri",
      "Excel (CSV) + JSON + SQL veritabanı yedeği + görsel arşivi",
    ],
  },
  {
    id: "paket-3-ozel-eslestirme",
    name: "Paket 3 · Kendi Stok Listenize Özel Eşleştirme",
    audience: "Üreticiler, ithalatçılar ve büyük yedek parça depoları için",
    highlight: false,
    items: [
      "Sizin mevcut Excel stok listenizin 114.117 kodla birebir eşleştirilmesi",
      "IdeaSoft, Ticimax, Trendyol veya kendi B2B sisteminize uygun XML/CSV",
      "Eksik kod analizi ve doluluk raporu (Data Dictionary dahil)",
      "İsteğe bağlı marka bazlı temizleme ve güncelleme desteği",
    ],
  },
];

const emptySubscribe = () => () => {};

function formatNum(n: number): string {
  return new Intl.NumberFormat("tr-TR").format(n);
}

function FilterThumbnail({
  product,
  eager = false,
}: {
  product: B2BWunderProduct;
  eager?: boolean;
}) {
  const fallback = CATEGORY_FALLBACK_IMG[product.category];
  const isMannGeneric =
    product.wunder_code.startsWith("MANN ") &&
    (!product.local_image || GENERIC_FALLBACK_IMGS.has(product.local_image));
  const [src, setSrc] = useState<string>(product.local_image || fallback);

  if (isMannGeneric) {
    return (
      <div className="flex h-28 flex-col items-center justify-center rounded-lg border border-border/60 bg-muted/50 p-3 text-center sm:h-32">
        <span className="font-mono text-xs font-extrabold tracking-wide text-foreground">
          {product.wunder_code}
        </span>
        <span className="mt-1 text-[11px] font-medium text-muted-foreground">
          {product.category_label}
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-28 items-center justify-center rounded-lg border border-border/60 bg-white p-2.5 sm:h-32">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${product.wunder_code} ${product.category_label}`}
        loading={eager ? "eager" : "lazy"}
        referrerPolicy="no-referrer"
        onError={() => {
          if (src !== fallback) setSrc(fallback);
        }}
        className="max-h-24 w-auto object-contain"
      />
    </div>
  );
}

export function DataShowcaseClient({
  initialProducts,
  vehicleMakes,
  stats,
}: Props) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Code search state
  const [codeQuery, setCodeQuery] = useState("");
  const [codeResults, setCodeResults] = useState<B2BWunderProduct[] | null>(
    null
  );
  const [codeError, setCodeError] = useState<string | null>(null);
  const [searchingCode, setSearchingCode] = useState(false);

  // Vehicle cascade state
  const [make, setMake] = useState("");
  const [models, setModels] = useState<string[]>([]);
  const [model, setModel] = useState("");
  const [years, setYears] = useState<string[]>([]);
  const [year, setYear] = useState("");
  const [engines, setEngines] = useState<string[]>([]);
  const [engine, setEngine] = useState("");
  const [vehicleResults, setVehicleResults] = useState<
    B2BWunderProduct[] | null
  >(null);
  const [vehicleError, setVehicleError] = useState<string | null>(null);
  const [searchingVehicle, setSearchingVehicle] = useState(false);

  // Active results display mode (cards / table / json)
  const [resultView, setResultView] = useState<ResultViewMode>("cards");

  // Full browse catalog state (preview-capped to 16 per category for anti-scraping)
  const [categoryTab, setCategoryTab] = useState<CategoryTab>("all");
  const [catalogItems, setCatalogItems] =
    useState<B2BWunderProduct[]>(initialProducts);
  const [catalogTotal, setCatalogTotal] = useState<number>(stats.totalProducts);
  const [loadingCatalog, setLoadingCatalog] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  // Detail inspector modal state
  const [detailModal, setDetailModal] = useState<B2BProductDetail | null>(null);
  const [detailTab, setDetailTab] = useState<DetailTab>("rival");
  const [detailSearch, setDetailSearch] = useState("");
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Lead / 5-code free test form state
  const [selectedPackage, setSelectedPackage] = useState<string>(
    "Paket 2 · Tam Katalog + Araç Uyumluluk"
  );
  const [leadName, setLeadName] = useState("");
  const [leadCompany, setLeadCompany] = useState("");
  const [leadContact, setLeadContact] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadCodes, setLeadCodes] = useState("");
  const [submittingLead, setSubmittingLead] = useState(false);
  const [leadStatus, setLeadStatus] = useState<
    | { kind: "idle" }
    | { kind: "success"; refId: string; mailtoUrl?: string }
    | { kind: "error"; message: string }
  >({ kind: "idle" });

  const codeInputId = useId();
  const makeId = useId();
  const modelId = useId();
  const yearId = useId();
  const engineId = useId();
  const nameInputId = useId();
  const companyInputId = useId();
  const phoneInputId = useId();
  const emailInputId = useId();
  const codesInputId = useId();
  const pkgSelectId = useId();

  // Close modal on Escape
  useEffect(() => {
    if (!detailModal) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDetailModal(null);
        setDetailSearch("");
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [detailModal]);

  const copyText = useCallback(async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success("Panoya kopyalandı.");
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      toast.error("Kopyalama başarısız oldu.");
    }
  }, []);

  async function runCodeSearch(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) {
      setCodeResults(null);
      setCodeError(null);
      return;
    }
    if (trimmed.replace(/[^a-zA-Z0-9]/g, "").length < 4) {
      setCodeError(
        "Tam kod eşleşmesi için en az 4 karakterlik filtre veya OEM kodu yazın (ör. W 75/3, 55261437)."
      );
      return;
    }
    setSearchingCode(true);
    setCodeError(null);
    try {
      const res = await fetch(
        `/api/demo/wunder?action=search&q=${encodeURIComponent(trimmed)}`
      );
      const data = (await res.json().catch(() => ({}))) as {
        products?: B2BWunderProduct[];
        error?: string;
      };
      if (!res.ok) {
        setCodeError(data.error || "Arama servisine ulaşılamadı.");
        return;
      }
      setCodeResults(data.products ?? []);
    } catch {
      setCodeError("Sorgu sırasında bağlantı hatası oluştu. Tekrar deneyin.");
    } finally {
      setSearchingCode(false);
    }
  }

  function handleCodeSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runCodeSearch(codeQuery);
  }

  async function fetchCascade(
    nextMake: string,
    nextModel = "",
    nextYear = "",
    nextEngine = ""
  ) {
    if (!nextMake) return null;
    setSearchingVehicle(true);
    setVehicleError(null);
    try {
      const params = new URLSearchParams({
        action: "vehicle-filters",
        make: nextMake,
      });
      if (nextModel) params.set("model", nextModel);
      if (nextYear) params.set("year", nextYear);
      if (nextEngine) params.set("engine", nextEngine);
      const res = await fetch(`/api/demo/wunder?${params.toString()}`);
      const data = (await res.json().catch(() => ({}))) as {
        models?: string[];
        years?: string[];
        engines?: string[];
        products?: B2BWunderProduct[];
        error?: string;
      };
      if (!res.ok) {
        setVehicleError(data.error || "Araç verisi alınamadı.");
        return null;
      }
      return {
        models: data.models ?? [],
        years: data.years ?? [],
        engines: data.engines ?? [],
        products: data.products ?? [],
      };
    } catch {
      setVehicleError("Araç listesi yüklenemedi. Lütfen tekrar deneyin.");
      return null;
    } finally {
      setSearchingVehicle(false);
    }
  }

  async function onMakeChange(val: string) {
    setMake(val);
    setModel("");
    setYear("");
    setEngine("");
    setYears([]);
    setEngines([]);
    setVehicleResults(null);
    if (!val) {
      setModels([]);
      return;
    }
    const data = await fetchCascade(val);
    if (data) setModels(data.models);
  }

  async function onModelChange(val: string) {
    setModel(val);
    setYear("");
    setEngine("");
    setVehicleResults(null);
    if (!val) {
      setYears([]);
      setEngines([]);
      return;
    }
    const data = await fetchCascade(make, val);
    if (data) {
      setYears(data.years);
      setEngines(data.engines);
    }
  }

  async function onYearChange(val: string) {
    setYear(val);
    setEngine("");
    const data = await fetchCascade(make, model, val);
    if (data) setEngines(data.engines);
  }

  async function onVehicleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!make) return;
    const data = await fetchCascade(make, model, year, engine);
    if (data) {
      setVehicleResults(data.products);
    }
  }

  async function applyQuickVehiclePreset(
    presetMake: string,
    presetModel: string,
    presetYear: string,
    presetEngine: string
  ) {
    setMake(presetMake);
    setModel(presetModel);
    setYear(presetYear);
    setEngine(presetEngine);
    const data = await fetchCascade(
      presetMake,
      presetModel,
      presetYear,
      presetEngine
    );
    if (data) {
      setModels(data.models);
      setYears(data.years);
      setEngines(data.engines);
      setVehicleResults(data.products);
    }
  }

  async function onCategoryChange(nextCat: CategoryTab) {
    setCategoryTab(nextCat);
    setLoadingCatalog(true);
    setCatalogError(null);
    try {
      const res = await fetch(
        `/api/demo/wunder?action=catalog&category=${nextCat}&page=1&limit=16`
      );
      const data = (await res.json().catch(() => ({}))) as {
        products?: B2BWunderProduct[];
        total?: number;
        error?: string;
      };
      if (!res.ok) {
        setCatalogError(data.error || "Katalog yüklenemedi.");
        return;
      }
      setCatalogItems(data.products ?? []);
      setCatalogTotal(data.total ?? 0);
    } catch {
      setCatalogError("Katalog verisi yüklenirken hata oluştu.");
    } finally {
      setLoadingCatalog(false);
    }
  }

  async function openProductDetail(product: B2BWunderProduct) {
    setLoadingDetail(true);
    setDetailTab("rival");
    setDetailSearch("");
    try {
      const res = await fetch(
        `/api/demo/wunder?action=detail&slug=${encodeURIComponent(product.slug)}`
      );
      const payload = (await res.json().catch(() => ({}))) as B2BProductDetail & {
        error?: string;
      };
      if (!res.ok) {
        toast.error(payload.error || "Çapraz kod detayı yüklenemedi.");
        return;
      }
      setDetailModal(payload);
    } catch {
      toast.error("Çapraz kod detayı yüklenemedi.");
    } finally {
      setLoadingDetail(false);
    }
  }

  function jumpToQuoteWithPackage(pkgName: string) {
    setSelectedPackage(pkgName);
    const el = document.getElementById("ucretsiz-test");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleLeadSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (leadName.trim().length < 2) {
      setLeadStatus({
        kind: "error",
        message: "Lütfen adınızı soyadınızı girin.",
      });
      return;
    }
    if (!leadEmail.trim().includes("@")) {
      setLeadStatus({
        kind: "error",
        message: "Örnek Excel'i iletebilmem için geçerli bir e-posta girin.",
      });
      return;
    }
    if (leadCodes.trim().length < 3) {
      setLeadStatus({
        kind: "error",
        message:
          "Test etmek istediğiniz en az 1 filtre kodu veya ihtiyacınızı yazın.",
      });
      return;
    }

    setSubmittingLead(true);
    setLeadStatus({ kind: "idle" });

    const compiledMessage = [
      `[Oto Filtre Veri Seti — 5 Kod Ücretsiz Test & Teklif Talebi]`,
      `İlgilenilen Paket: ${selectedPackage}`,
      `Telefon / WhatsApp: ${leadContact.trim() || "Belirtilmedi"}`,
      `Test Edilecek Filtre Kodları / Not:`,
      leadCodes.trim(),
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName.trim(),
          email: leadEmail.trim(),
          company: leadCompany.trim() || "Oto Filtre / Yedek Parça Firması",
          service: "e-ticaret-urun-veri-aktarimi",
          delivery: "database",
          budgetRange: "undecided",
          timeline: "asap",
          message: compiledMessage,
          locale: "tr",
          website: "",
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.success) {
        throw new Error(payload?.error?.message || "Gönderim başarısız oldu.");
      }

      setLeadStatus({
        kind: "success",
        refId: payload.data?.referenceId ?? "ALINDI",
        mailtoUrl:
          payload.data?.delivery === "mailto_fallback"
            ? payload.data?.mailtoUrl
            : undefined,
      });
      toast.success("Talebiniz alındı. Örnek eşleştirme en kısa sürede iletilecek.");
    } catch {
      setLeadStatus({
        kind: "error",
        message: `Form gönderilemedi. Doğrudan ${CONTACT_EMAIL} adresine e-posta gönderebilirsiniz.`,
      });
    } finally {
      setSubmittingLead(false);
    }
  }

  // Decide which active query list to display in the preview workbench
  const activeSearchMeta = useMemo(() => {
    if (vehicleResults !== null) {
      const makeLabel =
        vehicleMakes.find((m) => m.make === make)?.displayName ?? make;
      const cats = new Set(vehicleResults.map((p) => p.category));
      return {
        kind: "vehicle" as const,
        title: `${makeLabel}${model ? ` · ${model}` : ""}${year ? ` (${year})` : ""}${engine ? ` · ${engine}` : ""}`,
        products: vehicleResults,
        hasFullSet: cats.size === 4,
        categoryCount: cats.size,
      };
    }
    if (codeResults !== null) {
      return {
        kind: "code" as const,
        title: `"${codeQuery}" için çapraz kod eşleşmeleri`,
        products: codeResults,
        hasFullSet: false,
        categoryCount: new Set(codeResults.map((p) => p.category)).size,
      };
    }
    return null;
  }, [vehicleResults, codeResults, vehicleMakes, make, model, year, engine, codeQuery]);

  const activeJsonPreview = useMemo(() => {
    const list = activeSearchMeta
      ? activeSearchMeta.products.slice(0, 5)
      : catalogItems.slice(0, 4);
    return JSON.stringify(
      list.map((p) => ({
        referans_kodu: p.wunder_code,
        kategori: p.category_label,
        aciklama: p.subtitle,
        toplam_oem_sayisi: p.oem_count,
        ornek_oemler: p.sample_oems,
        toplam_rakip_kod_sayisi: p.rival_count,
        ornek_rakip_muadiller: p.sample_rivals,
        gorsel_dosyasi: p.local_image ? p.local_image.split("/").pop() : null,
      })),
      null,
      2
    );
  }, [activeSearchMeta, catalogItems]);

  const filteredDetailRivals = useMemo(() => {
    if (!detailModal) return [];
    const q = detailSearch.trim().toLocaleLowerCase("tr-TR");
    if (!q) return detailModal.rivals;
    return detailModal.rivals.filter(
      (r) =>
        r.brand.toLocaleLowerCase("tr-TR").includes(q) ||
        r.code.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [detailModal, detailSearch]);

  const filteredDetailOems = useMemo(() => {
    if (!detailModal) return [];
    const q = detailSearch.trim().toLocaleLowerCase("tr-TR");
    if (!q) return detailModal.oems;
    return detailModal.oems.filter(
      (o) =>
        o.brand.toLocaleLowerCase("tr-TR").includes(q) ||
        o.code.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [detailModal, detailSearch]);

  const filteredDetailVehicles = useMemo(() => {
    if (!detailModal) return [];
    const q = detailSearch.trim().toLocaleLowerCase("tr-TR");
    if (!q) return detailModal.vehicles;
    return detailModal.vehicles.filter(
      (v) =>
        v.make.toLocaleLowerCase("tr-TR").includes(q) ||
        v.model.toLocaleLowerCase("tr-TR").includes(q) ||
        v.engine.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [detailModal, detailSearch]);

  function renderProductCard(product: B2BWunderProduct, eager = false) {
    return (
      <article
        key={product.slug}
        className="flex min-w-0 flex-col justify-between rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-brand-red/50 sm:p-4"
      >
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="truncate text-xs font-semibold text-muted-foreground">
              {product.category_label}
            </span>
            <span className="shrink-0 text-xs font-bold tabular-nums text-brand-red">
              {product.oem_count + product.rival_count} kod
            </span>
          </div>

          <FilterThumbnail key={product.slug} product={product} eager={eager} />

          <div className="mt-3 space-y-1">
            <h3 className="font-jakarta text-base font-extrabold tracking-tight text-foreground">
              {product.wunder_code}
            </h3>
            <p className="line-clamp-1 text-xs text-muted-foreground">
              {product.subtitle}
            </p>
          </div>

          {/* Data density counters */}
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-2.5 text-xs tabular-nums">
            <div>
              <div className="text-muted-foreground">OEM Eşleşme</div>
              <div className="font-jakarta text-sm font-extrabold text-foreground">
                {product.oem_count} adet
              </div>
            </div>
            <div>
              <div className="text-muted-foreground">Rakip Muadil</div>
              <div className="font-jakarta text-sm font-extrabold text-foreground">
                {product.rival_count} adet
              </div>
            </div>
          </div>

          {/* Top real rival cross-references */}
          {product.sample_rivals.length > 0 && (
            <div className="mt-2.5 space-y-1 border-t border-border/70 pt-2 text-[11px]">
              <div className="font-semibold text-muted-foreground">
                Örnek Rakip Karşılıkları:
              </div>
              <div className="space-y-0.5 text-foreground">
                {product.sample_rivals.slice(0, 2).map((r, idx) => (
                  <div
                    key={`${r.brand}-${r.code}-${idx}`}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="truncate font-medium text-muted-foreground">
                      {r.brand}
                    </span>
                    <span className="shrink-0 font-mono font-bold">
                      {r.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => openProductDetail(product)}
          className="mt-3.5 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-muted/60 px-3 text-xs font-bold text-foreground transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white"
        >
          <Database className="size-3.5 shrink-0" aria-hidden="true" />
          <span>Tüm Çapraz Kodları &amp; Araçları Gör</span>
        </button>
      </article>
    );
  }

  function renderResultsTable(products: B2BWunderProduct[]) {
    return (
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="border-b border-border bg-muted/70 text-muted-foreground">
            <tr>
              <th className="px-3.5 py-2.5 font-bold">referans_kodu</th>
              <th className="px-3.5 py-2.5 font-bold">kategori</th>
              <th className="px-3.5 py-2.5 font-bold">oem_sayisi</th>
              <th className="px-3.5 py-2.5 font-bold">ornek_oemler</th>
              <th className="px-3.5 py-2.5 font-bold">rakip_sayisi</th>
              <th className="px-3.5 py-2.5 font-bold">ornek_rakip_muadiller</th>
              <th className="px-3.5 py-2.5 text-right font-bold">İncele</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border tabular-nums">
            {products.map((p) => (
              <tr
                key={p.slug}
                className="transition-colors hover:bg-muted/40"
              >
                <td className="px-3.5 py-2.5 font-mono font-bold text-foreground">
                  {p.wunder_code}
                </td>
                <td className="px-3.5 py-2.5 text-muted-foreground">
                  {p.category_label}
                </td>
                <td className="px-3.5 py-2.5 font-bold text-foreground">
                  {p.oem_count}
                </td>
                <td className="max-w-[210px] truncate px-3.5 py-2.5 font-mono text-[11px] text-muted-foreground">
                  {p.sample_oems.map((o) => `${o.brand} ${o.code}`).join(" | ") ||
                    "—"}
                </td>
                <td className="px-3.5 py-2.5 font-bold text-brand-red">
                  {p.rival_count}
                </td>
                <td className="max-w-[240px] truncate px-3.5 py-2.5 font-mono text-[11px] text-foreground">
                  {p.sample_rivals
                    .map((r) => `${r.brand} ${r.code}`)
                    .join(" | ") || "—"}
                </td>
                <td className="px-3.5 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => openProductDetail(p)}
                    className="inline-flex min-h-8 items-center rounded-md border border-border px-2.5 text-[11px] font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                  >
                    Detay
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* Clean Sticky Header — zero truncation or overlap at 390px / 1024px / 1440px */}
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
              <Database className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="truncate font-jakarta text-sm font-extrabold tracking-tight text-foreground sm:text-base">
                Oto Filtre Veritabanı
              </div>
              <div className="hidden truncate text-[11px] text-muted-foreground sm:block">
                Canpolat Kaya · Canlı Veri Vitrini
              </div>
            </div>
          </a>

          <nav
            aria-label="Sayfa bölümleri"
            className="hidden items-center gap-5 text-xs font-semibold text-muted-foreground lg:flex"
          >
            <a
              href="#canli-veri-testi"
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Canlı Veri Testi
            </a>
            <a
              href="#karsilastirma"
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Karşılaştırma
            </a>
            <a
              href="#paketler"
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Paketler
            </a>
            <a
              href="#sss"
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              SSS
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {mounted && (
              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                aria-label="Tema değiştir"
                className="flex size-10 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-muted"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )}
              </button>
            )}
            <a
              href="#ucretsiz-test"
              className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand-red px-3.5 text-xs font-bold text-white transition-opacity hover:opacity-90 sm:px-4"
            >
              <span>5 Kodunu Test Et</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        {/* Breadcrumb linking back to / and /demolar hub */}
        <nav
          aria-label="Sayfa yolu"
          className="flex flex-wrap items-center gap-2 pt-5 text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Ana Sayfa
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/demolar"
            className="transition-colors hover:text-foreground"
          >
            Demolar
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-foreground">
            Oto Filtre Veritabanı
          </span>
        </nav>

        {/* HERO SECTION — Crystal-clear positioning: DATA, NOT SOFTWARE */}
        <section className="border-b border-border py-8 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <h1 className="font-jakarta text-3xl font-extrabold leading-tight tracking-tight text-balance text-foreground sm:text-4xl lg:text-[42px]">
                Oto Filtre Toptancıları ve E-Ticaret Satıcıları İçin Hazır OEM,
                Rakip Çapraz Kod &amp; Araç Uyumluluk Veritabanı
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                Burası bir filtre satış sitesi veya aylık abonelikli yazılım
                değildir.{" "}
                <strong className="font-semibold text-foreground">
                  Kendi ERP&apos;nize (Logo, Mikro), B2B portalınıza, Excel
                  listenize veya Trendyol / Hepsiburada mağazanıza
                </strong>{" "}
                doğrudan aktarabileceğiniz, temizlenmiş ve eşleştirilmiş hazır
                veri setinin canlı önizlemesidir.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#canli-veri-testi"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-red px-5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                >
                  <Search className="size-4" aria-hidden="true" />
                  <span>Veriyi Canlı Sorgula</span>
                </a>
                <a
                  href="/api/demo/wunder?action=sample-export&format=csv"
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  <Download className="size-4" aria-hidden="true" />
                  <span>24 Satır Ücretsiz Örnek Excel (CSV)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-card p-4 text-xs">
                <div className="font-jakarta text-sm font-extrabold text-foreground">
                  Neden Ayrı Yazılım Satın Almanız Gerekmiyor?
                </div>
                <ul className="mt-2.5 space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>
                      Tek seferlik veri teslimi — yıllık Euro lisans veya abonelik
                      yok.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>
                      Excel (UTF-8), JSON, SQL veya özel XML formatında anında
                      teslim.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>
                      Önce kendi sattığınız 5 kodu ücretsiz test edin, doğruluğu
                      görün.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4 Verified Dataset Metrics */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="font-jakarta text-2xl font-extrabold tabular-nums text-foreground sm:text-3xl">
                {formatNum(stats.totalProducts)}
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">
                Filtre Referansı (Yağ, Hava, Polen, Yakıt)
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="font-jakarta text-2xl font-extrabold tabular-nums text-brand-red sm:text-3xl">
                {formatNum(stats.totalSearchCodes)}
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">
                Aranabilir OEM &amp; Rakip Kodu ({formatNum(stats.totalRivalBrands)}{" "}
                marka)
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="font-jakarta text-2xl font-extrabold tabular-nums text-foreground sm:text-3xl">
                {formatNum(stats.totalVehicles)}
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">
                Araç / Motor Eşleşmesi ({formatNum(stats.totalVehicleBrands)}{" "}
                marka)
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="font-jakarta text-xl font-extrabold text-foreground sm:text-2xl">
                CSV · SQL · JSON
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground">
                ERP, B2B, Excel ve Pazaryeri Uyumlu Teslimat
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: LIVE DATA EXPLORER */}
        <section id="canli-veri-testi" className="scroll-mt-20 py-10 sm:py-12">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
                Canlı Veri Sorgulama &amp; Ham Tablo Önizleme
              </h2>
              <p className="mt-1 text-sm text-pretty text-muted-foreground">
                Müşterinizin telefonda söylediği rakip/OEM kodunu yazın veya
                araç seçin; satın alacağınız veritabanının gerçek çıktısını hem
                katalog hem Excel/JSON olarak inceleyin.
              </p>
            </div>
          </div>

          {/* Dual Search Workbench */}
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Code Search */}
            <form
              onSubmit={handleCodeSubmit}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 sm:p-5 lg:col-span-5"
            >
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Search
                    className="size-4 text-brand-red"
                    aria-hidden="true"
                  />
                  <h3 className="font-jakarta text-sm font-extrabold text-foreground">
                    1. Rakip veya OEM Koduyla Çapraz Sorgula
                  </h3>
                </div>
                <label
                  htmlFor={codeInputId}
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  MANN, Filtron, Bosch, Mahle, OEM veya Wunder kodu yazın
                </label>
                <div className="flex gap-2">
                  <input
                    id={codeInputId}
                    type="text"
                    value={codeQuery}
                    onChange={(e) => setCodeQuery(e.target.value)}
                    placeholder="Örn: W 75/3, 55261437, C 2555/2"
                    className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={searchingCode}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-red px-4 text-xs font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {searchingCode ? (
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <span>Sorgula</span>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-3.5">
                <div className="mb-1.5 text-[11px] font-semibold text-muted-foreground">
                  Tek tıkla örnek kod dene:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_SEARCH_CODES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setVehicleResults(null);
                        setCodeQuery(item.code);
                        runCodeSearch(item.code);
                      }}
                      className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                    >
                      <span className="font-mono">{item.code}</span>{" "}
                      <span className="text-[10px] text-muted-foreground">
                        ({item.hint})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </form>

            {/* Vehicle Selector */}
            <form
              onSubmit={onVehicleSearchSubmit}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 sm:p-5 lg:col-span-7"
            >
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Car className="size-4 text-brand-red" aria-hidden="true" />
                  <h3 className="font-jakarta text-sm font-extrabold text-foreground">
                    2. Araç Seç → 4&apos;lü Periyodik Bakım Filtrelerini Getir
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <SearchableSelect
                    id={makeId}
                    label="Marka"
                    value={make}
                    placeholder="Seçin"
                    options={vehicleMakes.map((m) => ({
                      value: m.make,
                      label: m.displayName,
                    }))}
                    onChange={onMakeChange}
                  />
                  <SearchableSelect
                    id={modelId}
                    label="Model"
                    value={model}
                    placeholder="Seçin"
                    disabled={!make}
                    options={models.map((m) => ({ value: m, label: m }))}
                    onChange={onModelChange}
                  />
                  <SearchableSelect
                    id={yearId}
                    label="Yıl"
                    value={year}
                    placeholder="Tümü"
                    disabled={!model}
                    options={[
                      { value: "", label: "Tümü" },
                      ...years.map((y) => ({ value: y, label: y })),
                    ]}
                    onChange={onYearChange}
                  />
                  <SearchableSelect
                    id={engineId}
                    label="Motor"
                    value={engine}
                    placeholder="Tümü"
                    disabled={!model}
                    options={[
                      { value: "", label: "Tümü" },
                      ...engines.map((en) => ({ value: en, label: en })),
                    ]}
                    onChange={setEngine}
                  />
                </div>
              </div>

              <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    Hızlı araç testi:
                  </span>
                  {QUICK_VEHICLE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setCodeResults(null);
                        applyQuickVehiclePreset(
                          preset.make,
                          preset.model,
                          preset.year,
                          preset.engine
                        );
                      }}
                      className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={!make || searchingVehicle}
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-foreground px-4 text-xs font-bold text-background transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  {searchingVehicle ? (
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <span>Araç Verisini Getir</span>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Search Errors */}
          {(codeError || vehicleError) && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs text-foreground">
              <span>{codeError || vehicleError}</span>
              <button
                type="button"
                onClick={() => {
                  if (codeError && codeQuery) runCodeSearch(codeQuery);
                  if (vehicleError && make) fetchCascade(make, model, year, engine);
                }}
                className="inline-flex items-center gap-1 font-bold text-brand-red underline"
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                Tekrar Dene
              </button>
            </div>
          )}

          {/* Active Search Results Panel with Cards / Excel Table / JSON Switcher */}
          {activeSearchMeta && (
            <div className="mt-6 space-y-4 rounded-xl border border-brand-red/30 bg-card/70 p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-jakarta text-base font-extrabold text-foreground">
                      {activeSearchMeta.title}
                    </h3>
                    <span className="rounded-md bg-brand-red/10 px-2 py-0.5 text-xs font-bold tabular-nums text-brand-red">
                      {activeSearchMeta.products.length} eşleşme
                    </span>
                  </div>
                  {activeSearchMeta.kind === "vehicle" &&
                    activeSearchMeta.hasFullSet && (
                      <p className="mt-1 text-xs font-medium text-success">
                        4 filtre grubunun tamamı eşleşti (Yağ + Hava + Polen +
                        Yakıt) — tek filtre yerine 4&apos;lü bakım seti
                        oluşturmaya hazır.
                      </p>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* View Switcher */}
                  <div
                    role="tablist"
                    aria-label="Veri görünüm modu"
                    className="inline-flex rounded-lg border border-border bg-background p-0.5 text-xs"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={resultView === "cards"}
                      onClick={() => setResultView("cards")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-semibold transition-colors ${
                        resultView === "cards"
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Layers className="size-3.5" aria-hidden="true" />
                      <span>Katalog</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={resultView === "table"}
                      onClick={() => setResultView("table")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-semibold transition-colors ${
                        resultView === "table"
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Table2 className="size-3.5" aria-hidden="true" />
                      <span>Excel Tablo</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={resultView === "json"}
                      onClick={() => setResultView("json")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-semibold transition-colors ${
                        resultView === "json"
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Code2 className="size-3.5" aria-hidden="true" />
                      <span>JSON</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCodeResults(null);
                      setVehicleResults(null);
                      setCodeQuery("");
                    }}
                    className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    <span>Temizle</span>
                  </button>
                </div>
              </div>

              {activeSearchMeta.products.length === 0 ? (
                <div className="rounded-lg border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                  Bu sorgu için doğrudan eşleşme bulunamadı. Boşluksuz kodla
                  (ör. <code className="font-mono text-foreground">W753</code>)
                  veya yukarıdaki örneklerden biriyle deneyebilirsiniz.
                </div>
              ) : resultView === "cards" ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {activeSearchMeta.products.map((p) =>
                    renderProductCard(p, true)
                  )}
                </div>
              ) : resultView === "table" ? (
                renderResultsTable(activeSearchMeta.products)
              ) : (
                <div className="relative overflow-hidden rounded-xl border border-border bg-background">
                  <div className="flex items-center justify-between border-b border-border px-3.5 py-2 text-xs text-muted-foreground">
                    <span>Gerçek API / JSON Veri Örneği (İlk 5 kayıt)</span>
                    <button
                      type="button"
                      onClick={() => copyText(activeJsonPreview, "active-json")}
                      className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-brand-red"
                    >
                      {copiedKey === "active-json" ? (
                        <Check className="size-3.5 text-success" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                      <span>Kopyala</span>
                    </button>
                  </div>
                  <pre className="max-h-96 overflow-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                    {activeJsonPreview}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Browseable Live Sample Catalog */}
          <div className="mt-8">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ["all", "Tümü", stats.categoryCounts.all],
                    ["yag", "Yağ Filtresi", stats.categoryCounts.yag],
                    ["hava", "Hava Filtresi", stats.categoryCounts.hava],
                    ["kabin", "Polen Filtresi", stats.categoryCounts.kabin],
                    ["yakit", "Yakıt Filtresi", stats.categoryCounts.yakit],
                  ] as [CategoryTab, string, number][]
                ).map(([key, label, count]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onCategoryChange(key)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-bold tabular-nums transition-colors ${
                      categoryTab === key
                        ? "border-brand-red bg-brand-red text-white"
                        : "border-border bg-card text-foreground hover:border-brand-red/60"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={
                        categoryTab === key
                          ? "text-white/80"
                          : "text-muted-foreground"
                      }
                    >
                      ({formatNum(count)})
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
                <span>
                  {formatNum(catalogItems.length)} / {formatNum(catalogTotal)}{" "}
                  kayıt gösteriliyor
                </span>
                <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
                  <button
                    type="button"
                    onClick={() => setResultView("cards")}
                    aria-label="Kart görünümü"
                    className={`rounded px-2 py-1 text-[11px] font-bold ${
                      resultView === "cards"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground"
                    }`}
                  >
                    Kart
                  </button>
                  <button
                    type="button"
                    onClick={() => setResultView("table")}
                    aria-label="Tablo görünümü"
                    className={`rounded px-2 py-1 text-[11px] font-bold ${
                      resultView === "table"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground"
                    }`}
                  >
                    Excel Tablo
                  </button>
                </div>
              </div>
            </div>

            {catalogError ? (
              <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-5 text-sm">
                {catalogError}{" "}
                <button
                  type="button"
                  onClick={() => onCategoryChange(categoryTab)}
                  className="font-bold text-brand-red underline"
                >
                  Tekrar dene
                </button>
              </div>
            ) : loadingCatalog && catalogItems.length === 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-72 animate-pulse rounded-xl border border-border bg-muted/50"
                  />
                ))}
              </div>
            ) : resultView === "table" ? (
              renderResultsTable(catalogItems)
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {catalogItems.map((p, idx) => renderProductCard(p, idx < 8))}
              </div>
            )}

            {catalogTotal > catalogItems.length && (
              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <Lock className="size-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <div className="font-jakarta text-sm font-extrabold text-foreground">
                      Canlı Vitrinde İlk {formatNum(catalogItems.length)} /{" "}
                      {formatNum(catalogTotal)} Kayıt Önizleniyor
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Veri güvenliği ve toplu kazıma (scraping) koruması
                      nedeniyle canlı vitrinde her kategoride ilk{" "}
                      {formatNum(catalogItems.length)} kayıt açık gösterilir.
                      Yukarıdan istediğiniz tam kodu veya aracı canlı test
                      edebilir, tüm {formatNum(stats.totalProducts)} ürünlük
                      veri seti için 5 kodluk ücretsiz doğrulama
                      isteyebilirsiniz.
                    </p>
                  </div>
                </div>
                <a
                  href="#ucretsiz-test"
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-brand-red px-4 text-xs font-bold text-white transition-opacity hover:opacity-90"
                >
                  <span>Tam Veri Setini Aç</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 2: HOW FILTER WHOLESALERS MAKE MORE MONEY WITH THIS DATA */}
        <section
          id="satis-etkisi"
          className="scroll-mt-20 border-t border-border py-12"
        >
          <div className="max-w-2xl">
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
              Bu Veri Bir Filtre Toptancısının Satışını Nasıl Artırır?
            </h2>
            <p className="mt-2 text-sm text-pretty text-muted-foreground">
              Oto yedek parçada en büyük ciro kaybı ürün eksikliğinden değil,
              depoda duran muadil ürünün saniyesinde bulunamamasından kaynaklanır.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <TrendingUp
                className="size-5 text-brand-red"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-jakarta text-base font-extrabold text-foreground">
                &quot;Yok&quot; Deyip Kaçan Satışı Kurtarın
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                Bayi MANN, Filtron, Bosch veya OEM kodu sorduğunda,{" "}
                <strong className="text-foreground">491 markalık</strong> çapraz
                tablodan kendi deponuzdaki muadil ürünü 1 saniyede bulursunuz.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <Filter className="size-5 text-brand-red" aria-hidden="true" />
              <h3 className="mt-3 font-jakarta text-base font-extrabold text-foreground">
                Tek Filtre Yerine 4&apos;lü Bakım Seti
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                Yağ filtresi soran bayiye o aracın hava, polen ve yakıt
                filtrelerini de aynı ekrandan çıkarıp sepet tutarını 3–4 katına
                çıkarırsınız.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <ShieldCheck
                className="size-5 text-brand-red"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-jakarta text-base font-extrabold text-foreground">
                Pazaryeri Görünürlüğü &amp; Sıfır İade
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                Trendyol, Hepsiburada, N11 ve web sitenizde 21.517 araç
                uyumluluk eşleşmesiyle üst sıralara çıkıp yanlış parça iadesini
                kesersiniz.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <FileSpreadsheet
                className="size-5 text-brand-red"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-jakarta text-base font-extrabold text-foreground">
                Yıllık Euro Lisansı ve Veri Girişi Yok
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                Personelin aylarca Excel doldurması veya yıllık Euro bazlı
                katalog aboneliği ödemesi gerekmez. Tek seferde temiz veriyi
                teslim alırsınız.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: DATA COVERAGE, RIVAL BRANDS & SCHEMA DICTIONARY */}
        <section
          id="veri-semasi"
          className="scroll-mt-20 border-t border-border py-12"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
                Veri Kapsamı &amp; İndirilebilir Örnek Dosyalar
              </h2>
              <p className="text-sm text-pretty text-muted-foreground">
                Satın almadan önce verinin gerçek sütun yapısını kendi
                bilgisayarınızda açıp test edebilirsiniz. Tüm CSV dosyaları
                Türkçe Excel için UTF-8 BOM kodlamalıdır.
              </p>

              {/* Direct Real Sample Downloads */}
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href="/api/demo/wunder?action=sample-export&format=csv"
                  download
                  className="inline-flex min-h-11 items-center justify-between rounded-xl border border-border bg-card px-4 text-xs font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  <span className="flex items-center gap-2">
                    <FileSpreadsheet
                      className="size-4 text-brand-red"
                      aria-hidden="true"
                    />
                    24 Satır Örnek Excel / CSV İndir
                  </span>
                  <Download className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="/api/demo/wunder?action=sample-export&format=json"
                  download
                  className="inline-flex min-h-11 items-center justify-between rounded-xl border border-border bg-card px-4 text-xs font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  <span className="flex items-center gap-2">
                    <Code2
                      className="size-4 text-brand-red"
                      aria-hidden="true"
                    />
                    24 Satır Örnek JSON İndir (Yazılımcılar İçin)
                  </span>
                  <Download className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="/api/demo/wunder?action=sample-export&format=sql"
                  download
                  className="inline-flex min-h-11 items-center justify-between rounded-xl border border-border bg-card px-4 text-xs font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  <span className="flex items-center gap-2">
                    <Database
                      className="size-4 text-brand-red"
                      aria-hidden="true"
                    />
                    Örnek SQL Tablo Şeması İndir (PostgreSQL / MySQL)
                  </span>
                  <Download className="size-4" aria-hidden="true" />
                </a>
              </div>

              {/* Top Covered Rival Brands (Real Data) */}
              <div className="pt-3">
                <div className="mb-2 text-xs font-bold text-foreground">
                  Çapraz Kodlarda En Yoğun Eşleşen Markalar (Toplam{" "}
                  {formatNum(stats.totalRivalBrands)} marka):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {stats.topRivalBrands.map((b) => (
                    <span
                      key={b.brand}
                      className="rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-semibold tabular-nums text-foreground"
                    >
                      {b.brand}{" "}
                      <span className="text-muted-foreground">
                        ({formatNum(b.count)})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Data Dictionary Table */}
            <div className="lg:col-span-7">
              <div className="overflow-x-auto rounded-xl border border-border bg-card">
                <div className="border-b border-border px-4 py-3">
                  <h3 className="font-jakarta text-sm font-extrabold text-foreground">
                    Veri Sözlüğü (Teslim Edilen Sütun Yapısı)
                  </h3>
                </div>
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead className="border-b border-border bg-muted/60 text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2.5 font-bold">Alan Adı</th>
                      <th className="px-4 py-2.5 font-bold">Tip</th>
                      <th className="px-4 py-2.5 font-bold">Örnek Değer</th>
                      <th className="px-4 py-2.5 font-bold">Kullanım Amacı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {SCHEMA_FIELDS.map((f) => (
                      <tr key={f.column}>
                        <td className="px-4 py-3 font-mono font-bold text-foreground">
                          {f.column}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-brand-red">
                          {f.type}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                          {f.example}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {f.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: COMMERCIAL COMPARISON (ALT INTENT: TECDOC / ANNUAL LICENSE / MANUAL) */}
        <section
          id="karsilastirma"
          className="scroll-mt-24 border-t border-border py-12"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
                Hazır Veri Seti vs Yıllık Katalog Abonelikleri (TecDoc vb.) vs
                Manuel Giriş
              </h2>
              <p className="mt-2 text-sm text-pretty text-muted-foreground">
                Kendi ERP, B2B portalı veya Trendyol / Hepsiburada mağazasına
                doğrudan veri basmak isteyen toptancılar için 3 seçeneğin net
                karşılaştırması.
              </p>
            </div>
            <Link
              href="/blog/tecdoc-alternatifi-oto-filtre-oem-capraz-kod-ve-arac-uyumluluk-veritabani"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-xs font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
            >
              <BookOpen className="size-3.5" aria-hidden="true" />
              <span>Detaylı Karşılaştırma Rehberi</span>
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="border-b border-border bg-muted/60 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-bold">Kriter</th>
                  <th className="px-4 py-3 font-bold text-brand-red">
                    Bu Hazır Veri Seti (Tek Seferlik)
                  </th>
                  <th className="px-4 py-3 font-bold">
                    Yıllık Katalog Lisansları (TecDoc vb.)
                  </th>
                  <th className="px-4 py-3 font-bold">
                    Personelle Manuel Excel Girişi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 font-bold text-foreground">
                    Maliyet Modeli
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Tek seferlik TL ödeme, yenileme yok
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Yıllık Euro bazlı lisans + sorgu kotası
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Aylarca maaş + yüksek hata / iade maliyeti
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-foreground">
                    Veri Sahipliği &amp; Dışa Aktarım
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    CSV, JSON, SQL, XML sizde kalır; sınırsız kullanım
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Kapalı API / ekran; toplu dışa aktarım kısıtlı
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Sizde kalır ama 114 bin kod elle girilemez
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-foreground">
                    Trendyol / Hepsiburada / B2B Aktarımı
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Aynı gün hazır tabloyla toplu yükleme
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Ek entegratör ve özel yazılım maliyeti gerekir
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Ürün başına 5–10 dk, binlerce üründe imkansıza yakın
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-foreground">
                    Kendi Stok Kodunuzla Eşleştirme
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    491 marka üzerinden birebir eşleştirilebilir
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Ayrı mapping yazılımı / danışmanlık gerekir
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Manuel VLOOKUP / tek tek arama gerektirir
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-foreground">
                    Ne Zaman Tercih Edilmeli?
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Filtre toptancıları, B2B siteleri ve pazaryeri satıcıları
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Tüm yedek parça gruplarında şase (VIN) şeması gereken dev
                    distribütörler
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Yalnızca 20–30 SKU satan çok küçük mağazalar
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: 3 DATA PACKAGES */}
        <section
          id="paketler"
          className="scroll-mt-24 border-t border-border py-12"
        >
          <div className="max-w-2xl">
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
              İhtiyacınıza Göre 3 Veri Teslim Paketi
            </h2>
            <p className="mt-2 text-sm text-pretty text-muted-foreground">
              Sadece tezgah/plasiyer araması için çapraz kodları ya da e-ticaret
              ve B2B siteniz için 21.517 araç uyumluluğunu içeren tam seti
              alabilirsiniz.
            </p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-xl border p-5 ${
                  pkg.highlight
                    ? "border-brand-red bg-card"
                    : "border-border bg-card"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-jakarta text-base font-extrabold text-foreground">
                      {pkg.name}
                    </h3>
                    {pkg.highlight && (
                      <span className="shrink-0 rounded bg-brand-red/10 px-2 py-0.5 text-[11px] font-bold text-brand-red">
                        En Çok Tercih Edilen
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {pkg.audience}
                  </p>
                  <ul className="mt-4 space-y-2.5 border-t border-border pt-4 text-xs text-foreground">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 size-3.5 shrink-0 text-success"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => jumpToQuoteWithPackage(pkg.name)}
                  className={`mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-opacity hover:opacity-90 ${
                    pkg.highlight
                      ? "bg-brand-red text-white"
                      : "border border-border bg-background text-foreground hover:border-brand-red hover:text-brand-red"
                  }`}
                >
                  <span>Bu Paket İçin Fiyat &amp; Örnek İste</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: ZERO-RISK HOOK — SEND 5 CODES FOR FREE TEST */}
        <section
          id="ucretsiz-test"
          className="scroll-mt-24 border-t border-border py-12"
        >
          <div className="grid gap-8 rounded-2xl border border-border bg-card p-5 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
                Satın Almadan Önce Kendi Sattığınız 5 Kodu Ücretsiz Test Edin
              </h2>
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                Hangi filtre markasını satıyorsanız (MANN, Filtron, Wunder, Fil,
                Şampiyon, OEM fark etmez) 5 adet ürün kodunuzu gönderin.
                Veritabanımızdan tüm rakip karşılıklarını, OEM numaralarını ve
                uyumlu araç listesini Excel olarak çıkarıp ücretsiz ileteyim.
              </p>

              <div className="space-y-2.5 border-t border-border pt-4 text-xs">
                <div className="font-bold text-foreground">
                  Doğrudan İletişim:
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    "Oto Filtre Veri Seti — 5 Kod Ücretsiz Test Talebi"
                  )}`}
                  className="inline-flex items-center gap-2 font-semibold text-brand-red hover:underline"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <p className="text-muted-foreground">
                  Mesajınıza telefon / WhatsApp numaranızı eklerseniz hazırlanan
                  örnek Excel dosyasını doğrudan WhatsApp&apos;tan da
                  paylaşabilirim.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleLeadSubmit}
              className="space-y-3.5 lg:col-span-7"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameInputId}
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Ad Soyad *
                  </label>
                  <input
                    id={nameInputId}
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Örn: Ahmet Yılmaz"
                    className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor={companyInputId}
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Firma Adı
                  </label>
                  <input
                    id={companyInputId}
                    type="text"
                    value={leadCompany}
                    onChange={(e) => setLeadCompany(e.target.value)}
                    placeholder="Örn: Yılmaz Oto Filtre Toptan"
                    className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={emailInputId}
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    E-posta *
                  </label>
                  <input
                    id={emailInputId}
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="ornek@firma.com"
                    className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor={phoneInputId}
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Telefon / WhatsApp (İsteğe bağlı)
                  </label>
                  <input
                    id={phoneInputId}
                    type="tel"
                    value={leadContact}
                    onChange={(e) => setLeadContact(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={pkgSelectId}
                  className="mb-1 block text-xs font-semibold text-foreground"
                >
                  İlgilendiğiniz Paket
                </label>
                <select
                  id={pkgSelectId}
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value)}
                  className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-brand-red focus:outline-none"
                >
                  {PACKAGES.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={codesInputId}
                  className="mb-1 block text-xs font-semibold text-foreground"
                >
                  Test Etmek İstediğiniz 5 Filtre Kodu (veya Kısa Not) *
                </label>
                <textarea
                  id={codesInputId}
                  required
                  rows={3}
                  value={leadCodes}
                  onChange={(e) => setLeadCodes(e.target.value)}
                  placeholder="Örn: MANN W 75/3, Filtron OP 643/3, 55261437, C 2555/2, K 1111A — Trendyol ve Logo ERP için Excel istiyoruz."
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none"
                />
              </div>

              {leadStatus.kind === "error" && (
                <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-foreground">
                  {leadStatus.message}
                </div>
              )}

              {leadStatus.kind === "success" && (
                <div className="rounded-lg border border-success/40 bg-success/10 px-3.5 py-3 text-xs text-foreground">
                  <div className="font-bold">
                    Talebiniz alındı (Ref: {leadStatus.refId}).
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    Gönderdiğiniz kodların OEM, rakip ve araç eşleştirmelerini
                    hazırlayıp en kısa sürede dönüş yapacağım.
                  </p>
                  {leadStatus.mailtoUrl && (
                    <a
                      href={leadStatus.mailtoUrl}
                      className="mt-2 inline-flex font-bold text-brand-red underline"
                    >
                      E-posta uygulamanızla da hemen göndermek için tıklayın →
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submittingLead}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {submittingLead ? (
                  <Loader2
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Send className="size-4" aria-hidden="true" />
                )}
                <span>5 Kod İçin Ücretsiz Örnek Excel &amp; Fiyat İste</span>
              </button>
            </form>
          </div>
        </section>

        {/* SECTION 7: GEO / AEO FAQ SECTION (Synced 1:1 with FAQPage JSON-LD) */}
        <section
          id="sss"
          className="scroll-mt-24 border-t border-border py-12"
        >
          <div className="max-w-2xl">
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
              Sıkça Sorulan Sorular
            </h2>
            <p className="mt-2 text-sm text-pretty text-muted-foreground">
              Oto filtre veri setinin kapsamı, teslim formatları ve kendi
              stok listenizle eşleştirme süreci hakkında en çok sorulanlar.
            </p>
          </div>

          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            {OTO_FILTRE_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="font-jakarta text-sm font-extrabold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-6 text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            © {new Date().getFullYear()} Canpolat Kaya · Oto Filtre OEM, Çapraz
            Kod &amp; Araç Uyumluluk Veritabanı
          </div>
          <div>
            Veri örnekleri canlı veritabanından çekilir · Teslimat: Excel (CSV)
            / JSON / SQL / XML
          </div>
        </div>
      </footer>

      {/* Loading overlay while fetching modal detail */}
      {loadingDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-5 py-3.5 text-xs font-bold text-foreground shadow-lg">
            <Loader2
              className="size-4 animate-spin text-brand-red"
              aria-hidden="true"
            />
            <span>Çapraz kodlar ve araç listesi yükleniyor...</span>
          </div>
        </div>
      )}

      {/* Enhanced Cross-Reference & Raw Data Inspector Modal */}
      {detailModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-4"
          onClick={() => {
            setDetailModal(null);
            setDetailSearch("");
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${detailModal.product.wunder_code} veri detayı`}
            className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-brand-red">
                  {detailModal.product.category_label}
                </div>
                <h2 className="font-jakarta text-lg font-extrabold text-foreground">
                  {detailModal.product.wunder_code} — Veri Kaydı İnceleme
                </h2>
                <p className="truncate text-xs text-muted-foreground">
                  {detailModal.product.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDetailModal(null);
                  setDetailSearch("");
                }}
                aria-label="Pencereyi kapat"
                className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Tabs + Filter */}
            <div className="flex flex-col gap-2.5 border-b border-border px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5 text-xs">
                {(
                  [
                    [
                      "rival",
                      `Rakip / Muadil (${detailModal.rivals.length} / ${detailModal.totalRivals})`,
                    ],
                    [
                      "oem",
                      `OEM Kodları (${detailModal.oems.length} / ${detailModal.totalOems})`,
                    ],
                    [
                      "vehicles",
                      `Uyumlu Araçlar (${detailModal.vehicles.length} / ${detailModal.totalVehicles})`,
                    ],
                    ["raw", "Örnek JSON"],
                  ] as [DetailTab, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDetailTab(key)}
                    className={`rounded-lg px-3 py-1.5 font-bold tabular-nums transition-colors ${
                      detailTab === key
                        ? "bg-brand-red text-white"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {detailTab !== "raw" && (
                <input
                  type="text"
                  value={detailSearch}
                  onChange={(e) => setDetailSearch(e.target.value)}
                  placeholder="Marka veya kod filtrele..."
                  aria-label="Kayıt içinde filtrele"
                  className="min-h-9 rounded-lg border border-input bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none sm:w-52"
                />
              )}
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {detailTab === "rival" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {filteredDetailRivals.length === 0 ? (
                      <div className="col-span-full py-8 text-center text-xs text-muted-foreground">
                        Gösterilen önizleme içinde eşleşen rakip kodu bulunamadı.
                      </div>
                    ) : (
                      filteredDetailRivals.map((r, i) => (
                        <div
                          key={`${r.brand}-${r.code}-${i}`}
                          className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs"
                        >
                          <span className="truncate font-semibold text-muted-foreground">
                            {r.brand}
                          </span>
                          <span className="shrink-0 font-mono font-bold text-foreground">
                            {r.code}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                  {detailModal.totalRivals > detailModal.rivals.length && (
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground">
                      <Lock
                        className="size-3.5 shrink-0 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>
                        Bu ürüne ait{" "}
                        <strong className="text-foreground">
                          +{detailModal.totalRivals - detailModal.rivals.length}{" "}
                          rakip çapraz kod
                        </strong>{" "}
                        daha veritabanında mevcut (tam veri setinde eksiksiz
                        teslim edilir).
                      </span>
                    </div>
                  )}
                </div>
              )}

              {detailTab === "oem" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {filteredDetailOems.length === 0 ? (
                      <div className="col-span-full py-8 text-center text-xs text-muted-foreground">
                        Gösterilen önizleme içinde eşleşen OEM numarası
                        bulunamadı.
                      </div>
                    ) : (
                      filteredDetailOems.map((o, i) => (
                        <div
                          key={`${o.brand}-${o.code}-${i}`}
                          className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs"
                        >
                          <span className="truncate font-semibold text-muted-foreground">
                            {o.brand}
                          </span>
                          <span className="shrink-0 font-mono font-bold text-foreground">
                            {o.code}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                  {detailModal.totalOems > detailModal.oems.length && (
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground">
                      <Lock
                        className="size-3.5 shrink-0 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>
                        Bu ürüne ait{" "}
                        <strong className="text-foreground">
                          +{detailModal.totalOems - detailModal.oems.length} OEM
                          numarası
                        </strong>{" "}
                        daha tam veri setinde açık teslim edilir.
                      </span>
                    </div>
                  )}
                </div>
              )}

              {detailTab === "vehicles" && (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    {filteredDetailVehicles.length === 0 ? (
                      <div className="py-8 text-center text-xs text-muted-foreground">
                        Gösterilen önizleme içinde eşleşen araç kaydı
                        bulunamadı.
                      </div>
                    ) : (
                      filteredDetailVehicles.map((v, i) => (
                        <div
                          key={`${v.make}-${v.model}-${v.engine}-${i}`}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs"
                        >
                          <div className="font-bold text-foreground">
                            {v.make} · {v.model}
                          </div>
                          <div className="text-muted-foreground tabular-nums">
                            {v.years} · {v.engine}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {detailModal.totalVehicles > detailModal.vehicles.length && (
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground">
                      <Lock
                        className="size-3.5 shrink-0 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>
                        Bu filtreyle uyumlu{" "}
                        <strong className="text-foreground">
                          +{detailModal.totalVehicles - detailModal.vehicles.length}{" "}
                          araç/motor kaydı
                        </strong>{" "}
                        daha tam veri setinde teslim edilir.
                      </span>
                    </div>
                  )}
                </div>
              )}

              {detailTab === "raw" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      Tek ürün için önizleme JSON kaydı (korumalı örnek)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          JSON.stringify(
                            {
                              referans_kodu: detailModal.product.wunder_code,
                              kategori: detailModal.product.category_label,
                              aciklama: detailModal.product.subtitle,
                              toplam_oem_sayisi: detailModal.totalOems,
                              ornek_oem_kodlari: detailModal.oems,
                              toplam_rakip_kod_sayisi: detailModal.totalRivals,
                              ornek_rakip_capraz_kodlar: detailModal.rivals,
                              toplam_uyumlu_arac_sayisi:
                                detailModal.totalVehicles,
                              ornek_uyumlu_araclar: detailModal.vehicles,
                            },
                            null,
                            2
                          ),
                          "modal-json"
                        )
                      }
                      className="inline-flex items-center gap-1 font-bold text-foreground hover:text-brand-red"
                    >
                      {copiedKey === "modal-json" ? (
                        <Check className="size-3.5 text-success" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                      <span>JSON Kopyala</span>
                    </button>
                  </div>
                  <pre className="max-h-96 overflow-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground">
                    {JSON.stringify(
                      {
                        referans_kodu: detailModal.product.wunder_code,
                        kategori: detailModal.product.category_label,
                        aciklama: detailModal.product.subtitle,
                        toplam_oem_sayisi: detailModal.totalOems,
                        ornek_oem_kodlari: detailModal.oems,
                        toplam_rakip_kod_sayisi: detailModal.totalRivals,
                        ornek_rakip_capraz_kodlar: detailModal.rivals,
                        toplam_uyumlu_arac_sayisi: detailModal.totalVehicles,
                        ornek_uyumlu_araclar: detailModal.vehicles,
                      },
                      null,
                      2
                    )}
                  </pre>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/30 px-5 py-3 text-xs">
              <span className="text-muted-foreground">
                Kapatmak için <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px]">ESC</kbd> tuşuna basabilirsiniz.
              </span>
              <button
                type="button"
                onClick={() => {
                  const code = detailModal.product.wunder_code;
                  setDetailModal(null);
                  setLeadCodes((prev) =>
                    prev ? `${prev}, ${code}` : `${code} ve benzeri filtre kodlarımız için tam veri teklifi istiyoruz.`
                  );
                  document
                    .getElementById("ucretsiz-test")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-brand-red px-3.5 font-bold text-white transition-opacity hover:opacity-90"
              >
                <span>Bu Veri Seti İçin Teklif Al</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
