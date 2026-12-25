import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Database,
  Download,
  Layers,
  Mail,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { LIVE_DEMOS } from "@/lib/demos";
import type { Locale } from "@/lib/translations";

interface DemosHubViewProps {
  locale: Locale;
}

export function DemosHubView({ locale }: DemosHubViewProps) {
  const isEn = locale === "en";

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label={isEn ? "Breadcrumb" : "Sayfa yolu"}
            className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              href={isEn ? "/en" : "/"}
              className="transition-colors hover:text-foreground"
            >
              {isEn ? "Home" : "Ana Sayfa"}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-foreground">
              {isEn ? "Demos" : "Demolar"}
            </span>
          </nav>

          {/* Header */}
          <section className="max-w-3xl border-b border-border pb-10">
            <h1 className="font-jakarta text-3xl font-extrabold leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
              {isEn
                ? "Live B2B Demos & Ready-to-Use Industry Datasets"
                : "Canlı B2B Demolar & Sektörel Hazır Veri Setleri"}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-pretty text-muted-foreground">
              {isEn
                ? "Inspect interactive B2B search playgrounds, verify data accuracy live in your browser, and download real sample CSV, JSON, and SQL files before requesting custom integration."
                : "Satın almadan önce tarayıcınızda canlı sorgulayabileceğiniz sektörel veri vitrinleri ve B2B paneller. Gerçek örnek Excel, JSON ve SQL dosyalarını anında indirip kendi sisteminizde test edebilirsiniz."}
            </p>
          </section>

          {/* Live Demos List */}
          <section
            aria-label={isEn ? "Available live demos" : "Yayındaki canlı demolar"}
            className="mt-10 space-y-6"
          >
            {LIVE_DEMOS.map((demo) => (
              <article
                key={demo.slug}
                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-red/50 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-brand-red">
                    <Database className="size-3.5" aria-hidden="true" />
                    {demo.category[locale]}
                  </span>
                  <span className="font-semibold text-success">
                    ● {demo.status[locale]}
                  </span>
                </div>

                <div className="mt-4 grid gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <div>
                      <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-balance text-foreground">
                        <Link
                          href={demo.href}
                          className="transition-colors hover:text-brand-red"
                        >
                          {demo.title[locale]}
                        </Link>
                      </h2>
                      <p className="mt-1.5 text-sm font-medium text-foreground/85">
                        {demo.subtitle[locale]}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                      {demo.description[locale]}
                    </p>

                    <ul className="space-y-2 pt-1 text-xs text-foreground">
                      {demo.highlights[locale].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 size-3.5 shrink-0 text-success"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <Link
                        href={demo.href}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-red px-5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                      >
                        <span>
                          {isEn
                            ? "Open Live Data Showcase"
                            : "Canlı Veri Vitrinini Aç"}
                        </span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>

                      {demo.sampleDownloadHref && demo.sampleDownloadLabel && (
                        <a
                          href={demo.sampleDownloadHref}
                          download
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-4 text-xs font-bold text-foreground transition-colors hover:border-brand-red hover:text-brand-red"
                        >
                          <Download className="size-3.5" aria-hidden="true" />
                          <span>{demo.sampleDownloadLabel[locale]}</span>
                        </a>
                      )}

                      {demo.guideHref && demo.guideLabel && (
                        <Link
                          href={demo.guideHref[locale]}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-background px-4 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <BookOpen className="size-3.5" aria-hidden="true" />
                          <span>{demo.guideLabel[locale]}</span>
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Verified Dataset Numbers */}
                  <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                    <div className="grid grid-cols-2 gap-3">
                      {demo.metrics.map((m) => (
                        <div
                          key={m.label.en}
                          className="rounded-xl border border-border bg-background p-4"
                        >
                          <div className="font-jakarta text-2xl font-extrabold tabular-nums text-foreground">
                            {m.value}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">
                            {m.label[locale]}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-border bg-background p-4 text-xs">
                      <div className="font-bold text-foreground">
                        {isEn
                          ? "Supported Delivery Formats"
                          : "Teslim Edilen Veri Formatları"}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {demo.formats.map((fmt) => (
                          <span
                            key={fmt}
                            className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground"
                          >
                            {fmt}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Custom Vertical Dataset / Panel CTA */}
          <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red">
                  <Layers className="size-3.5" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Custom Industry Datasets & B2B Panels"
                      : "Sektörünüze Özel Veri Seti veya B2B Paneli"}
                  </span>
                </div>
                <h2 className="font-jakarta text-xl font-extrabold tracking-tight text-balance text-foreground">
                  {isEn
                    ? "Need a verified B2B catalog, cross-reference table, or scraping pipeline for another niche?"
                    : "Farklı bir sektör için temiz ürün verisi, çapraz kod eşleştirme veya özel B2B paneli mi gerekiyor?"}
                </h2>
                <p className="text-sm text-pretty text-muted-foreground">
                  {isEn
                    ? "Share your target category or supplier format—I build structured Excel, SQL, JSON, and API pipelines with verified fill-rate reports."
                    : "Yedek parça, yapı market, medikal, elektrik-elektronik veya pazaryeri dikeylerinde temizlenmiş, tekilleştirilmiş ve doğrudan içe aktarmaya hazır veri setleri kuruyorum."}
                </p>
              </div>
              <Link
                href={isEn ? "/en/contact" : "/iletisim"}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-foreground px-5 text-xs font-bold text-background transition-opacity hover:opacity-90"
              >
                <Mail className="size-4" aria-hidden="true" />
                <span>{isEn ? "Request Custom Dataset" : "Özel Veri Talebi Oluştur"}</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
