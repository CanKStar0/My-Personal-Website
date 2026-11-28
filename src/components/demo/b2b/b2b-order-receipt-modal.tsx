"use client";

import React from "react";
import { CheckCircle2, MessageCircle, Printer, X } from "lucide-react";
import type { B2BOrderRecord } from "./b2b-types";

interface B2BOrderReceiptModalProps {
  order: B2BOrderRecord | null;
  onClose: () => void;
}

function formatTRY(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function B2BOrderReceiptModal({
  order,
  onClose,
}: B2BOrderReceiptModalProps) {
  if (!order) return null;

  function buildWhatsAppUrl() {
    if (!order) return "#";
    const linesText = (order.lines ?? [])
      .map(
        (l) =>
          `• *${l.wunder_code}* (${l.category_label}) x ${l.qty} adet = ${formatTRY(l.line_total)}`
      )
      .join("\n");
    const msg =
      `*GNR OTOMOTİV - B2B SİPARİŞ FİŞİ*\n` +
      `Sipariş No: *${order.id}*\n` +
      `Bayi: ${order.dealerName}\n` +
      `Tarih: ${order.date}\n\n` +
      `${linesText}\n\n` +
      `Ara Toplam: ${formatTRY(order.subtotal)}\n` +
      `KDV (%20): ${formatTRY(order.vat)}\n` +
      `*Genel Toplam: ${formatTRY(order.total)}*` +
      (order.note ? `\nNot: ${order.note}` : "");
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Sipariş Fişi ${order.id}`}
        className="flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <CheckCircle2
              className="size-5 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-jakarta text-base font-extrabold text-foreground">
                Sipariş Fişi · {order.id}
              </h2>
              <p className="text-xs text-muted-foreground">
                {order.dealerName} · {order.date}
              </p>
            </div>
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

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {order.lines && order.lines.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-border">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/70 text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-bold">WUNDER Kodu</th>
                    <th className="px-3 py-2 text-center font-bold">Adet</th>
                    <th className="px-3 py-2 text-right font-bold">Tutar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {order.lines.map((l, i) => (
                    <tr key={`${l.wunder_code}-${i}`}>
                      <td className="px-3 py-2">
                        <div className="font-bold text-foreground">
                          {l.wunder_code}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {l.category_label}
                        </div>
                      </td>
                      <td className="px-3 py-2 text-center font-semibold tabular-nums">
                        {l.qty}
                      </td>
                      <td className="px-3 py-2 text-right font-bold tabular-nums">
                        {formatTRY(l.line_total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-background p-4 text-xs text-muted-foreground">
              Toplam {order.itemCount} adet ürün içeren geçmiş sipariş kaydı.
            </div>
          )}

          {order.note && (
            <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-foreground">
              <span className="font-bold">Sipariş Notu:</span> {order.note}
            </div>
          )}

          <div className="space-y-1.5 rounded-xl border border-border bg-background p-4 text-xs tabular-nums">
            <div className="flex justify-between text-muted-foreground">
              <span>Ara Toplam</span>
              <span>{formatTRY(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>KDV (%20)</span>
              <span>{formatTRY(order.vat)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 font-jakarta text-base font-extrabold text-foreground">
              <span>Genel Toplam</span>
              <span>{formatTRY(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border p-4 sm:flex-row">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-xs font-bold text-foreground transition-colors hover:bg-muted"
          >
            <Printer className="size-4" aria-hidden="true" />
            <span>Yazdır / PDF Kaydet</span>
          </button>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>WhatsApp ile Gönder</span>
          </a>
        </div>
      </div>
    </div>
  );
}
