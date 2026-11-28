"use client";

import React, { useState } from "react";
import {
  Building2,
  ClipboardList,
  PackagePlus,
  Plus,
  ShieldCheck,
  Tag,
} from "lucide-react";
import type { B2BWunderProduct } from "@/lib/wunder-demo";
import type {
  B2BDealerAccount,
  B2BOrderRecord,
  CustomXrefEntry,
} from "./b2b-types";

interface B2BAdminPanelProps {
  dealers: B2BDealerAccount[];
  orders: B2BOrderRecord[];
  customProducts: B2BWunderProduct[];
  onAddProduct: (product: B2BWunderProduct) => void;
  onAddXref: (wunderCode: string, entry: CustomXrefEntry) => void;
  onUpdateOrderStatus: (
    orderId: string,
    status: B2BOrderRecord["status"]
  ) => void;
  onAddDealer: (dealer: B2BDealerAccount) => void;
  onUpdateDealerDiscount: (dealerId: string, discount: number) => void;
}

function formatTRY(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function B2BAdminPanel({
  dealers,
  orders,
  customProducts,
  onAddProduct,
  onAddXref,
  onUpdateOrderStatus,
  onAddDealer,
  onUpdateDealerDiscount,
}: B2BAdminPanelProps) {
  const [tab, setTab] = useState<"catalog" | "orders" | "dealers">("catalog");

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

  // New Dealer form
  const [dName, setDName] = useState("");
  const [dUser, setDUser] = useState("");
  const [dCity, setDCity] = useState("");
  const [dDiscount, setDDiscount] = useState("50");
  const [dLimit, setDLimit] = useState("100000");

  const catLabels: Record<B2BWunderProduct["category"], string> = {
    yag: "Yağ Filtresi",
    hava: "Hava Filtresi",
    kabin: "Polen Filtresi",
    yakit: "Yakıt Filtresi",
  };

  function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    const code = newCode.trim().toUpperCase();
    if (!code) return;
    const lp = Number(newPrice) || 450;
    const stk = Number(newStock) || 0;
    const slug = code.toLowerCase().replace(/[^a-z0-9]+/g, "-");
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
              WUNDER ürün ekleme, OEM/rakip çapraz bağlama, bayi iskonto ve sipariş yönetimi
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["catalog", "Ürün & Çapraz Ekle", PackagePlus],
              ["orders", `Siparişler (${orders.length})`, ClipboardList],
              ["dealers", `Bayiler (${dealers.filter((d) => d.role === "dealer").length})`, Building2],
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

      {tab === "catalog" && (
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Add New WUNDER Product */}
          <form
            onSubmit={handleCreateProduct}
            className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Plus className="size-4 text-brand-red" aria-hidden="true" />
              Yeni WUNDER Ürünü Ekle
            </div>

            <div className="grid grid-cols-2 gap-3">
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
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Filtre Tipi
                </label>
                <select
                  value={newCat}
                  onChange={(e) =>
                    setNewCat(e.target.value as B2BWunderProduct["category"])
                  }
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm font-medium"
                >
                  <option value="yag">Yağ Filtresi</option>
                  <option value="hava">Hava Filtresi</option>
                  <option value="kabin">Polen Filtresi</option>
                  <option value="yakit">Yakıt Filtresi</option>
                </select>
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
                placeholder="ör. RENAULT CLIO V 1.0 TCE YAĞ FİLTRESİ"
                className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Liste Fiyatı (TL)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm tabular-nums"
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
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm tabular-nums"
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

            {customProducts.length > 0 && (
              <div className="border-t border-border pt-3 text-xs text-muted-foreground">
                Son eklenenler:{" "}
                <span className="font-bold text-foreground">
                  {customProducts.map((c) => c.wunder_code).join(", ")}
                </span>
              </div>
            )}
          </form>

          {/* Add OEM / Rival Cross Reference */}
          <form
            onSubmit={handleAddXrefSubmit}
            className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Tag className="size-4 text-brand-red" aria-hidden="true" />
              Mevcut Ürüne OEM / Rakip Kodu Ekle
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Hedef WUNDER Kodu
                </label>
                <input
                  type="text"
                  required
                  value={xrefWunder}
                  onChange={(e) => setXrefWunder(e.target.value)}
                  placeholder="ör. WY 804"
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Referans Tipi
                </label>
                <select
                  value={xrefKind}
                  onChange={(e) =>
                    setXrefKind(e.target.value as "OEM" | "RAKIP")
                  }
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm font-medium"
                >
                  <option value="RAKIP">Rakip / Muadil</option>
                  <option value="OEM">OEM Numarası</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Marka / Üretici
                </label>
                <input
                  type="text"
                  required
                  value={xrefBrand}
                  onChange={(e) => setXrefBrand(e.target.value)}
                  placeholder="MANN / RENAULT / BOSCH"
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 text-sm font-semibold"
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
                  className="min-h-10 w-full rounded-lg border border-input bg-background px-3 font-mono text-sm font-semibold"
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

                <div className="flex items-center gap-2">
                  <select
                    value={ord.status}
                    onChange={(e) =>
                      onUpdateOrderStatus(
                        ord.id,
                        e.target.value as B2BOrderRecord["status"]
                      )
                    }
                    className="min-h-9 rounded-lg border border-input bg-background px-2.5 text-xs font-bold text-foreground"
                  >
                    <option value="Hazırlanıyor">Hazırlanıyor</option>
                    <option value="Kargoda">Kargoda</option>
                    <option value="Teslim Edildi">Teslim Edildi</option>
                  </select>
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
                        @{d.username} · {d.city} · Limit:{" "}
                        {formatTRY(d.creditLimit)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        İskonto %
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
                <label className="mb-1 block text-[11px] text-muted-foreground">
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
                <label className="mb-1 block text-[11px] text-muted-foreground">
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
