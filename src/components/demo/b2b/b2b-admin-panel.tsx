"use client";

import React, { useMemo, useState } from "react";
import {
  Building2,
  ClipboardList,
  FileSpreadsheet,
  PackagePlus,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Tag,
  TrendingUp,
} from "lucide-react";
import { CustomSelect } from "@/components/ui/custom-select";
import type { B2BCatalogStats, B2BWunderProduct } from "@/lib/wunder-demo";
import type {
  B2BDealerAccount,
  B2BOrderRecord,
  CustomXrefEntry,
  ProductOverride,
} from "./b2b-types";

interface B2BAdminPanelProps {
  stats: B2BCatalogStats;
  dealers: B2BDealerAccount[];
  orders: B2BOrderRecord[];
  customProducts: B2BWunderProduct[];
  productOverrides: Record<string, ProductOverride>;
  onAddProduct: (product: B2BWunderProduct) => void;
  onUpdateProductOverride: (slug: string, patch: ProductOverride) => void;
  onBulkUpdateOverrides: (updates: Record<string, ProductOverride>) => void;
  onAddXref: (wunderCode: string, entry: CustomXrefEntry) => void;
  onUpdateOrderStatus: (
    orderId: string,
    status: B2BOrderRecord["status"]
  ) => void;
  onViewOrderReceipt: (order: B2BOrderRecord) => void;
  onAddDealer: (dealer: B2BDealerAccount) => void;
  onUpdateDealerDiscount: (dealerId: string, discount: number) => void;
  onUpdateDealerLimit: (dealerId: string, limit: number) => void;
}

function formatTRY(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(amount);
}

function slugifyCode(code: string): string {
  return code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function B2BAdminPanel({
  stats,
  dealers,
  orders,
  customProducts,
  productOverrides,
  onAddProduct,
  onUpdateProductOverride,
  onBulkUpdateOverrides,
  onAddXref,
  onUpdateOrderStatus,
  onViewOrderReceipt,
  onAddDealer,
  onUpdateDealerDiscount,
  onUpdateDealerLimit,
}: B2BAdminPanelProps) {
  const [tab, setTab] = useState<"catalog" | "bulk" | "orders" | "dealers">(
    "catalog"
  );

  // Edit existing product price/stock
  const [editQuery, setEditQuery] = useState("");
  const [editFound, setEditFound] = useState<B2BWunderProduct | null>(null);
  const [editPrice, setEditPrice] = useState("");
  const [editStock, setEditStock] = useState("");
  const [editMsg, setEditMsg] = useState("");
  const [searchingEdit, setSearchingEdit] = useState(false);

  // New Product form
  const [newCode, setNewCode] = useState("");
  const [newCat, setNewCat] = useState<B2BWunderProduct["category"]>("yag");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newPrice, setNewPrice] = useState("450");
  const [newStock, setNewStock] = useState("25");
  const [productMsg, setProductMsg] = useState("");

  // New Xref form
  const [xrefWunder, setXrefWunder] = useState("");
  const [xrefKind, setXrefKind] = useState<"OEM" | "RAKIP">("RAKIP");
  const [xrefBrand, setXrefBrand] = useState("MANN");
  const [xrefCode, setXrefCode] = useState("");
  const [xrefMsg, setXrefMsg] = useState("");

  // Bulk CSV / Excel paste
  const [bulkText, setBulkText] = useState(
    "WY 804; 295,00; 48\nWY 500; 340,00; 60\nWH 800; 410,00; 32"
  );
  const [bulkMsg, setBulkMsg] = useState("");

  // New Dealer form
  const [dName, setDName] = useState("");
  const [dUser, setDUser] = useState("");
  const [dCity, setDCity] = useState("");
  const [dDiscount, setDDiscount] = useState("50");
  const [dLimit, setDLimit] = useState("100000");

  const kpis = useMemo(() => {
    const pendingOrders = orders.filter((o) => o.status === "Hazırlanıyor").length;
    const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
    const activeDealers = dealers.filter((d) => d.role === "dealer").length;
    const overrideCount = Object.keys(productOverrides).length;
    return { pendingOrders, totalRevenue, activeDealers, overrideCount };
  }, [orders, dealers, productOverrides]);

  const catLabels: Record<B2BWunderProduct["category"], string> = {
    yag: "Yağ Filtresi",
    hava: "Hava Filtresi",
    kabin: "Polen Filtresi",
    yakit: "Yakıt Filtresi",
  };

  async function handleFindForEdit(e: React.FormEvent) {
    e.preventDefault();
    const q = editQuery.trim();
    if (!q) return;
    setSearchingEdit(true);
    setEditMsg("");
    try {
      const localHit = customProducts.find(
        (p) => p.wunder_code.toLowerCase() === q.toLowerCase()
      );
      if (localHit) {
        const ov = productOverrides[localHit.slug];
        setEditFound(localHit);
        setEditPrice(String(ov?.list_price ?? localHit.list_price));
        setEditStock(String(ov?.stock_count ?? localHit.stock_count));
        return;
      }
      const res = await fetch(
        `/api/demo/wunder?action=search&q=${encodeURIComponent(q)}`
      );
      if (res.ok) {
        const data = await res.json();
        const first: B2BWunderProduct | undefined = (data.products ?? [])[0];
        if (!first) {
          setEditFound(null);
          setEditMsg("Eşleşen ürün bulunamadı.");
        } else {
          const ov = productOverrides[first.slug];
          setEditFound(first);
          setEditPrice(String(ov?.list_price ?? first.list_price));
          setEditStock(String(ov?.stock_count ?? first.stock_count));
        }
      }
    } finally {
      setSearchingEdit(false);
    }
  }

  function handleSaveProductEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editFound) return;
    const lp = Number(editPrice.replace(",", "."));
    const stk = Number(editStock);
    onUpdateProductOverride(editFound.slug, {
      list_price: Number.isFinite(lp) && lp > 0 ? lp : editFound.list_price,
      stock_count: Number.isFinite(stk) && stk >= 0 ? stk : editFound.stock_count,
    });
    setEditMsg(`${editFound.wunder_code} fiyat ve stoğu güncellendi.`);
    setTimeout(() => setEditMsg(""), 3000);
  }

  function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    const code = newCode.trim().toUpperCase();
    if (!code) return;
    const lp = Number(newPrice) || 450;
    const stk = Number(newStock) || 0;
    const slug = slugifyCode(code);
    const fallbackImgs: Record<B2BWunderProduct["category"], string> = {
      yag: "/images/demo/wunder/wy-800.png",
      hava: "/images/demo/wunder/wh-303.jpg",
      kabin: "/images/demo/wunder/wpk-109.jpg",
      yakit: "/images/demo/wunder/wb-708.jpg",
    };
    onAddProduct({
      slug,
      wunder_code: code,
      filter_type: catLabels[newCat],
      category: newCat,
      category_label: catLabels[newCat],
      local_image: fallbackImgs[newCat],
      subtitle: newSubtitle.trim() || catLabels[newCat],
      stock_count: stk,
      list_price: lp,
      discount_percent: 53.2,
      net_price: Number((lp * (1 - 0.532)).toFixed(2)),
      oem_count: 0,
      rival_count: 0,
      sample_oems: [],
      sample_rivals: [],
    });
    setNewCode("");
    setNewSubtitle("");
    setProductMsg(`${code} kataloğa eklendi.`);
    setTimeout(() => setProductMsg(""), 3000);
  }

  function handleAddXrefSubmit(e: React.FormEvent) {
    e.preventDefault();
    const wc = xrefWunder.trim().toUpperCase();
    const br = xrefBrand.trim().toUpperCase();
    const cd = xrefCode.trim().toUpperCase();
    if (!wc || !br || !cd) return;
    onAddXref(wc, { kind: xrefKind, brand: br, code: cd });
    setXrefCode("");
    setXrefMsg(`${wc} → ${br} ${cd} eşleşmesi eklendi.`);
    setTimeout(() => setXrefMsg(""), 3000);
  }

  function handleBulkApply(e: React.FormEvent) {
    e.preventDefault();
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const updates: Record<string, ProductOverride> = {};
    let parsedCount = 0;
    for (const line of lines) {
      const parts = line.split(/[;\t|]+/).map((p) => p.trim());
      if (parts.length < 2) continue;
      const slug = slugifyCode(parts[0]);
      if (!slug) continue;
      const lp = Number((parts[1] ?? "").replace(/\./g, "").replace(",", "."));
      const stk = parts[2] !== undefined ? Number(parts[2]) : undefined;
      updates[slug] = {
        ...(Number.isFinite(lp) && lp > 0 ? { list_price: lp } : {}),
        ...(stk !== undefined && Number.isFinite(stk) && stk >= 0
          ? { stock_count: stk }
          : {}),
      };
      parsedCount += 1;
    }
    if (parsedCount === 0) {
      setBulkMsg("Geçerli satır bulunamadı. Örnek format: WY 804; 295,00; 48");
      return;
    }
    onBulkUpdateOverrides(updates);
    setBulkMsg(`${parsedCount} ürünün fiyat/stok bilgisi güncellendi.`);
    setTimeout(() => setBulkMsg(""), 4000);
  }

  function handleCreateDealer(e: React.FormEvent) {
    e.preventDefault();
    if (!dName.trim() || !dUser.trim()) return;
    onAddDealer({
      id: `dealer-${Date.now()}`,
      companyName: dName.trim(),
      username: dUser.trim().toLowerCase(),
      role: "dealer",
      discountPercent: Number(dDiscount) || 45,
      balance: 0,
      creditLimit: Number(dLimit) || 100000,
      city: dCity.trim() || "İstanbul",
    });
    setDName("");
    setDUser("");
    setDCity("");
  }

  return (
    <section className="space-y-5">
      {/* Header + Nav */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-brand-red/30 bg-card p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-jakarta text-lg font-extrabold text-foreground sm:text-xl">
              GNR Otomotiv · Yönetici Paneli
            </h1>
            <p className="text-xs text-muted-foreground">
              Fiyat/stok güncelleme, Excel toplu yükleme, OEM/rakip çapraz ve bayi yönetimi
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["catalog", "Ürün & Çapraz", PackagePlus],
              ["bulk", "Toplu Fiyat/Stok", FileSpreadsheet],
              ["orders", `Siparişler (${orders.length})`, ClipboardList],
              ["dealers", `Bayiler (${kpis.activeDealers})`, Building2],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                tab === id
                  ? "border-brand-red bg-brand-red text-white"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs text-muted-foreground">Toplam Ürün</div>
          <div className="mt-1 font-jakarta text-xl font-extrabold text-foreground tabular-nums">
            {(stats.totalProducts + customProducts.length).toLocaleString("tr-TR")}
          </div>
          <div className="text-xs text-muted-foreground">
            {kpis.overrideCount > 0
              ? `${kpis.overrideCount} güncellenmiş`
              : `${stats.totalSearchCodes.toLocaleString("tr-TR")} çapraz kod`}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs text-muted-foreground">Aktif Bayi</div>
          <div className="mt-1 font-jakarta text-xl font-extrabold text-foreground tabular-nums">
            {kpis.activeDealers}
          </div>
          <div className="text-xs text-muted-foreground">Özel iskontolu</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs text-muted-foreground">Bekleyen Sipariş</div>
          <div className="mt-1 font-jakarta text-xl font-extrabold text-brand-red tabular-nums">
            {kpis.pendingOrders}
          </div>
          <div className="text-xs text-muted-foreground">Sevk bekliyor</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingUp className="size-3.5 text-brand-red" aria-hidden="true" />
            <span>Toplam Ciro</span>
          </div>
          <div className="mt-1 font-jakarta text-xl font-extrabold text-foreground tabular-nums">
            {formatTRY(kpis.totalRevenue)}
          </div>
          <div className="text-xs text-muted-foreground">KDV dahil</div>
        </div>
      </div>

      {tab === "catalog" && (
        <div className="grid gap-5 lg:grid-cols-3">
          {/* 1. Edit Existing Product Price & Stock */}
          <div className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Pencil className="size-4 text-brand-red" aria-hidden="true" />
              Mevcut Ürün Fiyat &amp; Stok Düzenle
            </div>
            <form onSubmit={handleFindForEdit} className="flex gap-2">
              <input
                type="text"
                value={editQuery}
                onChange={(e) => setEditQuery(e.target.value)}
                placeholder="WUNDER veya OEM (ör. WY 804)"
                className="min-h-10 flex-1 rounded-lg border border-input bg-background px-3 text-xs font-semibold"
              />
              <button
                type="submit"
                disabled={searchingEdit}
                className="inline-flex min-h-10 items-center justify-center rounded-lg bg-foreground px-3 text-xs font-bold text-background"
              >
                <Search className="size-3.5" aria-hidden="true" />
              </button>
            </form>

            {editFound && (
              <form onSubmit={handleSaveProductEdit} className="space-y-2.5 border-t border-border pt-3">
                <div className="text-xs font-bold text-foreground">
                  {editFound.wunder_code}{" "}
                  <span className="font-normal text-muted-foreground">
                    · {editFound.category_label}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-xs text-muted-foreground">
                      Liste Fiyatı (TL)
                    </label>
                    <input
                      type="text"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="min-h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted-foreground">
                      Stok Adedi
                    </label>
                    <input
                      type="number"
                      value={editStock}
                      onChange={(e) => setEditStock(e.target.value)}
                      className="min-h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-bold tabular-nums"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="min-h-9 w-full rounded-lg bg-brand-red text-xs font-bold text-white hover:opacity-90"
                >
                  Değişiklikleri Kaydet
                </button>
              </form>
            )}

            {editMsg && (
              <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {editMsg}
              </p>
            )}
          </div>

          {/* 2. Add New WUNDER Product */}
          <form
            onSubmit={handleCreateProduct}
            className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Plus className="size-4 text-brand-red" aria-hidden="true" />
              Yeni WUNDER Ürünü Ekle
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  WUNDER Kodu
                </label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="ör. WY 999"
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-xs font-semibold"
                />
              </div>
              <div>
                <label
                  id="b2b-new-cat-label"
                  htmlFor="b2b-new-cat"
                  className="mb-1 block text-xs font-medium text-muted-foreground"
                >
                  Filtre Tipi
                </label>
                <CustomSelect
                  id="b2b-new-cat"
                  value={newCat}
                  onChange={setNewCat}
                  ariaLabelledBy="b2b-new-cat-label"
                  options={[
                    { value: "yag", label: "Yağ Filtresi" },
                    { value: "hava", label: "Hava Filtresi" },
                    { value: "kabin", label: "Polen Filtresi" },
                    { value: "yakit", label: "Yakıt Filtresi" },
                  ]}
                  buttonClassName="min-h-10 rounded-lg px-2.5 text-xs font-medium"
                  menuClassName="text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">
                Açıklama / Araç Bilgisi
              </label>
              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="ör. RENAULT CLIO V 1.0 TCE YAĞ"
                className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Liste Fiyatı (TL)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-xs tabular-nums"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Stok Adedi
                </label>
                <input
                  type="number"
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-xs tabular-nums"
                />
              </div>
            </div>

            {productMsg && (
              <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {productMsg}
              </p>
            )}

            <button
              type="submit"
              className="min-h-10 w-full rounded-lg bg-foreground text-xs font-bold text-background transition-opacity hover:opacity-90"
            >
              Kataloğa Ekle
            </button>
          </form>

          {/* 3. Add OEM / Rival Cross Reference */}
          <form
            onSubmit={handleAddXrefSubmit}
            className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Tag className="size-4 text-brand-red" aria-hidden="true" />
              OEM / Rakip Kodu Bağla
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Hedef WUNDER
                </label>
                <input
                  type="text"
                  required
                  value={xrefWunder}
                  onChange={(e) => setXrefWunder(e.target.value)}
                  placeholder="ör. WY 804"
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-xs font-semibold"
                />
              </div>
              <div>
                <label
                  id="b2b-xref-kind-label"
                  htmlFor="b2b-xref-kind"
                  className="mb-1 block text-xs font-medium text-muted-foreground"
                >
                  Referans Tipi
                </label>
                <CustomSelect
                  id="b2b-xref-kind"
                  value={xrefKind}
                  onChange={setXrefKind}
                  ariaLabelledBy="b2b-xref-kind-label"
                  options={[
                    { value: "RAKIP", label: "Rakip / Muadil" },
                    { value: "OEM", label: "OEM Numarası" },
                  ]}
                  buttonClassName="min-h-10 rounded-lg px-2.5 text-xs font-medium"
                  menuClassName="text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Marka / Üretici
                </label>
                <input
                  type="text"
                  required
                  value={xrefBrand}
                  onChange={(e) => setXrefBrand(e.target.value)}
                  placeholder="MANN / RENAULT"
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Parça Kodu
                </label>
                <input
                  type="text"
                  required
                  value={xrefCode}
                  onChange={(e) => setXrefCode(e.target.value)}
                  placeholder="ör. HU10002Z"
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 font-mono text-xs font-semibold"
                />
              </div>
            </div>

            {xrefMsg && (
              <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {xrefMsg}
              </p>
            )}

            <button
              type="submit"
              className="min-h-10 w-full rounded-lg bg-brand-red text-xs font-bold text-white transition-opacity hover:opacity-90"
            >
              Çapraz Referansı Bağla
            </button>
          </form>
        </div>
      )}

      {tab === "bulk" && (
        <form
          onSubmit={handleBulkApply}
          className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5"
        >
          <div>
            <h2 className="font-jakarta text-base font-extrabold text-foreground">
              Toplu Fiyat &amp; Stok İçe Aktarım (Excel / CSV Yapıştır)
            </h2>
            <p className="text-xs text-muted-foreground">
              Muhasebe veya Excel dosyanızdan satırları{" "}
              <span className="font-mono font-bold">
                WUNDER Kodu ; Liste Fiyatı ; Stok Adedi
              </span>{" "}
              formatında yapıştırıp tek tıkla güncelleyin.
            </p>
          </div>

          <textarea
            rows={7}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            className="w-full rounded-xl border border-input bg-background p-3 font-mono text-xs text-foreground"
          />

          {bulkMsg && (
            <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {bulkMsg}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="min-h-10 rounded-xl bg-brand-red px-6 text-xs font-bold text-white hover:opacity-90"
            >
              Fiyat &amp; Stokları Toplu Güncelle
            </button>
          </div>
        </form>
      )}

      {tab === "orders" && (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="divide-y divide-border">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-jakarta text-sm font-extrabold text-foreground">
                      {ord.id}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      · {ord.dealerName}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground tabular-nums">
                    {ord.date} · {ord.itemCount} adet ·{" "}
                    <span className="font-bold text-foreground">
                      {formatTRY(ord.total)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <CustomSelect
                    value={ord.status}
                    onChange={(nextStatus) =>
                      onUpdateOrderStatus(ord.id, nextStatus)
                    }
                    ariaLabel={`Sipariş ${ord.id} durumu`}
                    options={[
                      { value: "Hazırlanıyor", label: "Hazırlanıyor" },
                      { value: "Kargoda", label: "Kargoda" },
                      { value: "Teslim Edildi", label: "Teslim Edildi" },
                    ]}
                    className="min-w-[140px]"
                    buttonClassName="min-h-9 rounded-lg px-2.5 text-xs font-bold"
                    menuClassName="text-xs"
                    align="right"
                  />
                  <button
                    type="button"
                    onClick={() => onViewOrderReceipt(ord)}
                    className="min-h-9 rounded-lg border border-border bg-background px-3 text-xs font-bold text-foreground hover:border-brand-red"
                  >
                    Fişi Gör
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "dealers" && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
            <div className="divide-y divide-border">
              {dealers
                .filter((d) => d.role === "dealer")
                .map((d) => (
                  <div
                    key={d.id}
                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-sm font-bold text-foreground">
                        {d.companyName}
                      </div>
                      <div className="text-xs text-muted-foreground tabular-nums">
                        @{d.username} · {d.city}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-muted-foreground">
                          Limit
                        </span>
                        <input
                          type="number"
                          value={d.creditLimit}
                          onChange={(e) =>
                            onUpdateDealerLimit(
                              d.id,
                              Number(e.target.value) || 0
                            )
                          }
                          className="min-h-9 w-24 rounded-lg border border-input bg-background px-2 text-center text-xs font-bold tabular-nums"
                        />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-muted-foreground">
                          İsk. %
                        </span>
                        <input
                          type="number"
                          step="0.1"
                          value={d.discountPercent}
                          onChange={(e) =>
                            onUpdateDealerDiscount(
                              d.id,
                              Number(e.target.value) || 0
                            )
                          }
                          className="min-h-9 w-20 rounded-lg border border-input bg-background px-2 text-center text-xs font-bold tabular-nums"
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <form
            onSubmit={handleCreateDealer}
            className="space-y-3 rounded-xl border border-border bg-card p-4 lg:col-span-5"
          >
            <div className="text-sm font-bold text-foreground">
              Yeni Bayi Hesabı Aç
            </div>
            <input
              type="text"
              required
              value={dName}
              onChange={(e) => setDName(e.target.value)}
              placeholder="Firma Unvanı"
              className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                value={dUser}
                onChange={(e) => setDUser(e.target.value)}
                placeholder="Kullanıcı adı"
                className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <input
                type="text"
                value={dCity}
                onChange={(e) => setDCity(e.target.value)}
                placeholder="Şehir"
                className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  İskonto (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={dDiscount}
                  onChange={(e) => setDDiscount(e.target.value)}
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Açık Hesap Limiti
                </label>
                <input
                  type="number"
                  value={dLimit}
                  onChange={(e) => setDLimit(e.target.value)}
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="min-h-10 w-full rounded-lg bg-foreground text-xs font-bold text-background hover:opacity-90"
            >
              Bayi Oluştur
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
