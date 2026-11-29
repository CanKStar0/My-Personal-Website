"use client";

import React, { useState } from "react";
import { FileSpreadsheet, ShoppingCart, X } from "lucide-react";
import type { B2BWunderProduct } from "@/lib/wunder-demo";

interface B2BQuickOrderModalProps {
  open: boolean;
  onClose: () => void;
  onAddBatchToCart: (items: { product: B2BWunderProduct; qty: number }[]) => void;
}

export function B2BQuickOrderModal({
  open,
  onClose,
  onAddBatchToCart,
}: B2BQuickOrderModalProps) {
  const [text, setText] = useState(
    "WY 804 ; 10\nWY 500 ; 5\nWH 800 ; 8\nWPK 109 ; 4"
  );
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  if (!open) return null;

  async function handleAddBatch(e: React.FormEvent) {
    e.preventDefault();
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    setLoading(true);
    setStatusMsg("");
    try {
      const resolved: { product: B2BWunderProduct; qty: number }[] = [];
      const notFound: string[] = [];

      for (const line of lines.slice(0, 30)) {
        const parts = line.split(/[;\t,]+/).map((p) => p.trim());
        const code = parts[0] ?? "";
        const qty = Math.max(1, Number(parts[1] ?? 1) || 1);
        if (!code) continue;

        const res = await fetch(
          `/api/demo/wunder?action=search&q=${encodeURIComponent(code)}`
        );
        if (res.ok) {
          const data = await res.json();
          const first: B2BWunderProduct | undefined = (data.products ?? [])[0];
          if (first) {
            resolved.push({ product: first, qty });
          } else {
            notFound.push(code);
          }
        }
      }

      if (resolved.length > 0) {
        onAddBatchToCart(resolved);
        const totalQty = resolved.reduce((acc, i) => acc + i.qty, 0);
        setStatusMsg(
          `${resolved.length} kalem (${totalQty} adet) sepete eklendi.` +
            (notFound.length ? ` Bulunamayanlar: ${notFound.join(", ")}` : "")
        );
        setTimeout(() => {
          onClose();
          setStatusMsg("");
        }, 1200);
      } else {
        setStatusMsg("Hiçbir kod eşleştirilemedi. Örnek: WY 804 ; 10");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Hızlı Toplu Sipariş"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <FileSpreadsheet
              className="size-4 text-brand-red"
              aria-hidden="true"
            />
            <h2 className="font-jakarta text-base font-extrabold text-foreground">
              Hızlı Toplu Sipariş (Excel / Kod Listesi)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleAddBatch} className="space-y-4 p-5">
          <p className="text-xs text-muted-foreground">
            WUNDER, OEM veya rakip kodlarını{" "}
            <span className="font-mono font-bold text-foreground">
              KOD ; ADET
            </span>{" "}
            şeklinde alt alta yazın veya Excel&apos;den yapıştırın; sistem
            otomatik WUNDER karşılığını bulup sepete ekler.
          </p>

          <textarea
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border border-input bg-background p-3 font-mono text-xs text-foreground"
          />

          {statusMsg && (
            <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {statusMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-red text-xs font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            <span>{loading ? "Kodlar Çözülüyor..." : "Hepsini Sepete Ekle"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
