"use client";

import React, { useCallback, useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import {
  Car,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Download,
  FileSpreadsheet,
  Headphones,
  Heart,
  Home,
  LogIn,
  LogOut,
  Minus,
  Moon,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sun,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import type {
  B2BCatalogStats,
  B2BProductDetail,
  B2BWunderProduct,
} from "@/lib/wunder-demo";
import { B2BProductCard } from "./b2b-product-card";
import { SearchableSelect } from "./searchable-select";
import { B2BAuthModal } from "./b2b-auth-modal";
import { B2BAdminPanel } from "./b2b-admin-panel";
import { B2BOrderReceiptModal } from "./b2b-order-receipt-modal";
import { B2BQuickOrderModal } from "./b2b-quick-order-modal";
import {
  DEFAULT_DEALERS,
  type B2BDealerAccount,
  type B2BOrderRecord,
  type CustomXrefEntry,
  type ProductOverride,
} from "./b2b-types";

interface Props {
  initialProducts: B2BWunderProduct[];
  vehicleMakes: { make: string; displayName: string }[];
  stats: B2BCatalogStats;
}

type NavSection = "home" | "products" | "orders" | "account" | "admin";
type CategoryTab = "all" | "yag" | "hava" | "kabin" | "yakit";

interface CartItem {
  product: B2BWunderProduct;
  qty: number;
}

const INITIAL_ORDERS: B2BOrderRecord[] = [
  {
    id: "WND-2026-1042",
    date: "24.11.2026",
    dealerName: "Yılmaz Oto Parça Ltd.",
    itemCount: 18,
    subtotal: 4052.08,
    vat: 810.42,
    total: 4862.5,
    status: "Teslim Edildi",
  },
  {
    id: "WND-2026-1089",
    date: "25.11.2026",
    dealerName: "Yılmaz Oto Parça Ltd.",
    itemCount: 10,
    subtotal: 2245.83,
    vat: 449.17,
    total: 2695.0,
    status: "Kargoda",
  },
];

const QUICK_SEARCH_CODES = ["W 75/3", "55261437", "WY 500", "C 2555/2", "K 1111A"];

const emptySubscribe = () => () => {};

function formatTRY(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function B2BStoreClient({ initialProducts, vehicleMakes, stats }: Props) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Navigation, Auth, Admin & Cart Drawer
  const [activeNav, setActiveNav] = useState<NavSection>("home");
  const [dealers, setDealers] = useState<B2BDealerAccount[]>(DEFAULT_DEALERS);
  const [currentUser, setCurrentUser] = useState<B2BDealerAccount | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderNote, setOrderNote] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [orders, setOrders] = useState<B2BOrderRecord[]>(INITIAL_ORDERS);
  const [orderSuccessId, setOrderSuccessId] = useState<string | null>(null);
  const [receiptOrder, setReceiptOrder] = useState<B2BOrderRecord | null>(null);
  const [customProducts, setCustomProducts] = useState<B2BWunderProduct[]>([]);
  const [customXrefs, setCustomXrefs] = useState<Record<string, CustomXrefEntry[]>>({});
  const [productOverrides, setProductOverrides] = useState<Record<string, ProductOverride>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem("gnr_b2b_state_v1");
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.dealers) && parsed.dealers.length) setDealers(parsed.dealers);
        if (Array.isArray(parsed.orders) && parsed.orders.length) setOrders(parsed.orders);
        if (Array.isArray(parsed.customProducts)) setCustomProducts(parsed.customProducts);
        if (parsed.customXrefs && typeof parsed.customXrefs === "object") setCustomXrefs(parsed.customXrefs);
        if (parsed.productOverrides && typeof parsed.productOverrides === "object") setProductOverrides(parsed.productOverrides);
        if (parsed.currentUser) setCurrentUser(parsed.currentUser);
      } catch {
        // ignore corrupted storage
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "gnr_b2b_state_v1",
        JSON.stringify({ dealers, orders, customProducts, customXrefs, productOverrides, currentUser })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [dealers, orders, customProducts, customXrefs, productOverrides, currentUser]);

  // Hidden-index code search
  const [codeQuery, setCodeQuery] = useState("");
  const [codeResults, setCodeResults] = useState<B2BWunderProduct[] | null>(null);
  const [searchingCode, setSearchingCode] = useState(false);

  // MANN-style Vehicle Cascade (Make -> Model -> Year -> Engine -> Search)
  const [make, setMake] = useState("");
  const [models, setModels] = useState<string[]>([]);
  const [model, setModel] = useState("");
  const [years, setYears] = useState<string[]>([]);
  const [year, setYear] = useState("");
  const [engines, setEngines] = useState<string[]>([]);
  const [engine, setEngine] = useState("");
  const [vehicleResults, setVehicleResults] = useState<B2BWunderProduct[] | null>(
    null
  );
  const [searchingVehicle, setSearchingVehicle] = useState(false);

  // Product catalog category filter & full pagination
  const [categoryTab, setCategoryTab] = useState<CategoryTab>("all");
  const [catalogItems, setCatalogItems] =
    useState<B2BWunderProduct[]>(initialProducts);
  const [catalogTotal, setCatalogTotal] = useState<number>(stats.totalProducts);
  const [catalogPage, setCatalogPage] = useState<number>(1);
  const [catalogHasMore, setCatalogHasMore] = useState<boolean>(
    stats.totalProducts > initialProducts.length
  );
  const [loadingCatalog, setLoadingCatalog] = useState(false);

  // OEM & Rival Cross-Reference Detail Modal
  const [detailModal, setDetailModal] = useState<B2BProductDetail | null>(null);
  const [detailTab, setDetailTab] = useState<"oem" | "rival" | "vehicles">("rival");
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [quickOrderOpen, setQuickOrderOpen] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);

  const codeInputId = useId();
  const makeId = useId();
  const modelId = useId();
  const yearId = useId();
  const engineId = useId();

  async function runCodeSearch(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) {
      setCodeResults(null);
      return;
    }
    const qNorm = trimmed.toUpperCase().replace(/[^A-Z0-9]/g, "");
    const localMatches: B2BWunderProduct[] = [];
    for (const cp of customProducts) {
      if (cp.wunder_code.replace(/[^A-Z0-9]/gi, "").toUpperCase().includes(qNorm)) {
        localMatches.push(cp);
      }
    }
    const xrefWunderHits = new Set<string>();
    for (const [wc, entries] of Object.entries(customXrefs)) {
      if (entries.some((e) => e.code.replace(/[^A-Z0-9]/gi, "").toUpperCase().includes(qNorm))) {
        xrefWunderHits.add(wc);
      }
    }
    setSearchingCode(true);
    try {
      const queries = [trimmed, ...xrefWunderHits];
      const apiProducts: B2BWunderProduct[] = [];
      for (const q of queries) {
        const res = await fetch(
          `/api/demo/wunder?action=search&q=${encodeURIComponent(q)}`
        );
        if (res.ok) {
          const data = await res.json();
          apiProducts.push(...(data.products ?? []));
        }
      }
      const seen = new Set<string>();
      const merged: B2BWunderProduct[] = [];
      for (const p of [...localMatches, ...apiProducts]) {
        if (!seen.has(p.slug)) {
          seen.add(p.slug);
          merged.push(p);
        }
      }
      setCodeResults(merged);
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
    try {
      const params = new URLSearchParams({
        action: "vehicle-filters",
        make: nextMake,
      });
      if (nextModel) params.set("model", nextModel);
      if (nextYear) params.set("year", nextYear);
      if (nextEngine) params.set("engine", nextEngine);
      const res = await fetch(`/api/demo/wunder?${params.toString()}`);
      if (!res.ok) return null;
      return (await res.json()) as {
        models: string[];
        years: string[];
        engines: string[];
        products: B2BWunderProduct[];
      };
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

  function addToCart(product: B2BWunderProduct, qty: number) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.slug === product.slug);
      if (existing) {
        return prev.map((i) =>
          i.product.slug === product.slug ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { product, qty }];
    });
  }

  function updateCartQty(slug: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.slug === slug ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  }

  function removeFromCart(slug: string) {
    setCart((prev) => prev.filter((i) => i.product.slug !== slug));
  }

  function toggleFavorite(slug: string) {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  const applyDealerPricing = useCallback(
    (p: B2BWunderProduct): B2BWunderProduct => {
      const ov = productOverrides[p.slug];
      const lp = ov?.list_price ?? p.list_price;
      const stk = ov?.stock_count ?? p.stock_count;
      const disc = currentUser ? currentUser.discountPercent : p.discount_percent;
      return {
        ...p,
        list_price: lp,
        stock_count: stk,
        subtitle: ov?.subtitle ?? p.subtitle,
        discount_percent: disc,
        net_price: Number((lp * (1 - disc / 100)).toFixed(2)),
      };
    },
    [currentUser, productOverrides]
  );

  function completeDemoOrder() {
    if (cart.length === 0) return;
    const lines = cart.map((i) => {
      const priced = applyDealerPricing(i.product);
      return {
        wunder_code: priced.wunder_code,
        category_label: priced.category_label,
        qty: i.qty,
        unit_net_price: priced.net_price,
        line_total: Number((priced.net_price * i.qty).toFixed(2)),
      };
    });
    const totalCount = cart.reduce((acc, i) => acc + i.qty, 0);
    const subtotal = Number(
      lines.reduce((acc, l) => acc + l.line_total, 0).toFixed(2)
    );
    const vat = Number((subtotal * 0.2).toFixed(2));
    const total = Number((subtotal + vat).toFixed(2));
    const newId = `WND-2026-${1090 + orders.length}`;
    const newOrder: B2BOrderRecord = {
      id: newId,
      date: new Date().toLocaleDateString("tr-TR"),
      dealerName: currentUser?.companyName ?? "Misafir Bayi",
      itemCount: totalCount,
      subtotal,
      vat,
      total,
      status: "Hazırlanıyor",
      lines,
      note: orderNote.trim() || undefined,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setOrderNote("");
    setOrderSuccessId(newId);
    setTimeout(() => {
      setOrderSuccessId(null);
      setCartOpen(false);
      setReceiptOrder(newOrder);
      setActiveNav("orders");
    }, 900);
  }

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.qty, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (acc, item) => acc + applyDealerPricing(item.product).net_price * item.qty,
        0
      ),
    [cart, applyDealerPricing]
  );

  async function onCategoryChange(nextCat: CategoryTab) {
    setCategoryTab(nextCat);
    setLoadingCatalog(true);
    try {
      const res = await fetch(
        `/api/demo/wunder?action=catalog&category=${nextCat}&page=1&limit=48`
      );
      if (res.ok) {
        const data = await res.json();
        setCatalogItems(data.products ?? []);
        setCatalogTotal(data.total ?? 0);
        setCatalogPage(1);
        setCatalogHasMore(Boolean(data.hasMore));
      }
    } finally {
      setLoadingCatalog(false);
    }
  }

  async function loadMoreCatalog() {
    if (loadingCatalog || !catalogHasMore) return;
    const nextPage = catalogPage + 1;
    setLoadingCatalog(true);
    try {
      const res = await fetch(
        `/api/demo/wunder?action=catalog&category=${categoryTab}&page=${nextPage}&limit=48`
      );
      if (res.ok) {
        const data = await res.json();
        setCatalogItems((prev) => {
          const seen = new Set(prev.map((p) => p.slug));
          const extra = (data.products ?? []).filter(
            (p: B2BWunderProduct) => !seen.has(p.slug)
          );
          return [...prev, ...extra];
        });
        setCatalogPage(nextPage);
        setCatalogHasMore(Boolean(data.hasMore));
      }
    } finally {
      setLoadingCatalog(false);
    }
  }

  async function openProductDetail(product: B2BWunderProduct) {
    setLoadingDetail(true);
    setDetailTab("rival");
    setDetailModal({
      product,
      oems: [],
      rivals: [],
      vehicles: [],
      totalOems: product.oem_count,
      totalRivals: product.rival_count,
      totalVehicles: 0,
      isPreviewCapped: true,
    });
    try {
      const res = await fetch(
        `/api/demo/wunder?action=detail&slug=${encodeURIComponent(product.slug)}`
      );
      if (res.ok) {
        const data = (await res.json()) as B2BProductDetail;
        const extra = customXrefs[product.wunder_code] ?? [];
        const extraOems = extra
          .filter((x) => x.kind === "OEM")
          .map((x) => ({ brand: x.brand, code: x.code }));
        const extraRivals = extra
          .filter((x) => x.kind === "RAKIP")
          .map((x) => ({ brand: x.brand, code: x.code }));
        setDetailModal({
          ...data,
          oems: [...extraOems, ...data.oems],
          rivals: [...extraRivals, ...data.rivals],
        });
      }
    } finally {
      setLoadingDetail(false);
    }
  }

  function addBatchToCart(items: { product: B2BWunderProduct; qty: number }[]) {
    setCart((prev) => {
      const next = [...prev];
      for (const { product, qty } of items) {
        const idx = next.findIndex((i) => i.product.slug === product.slug);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        } else {
          next.push({ product, qty });
        }
      }
      return next;
    });
  }

  function downloadPriceListCsv() {
    const rows = [
      ["WUNDER Kodu", "Kategori", "Açıklama", "Liste Fiyatı (TL)", "İskonto (%)", "Net Fiyat (TL)", "Stok"],
      ...catalogProducts.map((p) => [
        p.wunder_code,
        p.category_label,
        p.subtitle.replace(/;/g, ","),
        p.list_price.toFixed(2).replace(".", ","),
        String(p.discount_percent).replace(".", ","),
        p.net_price.toFixed(2).replace(".", ","),
        String(p.stock_count),
      ]),
    ];
    const csv = "\uFEFF" + rows.map((r) => r.join(";")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gnr-wunder-fiyat-listesi-${categoryTab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const catalogProducts = [
    ...customProducts.filter(
      (p) => categoryTab === "all" || p.category === categoryTab
    ),
    ...catalogItems,
  ]
    .map(applyDealerPricing)
    .filter((p) => {
      if (onlyFavorites && !favorites.includes(p.slug)) return false;
      if (onlyInStock && p.stock_count <= 0) return false;
      return true;
    });

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* B2B Dealer Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveNav("home")}
              className="flex min-w-0 items-center gap-2 text-left"
            >
              <span className="truncate font-jakarta text-base font-black tracking-tight text-brand-red sm:text-lg">
                Canpolat B2B
              </span>
              <span className="hidden text-xs font-semibold text-muted-foreground sm:inline">
                · Oto Filtre Demo Portalı
              </span>
            </button>

            {/* Desktop Navigation Tabs */}
            <nav
              aria-label="B2B portal menüsü"
              className="hidden items-center gap-1 md:flex"
            >
              {(
                [
                  ["home", "Ana Sayfa", Home],
                  ["products", "Ürünler", Package],
                  ["orders", "Siparişlerim", ClipboardList],
                  ["account", "Cari Hesap", CreditCard],
                  ...(currentUser?.role === "admin"
                    ? ([["admin", "Yönetim", ShieldCheck]] as const)
                    : []),
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveNav(id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    activeNav === id
                      ? "bg-brand-red/10 text-brand-red"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {currentUser ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveNav(currentUser.role === "admin" ? "admin" : "account")
                  }
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs transition-colors hover:border-brand-red sm:px-3"
                >
                  <span className="hidden max-w-32 truncate font-bold text-foreground sm:inline">
                    {currentUser.companyName}
                  </span>
                  <span className="rounded bg-brand-red/10 px-1.5 py-0.5 font-bold text-brand-red">
                    {currentUser.role === "admin"
                      ? "Admin"
                      : `%${currentUser.discountPercent}`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentUser(null);
                    if (activeNav === "admin") setActiveNav("home");
                  }}
                  aria-label="Çıkış Yap"
                  className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-brand-red"
              >
                <LogIn className="size-3.5 text-brand-red" aria-hidden="true" />
                <span>Bayi Girişi</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 sm:gap-2 sm:px-3.5 sm:text-sm"
            >
              <ShoppingCart className="size-4 shrink-0" aria-hidden="true" />
              <span>Sepet</span>
              <span className="rounded bg-white/20 px-1.5 py-0.5 text-xs tabular-nums">
                {cartCount}
              </span>
            </button>

            {mounted && (
              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                aria-label="Tema değiştir"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-muted"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8 md:pb-12">
        {/* HOME & PRODUCTS: Search + Vehicle Lookup + Product Grid */}
        {(activeNav === "home" || activeNav === "products") && (
          <>
            {activeNav === "home" && (
              <section className="grid gap-4 lg:grid-cols-12">
                {/* 1. Hidden-Index Code Search */}
                <div className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:col-span-5">
                  <search>
                    <form onSubmit={handleCodeSubmit} className="space-y-3">
                      <label
                        htmlFor={codeInputId}
                        className="flex items-center gap-2 text-sm font-bold text-foreground"
                      >
                        <Search
                          className="size-4 text-brand-red"
                          aria-hidden="true"
                        />
                        Parça Kodu ile Ara
                      </label>
                      <div className="flex gap-2">
                        <input
                          id={codeInputId}
                          type="search"
                          value={codeQuery}
                          onChange={(e) => {
                            setCodeQuery(e.target.value);
                            if (!e.target.value.trim()) setCodeResults(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && e.nativeEvent.isComposing) {
                              e.preventDefault();
                            }
                          }}
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="search"
                          placeholder="Rakip, OEM veya WUNDER kodu..."
                          className="min-h-11 flex-1 rounded-lg border border-input bg-background px-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground"
                        />
                        <button
                          type="submit"
                          disabled={searchingCode}
                          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-red px-4 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                        >
                          {searchingCode ? "..." : "Bul"}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs text-muted-foreground">
                          Dene:
                        </span>
                        {QUICK_SEARCH_CODES.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              setCodeQuery(c);
                              runCodeSearch(c);
                            }}
                            className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-brand-red"
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </form>
                  </search>
                </div>

                {/* 2. MANN-style Vehicle Lookup: Marka -> Model -> Yil -> Motor -> Ara */}
                <div className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:col-span-7">
                  <form onSubmit={onVehicleSearchSubmit} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm font-bold text-foreground">
                        <Car
                          className="size-4 text-brand-red"
                          aria-hidden="true"
                        />
                        Araç ile Filtre Bul
                      </span>
                      {searchingVehicle && (
                        <span className="text-xs text-muted-foreground">
                          Yükleniyor...
                        </span>
                      )}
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
                        options={models.map((mod) => ({
                          value: mod,
                          label: mod,
                        }))}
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
                          ...engines.map((eng) => ({ value: eng, label: eng })),
                        ]}
                        onChange={(val) => setEngine(val)}
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={!make || searchingVehicle}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-foreground px-6 text-sm font-bold text-background transition-opacity hover:opacity-90 disabled:opacity-45 sm:w-auto"
                      >
                        <Search className="size-4" aria-hidden="true" />
                        <span>Araç Filtrelerini Getir</span>
                      </button>
                    </div>
                  </form>
                </div>
              </section>
            )}

            {/* Active Search Results (Code or Vehicle) */}
            {activeNav === "home" && codeResults !== null && (
              <section className="space-y-3 rounded-xl border border-brand-red/30 bg-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-jakarta text-base font-bold text-foreground text-balance">
                    &ldquo;{codeQuery}&rdquo; Arama Sonucu ({codeResults.length} ürün)
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setCodeQuery("");
                      setCodeResults(null);
                    }}
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground"
                  >
                    Temizle
                  </button>
                </div>

                {codeResults.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Bu kodla eşleşen WUNDER ürünü bulunamadı.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {codeResults.map((p) => (
                      <B2BProductCard
                        key={p.slug}
                        product={applyDealerPricing(p)}
                        isFavorite={favorites.includes(p.slug)}
                        onToggleFavorite={toggleFavorite}
                        onAddToCart={addToCart}
                        onOpenDetail={openProductDetail}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeNav === "home" && vehicleResults !== null && (
              <section className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-jakarta text-base font-bold text-foreground text-balance">
                      Seçilen Araç İçin WUNDER Filtreleri ({vehicleResults.length})
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Yalnızca seçilen araç için WUNDER muadili üretilen filtre kategorileri (Yağ, Hava, Polen, Yakıt) listelenmektedir.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVehicleResults(null)}
                    className="shrink-0 text-xs font-semibold text-muted-foreground hover:text-foreground"
                  >
                    Kapat
                  </button>
                </div>

                {vehicleResults.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Bu araç seçimi için eşleşen ürün bulunamadı.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {vehicleResults.map((p) => (
                      <B2BProductCard
                        key={p.slug}
                        product={applyDealerPricing(p)}
                        isFavorite={favorites.includes(p.slug)}
                        onToggleFavorite={toggleFavorite}
                        onAddToCart={addToCart}
                        onOpenDetail={openProductDetail}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Main Product Catalog Grid */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-semibold text-muted-foreground tabular-nums">
                <span className="text-foreground">
                  {stats.totalProducts.toLocaleString("tr-TR")} Filtre Ürünü
                </span>
                <span>·</span>
                <span>
                  {stats.totalSearchCodes.toLocaleString("tr-TR")} OEM &amp; Çapraz Kod
                </span>
                <span>·</span>
                <span>
                  {stats.totalVehicleBrands.toLocaleString("tr-TR")} Araç Markası
                </span>
                <span>·</span>
                <span>
                  {stats.totalVehicles.toLocaleString("tr-TR")} Araç
                </span>
              </div>

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h1 className="font-jakarta text-xl font-extrabold tracking-tight text-foreground text-balance sm:text-2xl">
                    Ürün Kataloğu
                  </h1>
                  <p className="text-xs text-muted-foreground tabular-nums sm:text-sm">
                    {catalogProducts.length.toLocaleString("tr-TR")} / {catalogTotal.toLocaleString("tr-TR")} WUNDER ürünü listeleniyor
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["all", `Tümü (${stats.categoryCounts.all.toLocaleString("tr-TR")})`],
                      ["yag", `Yağ (${stats.categoryCounts.yag.toLocaleString("tr-TR")})`],
                      ["hava", `Hava (${stats.categoryCounts.hava.toLocaleString("tr-TR")})`],
                      ["kabin", `Polen (${stats.categoryCounts.kabin.toLocaleString("tr-TR")})`],
                      ["yakit", `Yakıt (${stats.categoryCounts.yakit.toLocaleString("tr-TR")})`],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      disabled={loadingCatalog}
                      onClick={() => onCategoryChange(key)}
                      className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        categoryTab === key
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Toolbar: Favorites, In-Stock, Quick Bulk Order, CSV Export */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setOnlyFavorites((v) => !v)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      onlyFavorites
                        ? "border-brand-red bg-brand-red/10 text-brand-red"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Heart
                      className={`size-3.5 ${onlyFavorites ? "fill-brand-red" : ""}`}
                      aria-hidden="true"
                    />
                    <span>Favorilerim ({favorites.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOnlyInStock((v) => !v)}
                    className={`inline-flex min-h-9 items-center rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      onlyInStock
                        ? "border-emerald-600 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Sadece Stoktakiler
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuickOrderOpen(true)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-brand-red"
                  >
                    <FileSpreadsheet className="size-3.5 text-brand-red" aria-hidden="true" />
                    <span>Hızlı Toplu Sipariş</span>
                  </button>
                  <button
                    type="button"
                    onClick={downloadPriceListCsv}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-brand-red"
                  >
                    <Download className="size-3.5 text-brand-red" aria-hidden="true" />
                    <span>Fiyat Listesi (CSV)</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {catalogProducts.map((product) => (
                  <B2BProductCard
                    key={product.slug}
                    product={product}
                    isFavorite={favorites.includes(product.slug)}
                    onToggleFavorite={toggleFavorite}
                    onAddToCart={addToCart}
                    onOpenDetail={openProductDetail}
                  />
                ))}
              </div>

              {catalogHasMore && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    disabled={loadingCatalog}
                    onClick={loadMoreCatalog}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-6 text-sm font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red disabled:opacity-50"
                  >
                    {loadingCatalog
                      ? "Yükleniyor..."
                      : `Daha Fazla Göster (${(catalogTotal - catalogProducts.length).toLocaleString("tr-TR")} ürün daha)`}
                  </button>
                </div>
              )}
            </section>
          </>
        )}

        {/* ORDERS VIEW */}
        {activeNav === "orders" && (
          <section className="space-y-4">
            <h1 className="font-jakarta text-xl font-extrabold tracking-tight text-foreground text-balance sm:text-2xl">
              Siparişlerim
            </h1>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="divide-y divide-border">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="space-y-1">
                      <div className="font-jakarta text-base font-bold text-foreground">
                        {ord.id}
                      </div>
                      <div className="text-xs text-muted-foreground tabular-nums">
                        {ord.date} · {ord.itemCount} adet ürün
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <span className="rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-semibold text-foreground">
                        {ord.status}
                      </span>
                      <span className="font-jakarta text-base font-extrabold text-foreground tabular-nums">
                        {formatTRY(ord.total)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setReceiptOrder(ord)}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-bold text-foreground transition-colors hover:border-brand-red"
                      >
                        Fişi Gör
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ACCOUNT VIEW */}
        {activeNav === "account" && (
          <section className="space-y-5">
            <h1 className="font-jakarta text-xl font-extrabold tracking-tight text-foreground text-balance sm:text-2xl">
              Cari Hesap Özeti
            </h1>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-xs text-muted-foreground">Güncel Bakiye</div>
                <div className="mt-1 font-jakarta text-2xl font-extrabold text-foreground tabular-nums">
                  {formatTRY(currentUser?.balance ?? 14250)}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-xs text-muted-foreground">Açık Hesap Limiti</div>
                <div className="mt-1 font-jakarta text-2xl font-extrabold text-foreground tabular-nums">
                  {formatTRY(currentUser?.creditLimit ?? 150000)}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-xs text-muted-foreground">Tanımlı Bayi İskontosu</div>
                <div className="mt-1 font-jakarta text-2xl font-extrabold text-brand-red tabular-nums">
                  %{currentUser?.discountPercent ?? 53.2}
                </div>
              </div>
            </div>

            {/* Account Ledger / Cari Ekstre */}
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="border-b border-border px-5 py-3.5">
                <h2 className="font-jakarta text-sm font-extrabold text-foreground">
                  Cari Hesap Ekstresi (Son Hareketler)
                </h2>
              </div>
              <div className="divide-y divide-border text-xs">
                {orders.map((ord) => (
                  <div
                    key={`ledger-${ord.id}`}
                    className="flex items-center justify-between gap-3 px-5 py-3"
                  >
                    <div>
                      <div className="font-bold text-foreground">
                        Sipariş Faturası · {ord.id}
                      </div>
                      <div className="text-muted-foreground">
                        {ord.date} · {ord.itemCount} adet filtre
                      </div>
                    </div>
                    <span className="font-bold text-brand-red tabular-nums">
                      -{formatTRY(ord.total)}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-3 px-5 py-3">
                  <div>
                    <div className="font-bold text-foreground">
                      EFT / Havale Tahsilat
                    </div>
                    <div className="text-muted-foreground">
                      20.11.2026 · Garanti Bankası
                    </div>
                  </div>
                  <span className="font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
                    +{formatTRY(10000)}
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ADMIN VIEW */}
        {activeNav === "admin" && currentUser?.role === "admin" && (
          <B2BAdminPanel
            stats={stats}
            dealers={dealers}
            orders={orders}
            customProducts={customProducts}
            productOverrides={productOverrides}
            onAddProduct={(prod) => setCustomProducts((prev) => [prod, ...prev])}
            onUpdateProductOverride={(slug, patch) =>
              setProductOverrides((prev) => ({
                ...prev,
                [slug]: { ...(prev[slug] ?? {}), ...patch },
              }))
            }
            onBulkUpdateOverrides={(updates) =>
              setProductOverrides((prev) => {
                const next = { ...prev };
                for (const [slug, patch] of Object.entries(updates)) {
                  next[slug] = { ...(next[slug] ?? {}), ...patch };
                }
                return next;
              })
            }
            onAddXref={(wc, entry) =>
              setCustomXrefs((prev) => ({
                ...prev,
                [wc]: [...(prev[wc] ?? []), entry],
              }))
            }
            onUpdateOrderStatus={(orderId, status) =>
              setOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, status } : o))
              )
            }
            onViewOrderReceipt={(ord) => setReceiptOrder(ord)}
            onAddDealer={(d) => setDealers((prev) => [...prev, d])}
            onUpdateDealerDiscount={(dealerId, discount) => {
              setDealers((prev) =>
                prev.map((d) =>
                  d.id === dealerId ? { ...d, discountPercent: discount } : d
                )
              );
              if (currentUser.id === dealerId) {
                setCurrentUser({ ...currentUser, discountPercent: discount });
              }
            }}
            onUpdateDealerLimit={(dealerId, limit) => {
              setDealers((prev) =>
                prev.map((d) =>
                  d.id === dealerId ? { ...d, creditLimit: limit } : d
                )
              );
              if (currentUser.id === dealerId) {
                setCurrentUser({ ...currentUser, creditLimit: limit });
              }
            }}
          />
        )}

        {/* Bottom Trust Strip & B2B Footer */}
        <section
          aria-label="Bayi avantajları"
          className="grid grid-cols-2 gap-3 border-t border-border pt-6 sm:grid-cols-4"
        >
          <div className="flex items-start gap-2.5">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-brand-red"
              aria-hidden="true"
            />
            <div>
              <div className="text-xs font-bold text-foreground">
                Orijinal ürünler
              </div>
              <div className="text-xs text-muted-foreground">
                Garantili WUNDER filtreler
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Truck
              className="mt-0.5 size-4 shrink-0 text-brand-red"
              aria-hidden="true"
            />
            <div>
              <div className="text-xs font-bold text-foreground">
                Sipariş takibi
              </div>
              <div className="text-xs text-muted-foreground">
                Anlık sevkiyat durumu
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CreditCard
              className="mt-0.5 size-4 shrink-0 text-brand-red"
              aria-hidden="true"
            />
            <div>
              <div className="text-xs font-bold text-foreground">Açık hesap</div>
              <div className="text-xs text-muted-foreground">
                Cari limit ile hızlı alım
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Headphones
              className="mt-0.5 size-4 shrink-0 text-brand-red"
              aria-hidden="true"
            />
            <div>
              <div className="text-xs font-bold text-foreground">
                Uzman destek
              </div>
              <div className="text-xs text-muted-foreground">
                Parça eşleştirme desteği
              </div>
            </div>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground sm:flex-row">
          <span>© 2026 Canpolat Kaya · B2B Oto Filtre &amp; Veri Demosu</span>
          <span>Fiyatlara KDV dahil değildir · Stok bilgileri anlık güncellenir</span>
        </footer>
      </main>

      {/* Mobile Bottom Navigation for B2B Portal */}
      <nav
        aria-label="Mobil B2B menü"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 px-2 py-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden"
      >
        <div
          className={`mx-auto grid max-w-md gap-1 ${
            currentUser?.role === "admin" ? "grid-cols-5" : "grid-cols-4"
          }`}
        >
          {(
            [
              ["home", "Ana Sayfa", Home],
              ["products", "Ürünler", Package],
              ["orders", "Siparişler", ClipboardList],
              ["account", "Cari Hesap", CreditCard],
              ...(currentUser?.role === "admin"
                ? ([["admin", "Yönetim", ShieldCheck]] as const)
                : []),
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveNav(id)}
              className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg text-xs font-semibold transition-colors ${
                activeNav === id
                  ? "bg-brand-red/10 text-brand-red"
                  : "text-muted-foreground"
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Slide-over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Alışveriş Sepeti"
            className="flex h-dvh w-full max-w-md flex-col border-l border-border bg-card"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-jakarta text-lg font-bold text-foreground">
                Sepetim ({cartCount} adet)
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Sepeti kapat"
                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {orderSuccessId ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2
                    className="mb-3 size-12 text-emerald-500"
                    aria-hidden="true"
                  />
                  <div className="font-jakarta text-lg font-bold text-foreground">
                    Sipariş Alındı ({orderSuccessId})
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Siparişlerim sekmesine yönlendiriliyorsunuz...
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted-foreground">
                  Sepetiniz boş. Ürün kartlarından sepete filtre ekleyebilirsiniz.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {cart.map(({ product, qty }) => (
                    <li
                      key={product.slug}
                      className="flex items-center justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0">
                        <div className="font-jakarta text-sm font-bold text-foreground">
                          WUNDER {product.wunder_code}
                        </div>
                        <div className="text-xs text-muted-foreground tabular-nums">
                          {formatTRY(applyDealerPricing(product).net_price)} × {qty}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-lg border border-border bg-background">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.slug, -1)}
                            aria-label="Azalt"
                            className="flex size-8 items-center justify-center"
                          >
                            <Minus className="size-3" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.slug, 1)}
                            aria-label="Artır"
                            className="flex size-8 items-center justify-center"
                          >
                            <Plus className="size-3" aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.slug)}
                          aria-label="Ürünü sil"
                          className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && !orderSuccessId && (
              <div className="space-y-3 border-t border-border p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <input
                  type="text"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Sipariş / sevkiyat notu (opsiyonel)..."
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground"
                />
                <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                  <span>Ara Toplam</span>
                  <span>{formatTRY(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                  <span>KDV (%20)</span>
                  <span>{formatTRY(cartSubtotal * 0.2)}</span>
                </div>
                <div className="flex justify-between font-jakarta text-base font-extrabold text-foreground tabular-nums">
                  <span>Genel Toplam</span>
                  <span>{formatTRY(cartSubtotal * 1.2)}</span>
                </div>
                <button
                  type="button"
                  onClick={completeDemoOrder}
                  className="min-h-12 w-full rounded-xl bg-brand-red text-sm font-bold text-white transition-opacity hover:opacity-90"
                >
                  Siparişi Onayla
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      {/* OEM & Rival Cross-Reference Modal */}
      {detailModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setDetailModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${detailModal.product.wunder_code} OEM ve Çapraz Kodlar`}
            className="flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border p-4 sm:p-5">
              <div className="flex items-center gap-3">
                {detailModal.product.local_image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={detailModal.product.local_image}
                    alt={detailModal.product.wunder_code}
                    referrerPolicy="no-referrer"
                    className="size-16 rounded-lg border border-border bg-white object-contain p-1.5"
                  />
                )}
                <div>
                  <span className="text-xs font-bold text-brand-red">
                    WUNDER · {detailModal.product.category_label}
                  </span>
                  <h2 className="font-jakarta text-xl font-extrabold text-foreground">
                    {detailModal.product.wunder_code}
                  </h2>
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {detailModal.product.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDetailModal(null)}
                aria-label="Kapat"
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-border px-4 py-2.5 sm:px-5">
              <button
                type="button"
                onClick={() => setDetailTab("rival")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  detailTab === "rival"
                    ? "bg-brand-red text-white"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                Rakip / Muadil Kodlar ({detailModal.rivals.length})
              </button>
              <button
                type="button"
                onClick={() => setDetailTab("oem")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  detailTab === "oem"
                    ? "bg-brand-red text-white"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                OEM Numaraları ({detailModal.oems.length})
              </button>
              <button
                type="button"
                onClick={() => setDetailTab("vehicles")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  detailTab === "vehicles"
                    ? "bg-brand-red text-white"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                Uyumlu Araçlar ({detailModal.vehicles?.length ?? 0})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {loadingDetail ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Çapraz referanslar yükleniyor...
                </p>
              ) : detailTab === "vehicles" ? (
                !detailModal.vehicles || detailModal.vehicles.length === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">
                    Kayıtlı uyumlu araç bulunamadı.
                  </p>
                ) : (
                  <div className="divide-y divide-border rounded-xl border border-border">
                    {detailModal.vehicles.map((v, i) => (
                      <div
                        key={`${v.make}-${v.model}-${i}`}
                        className="flex flex-col justify-between gap-1 px-3.5 py-2.5 text-xs sm:flex-row sm:items-center"
                      >
                        <div className="font-bold text-foreground">
                          {v.make} · {v.model}
                        </div>
                        <div className="text-muted-foreground">
                          {v.engine} ({v.years})
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : detailTab === "rival" ? (
                detailModal.rivals.length === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">
                    Kayıtlı rakip kod bulunamadı.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {detailModal.rivals.map((r, i) => (
                      <div
                        key={`${r.brand}-${r.code}-${i}`}
                        className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs"
                      >
                        <span className="font-bold text-muted-foreground">
                          {r.brand}
                        </span>
                        <span className="font-mono font-bold text-foreground">
                          {r.code}
                        </span>
                      </div>
                    ))}
                  </div>
                )
              ) : detailModal.oems.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Kayıtlı OEM numarası bulunamadı.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {detailModal.oems.map((o, i) => (
                    <div
                      key={`${o.brand}-${o.code}-${i}`}
                      className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-muted-foreground">
                        {o.brand}
                      </span>
                      <span className="font-mono font-bold text-foreground">
                        {o.code}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <B2BAuthModal
        open={authOpen}
        dealers={dealers}
        onClose={() => setAuthOpen(false)}
        onLogin={(acc) => {
          setCurrentUser(acc);
          if (acc.role === "admin") setActiveNav("admin");
        }}
      />

      <B2BOrderReceiptModal
        order={receiptOrder}
        onClose={() => setReceiptOrder(null)}
      />

      <B2BQuickOrderModal
        open={quickOrderOpen}
        onClose={() => setQuickOrderOpen(false)}
        onAddBatchToCart={(items) => {
          addBatchToCart(items);
          setCartOpen(true);
        }}
      />
    </div>
  );
}
