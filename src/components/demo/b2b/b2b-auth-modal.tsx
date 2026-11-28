"use client";

import React, { useState } from "react";
import { Building2, KeyRound, ShieldCheck, User, X } from "lucide-react";
import type { B2BDealerAccount } from "./b2b-types";

interface B2BAuthModalProps {
  open: boolean;
  dealers: B2BDealerAccount[];
  onClose: () => void;
  onLogin: (account: B2BDealerAccount) => void;
}

export function B2BAuthModal({
  open,
  dealers,
  onClose,
  onLogin,
}: B2BAuthModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clean = username.trim().toLowerCase();
    const found = dealers.find((d) => d.username.toLowerCase() === clean);
    if (!found) {
      setError("Bayi kodu bulunamadı. Aşağıdaki hazır hesaplardan birini seçebilirsiniz.");
      return;
    }
    setError("");
    onLogin(found);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Bayi ve Yönetici Girişi"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <KeyRound className="size-4 text-brand-red" aria-hidden="true" />
            <h2 className="font-jakarta text-base font-extrabold text-foreground">
              GNR Otomotiv · Bayi &amp; Admin Girişi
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

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">
              Bayi / Yönetici Kullanıcı Adı
            </label>
            <input
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ör. yilmazoto veya yusuf"
              className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-medium text-foreground"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">
              Şifre
            </label>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-medium text-foreground"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="min-h-11 w-full rounded-xl bg-brand-red text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            Giriş Yap
          </button>

          <div className="space-y-2 border-t border-border pt-4">
            <div className="text-xs font-bold text-muted-foreground">
              Hızlı Test Girişi (Tek Tık):
            </div>
            <div className="grid gap-2">
              {dealers.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onLogin(d);
                    onClose();
                  }}
                  className="flex items-center justify-between rounded-xl border border-border bg-background px-3 py-2.5 text-left transition-colors hover:border-brand-red"
                >
                  <div className="flex items-center gap-2.5">
                    {d.role === "admin" ? (
                      <ShieldCheck className="size-4 shrink-0 text-brand-red" />
                    ) : (
                      <Building2 className="size-4 shrink-0 text-muted-foreground" />
                    )}
                    <div>
                      <div className="text-xs font-bold text-foreground">
                        {d.companyName}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        Kullanıcı: <span className="font-mono">{d.username}</span> ·{" "}
                        {d.role === "admin" ? "Yönetim Paneli Açık" : `%${d.discountPercent} Bayi İskontosu`}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[11px] font-bold text-foreground">
                    <User className="size-3" /> Gir
                  </span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
