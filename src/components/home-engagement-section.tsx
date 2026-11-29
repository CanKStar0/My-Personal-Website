import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FAQAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/lib/translations";

interface EngagementModel {
  id: string;
  title: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  href: string;
  ctaLabel: string;
  featured?: boolean;
  featuredLabel?: string;
}

export function HomeEngagementSection({ locale = "tr" }: { locale?: Locale }) {
  const isEn = locale === "en";
  const contactBase = isEn ? "/en/contact" : "/iletisim";

  const models: EngagementModel[] = isEn
    ? [
        {
          id: "sprint",
          title: "Automation & Scraping Sprint",
          timeline: "1–2 Weeks",
          summary:
            "Targeted delivery for a single bottleneck: resilient web scraping pipeline, AI workflow, or API integration.",
          deliverables: [
            "Anti-bot resilient data extraction or LLM pipeline",
            "Google Sheets, Telegram, or REST API delivery",
            "Schema validation and error alerts included",
          ],
          href: `${contactBase}?service=web-scraping&complexity=standard&delivery=api`,
          ctaLabel: "Request Sprint Quote",
        },
        {
          id: "product",
          title: "End-to-End Product / SaaS",
          timeline: "3–6 Weeks",
          summary:
            "Full-stack web application built from architecture to deployment with Next.js 16, Python/Node APIs, and admin controls.",
          deliverables: [
            "SEO-ready Next.js 16 & React 19 interface",
            "PostgreSQL / MongoDB / Redis backend architecture",
            "Authentication, admin dashboard, and deployment",
          ],
          href: `${contactBase}?service=ozel-yazilim-gelistirme&complexity=advanced&delivery=dashboard`,
          ctaLabel: "Scope Full Product",
          featured: true,
          featuredLabel: "Most Popular",
        },
        {
          id: "retainer",
          title: "Monthly Technical Retainer",
          timeline: "Monthly / Flexible",
          summary:
            "Ongoing engineering capacity for selector maintenance, feature iterations, performance tuning, and priority support.",
          deliverables: [
            "Proactive scraper & API uptime monitoring",
            "Weekly feature delivery and bug fixes",
            "Direct async communication & architecture reviews",
          ],
          href: `${contactBase}?service=yapay-zeka-otomasyon&complexity=standard&delivery=api`,
          ctaLabel: "Discuss Retainer",
        },
      ]
    : [
        {
          id: "sprint",
          title: "Otomasyon & Scraping Sprinti",
          timeline: "1–2 Hafta",
          summary:
            "Tek bir darboğazı çözen odaklı teslimat: dayanıklı web scraping botu, AI iş akışı veya API entegrasyonu.",
          deliverables: [
            "Anti-bot korumalarına dayanıklı veri çekme veya LLM hattı",
            "Google Sheets, Telegram veya REST API teslimatı",
            "Şema doğrulama ve hata uyarı mekanizması",
          ],
          href: `${contactBase}?service=web-scraping&complexity=standard&delivery=api`,
          ctaLabel: "Sprint Teklifi Al",
        },
        {
          id: "product",
          title: "Uçtan Uca Ürün / SaaS",
          timeline: "3–6 Hafta",
          summary:
            "Next.js 16 arayüzü, Python/Node.js backend'i, veritabanı ve yönetim paneliyle sıfırdan canlıya alınan tam ürün.",
          deliverables: [
            "SEO uyumlu Next.js 16 & React 19 arayüzü",
            "PostgreSQL / MongoDB / Redis backend mimarisi",
            "Yetkilendirme, yönetim paneli ve canlı kurulum",
          ],
          href: `${contactBase}?service=ozel-yazilim-gelistirme&complexity=advanced&delivery=dashboard`,
          ctaLabel: "Ürün Kapsamı Oluştur",
          featured: true,
          featuredLabel: "En Çok Tercih Edilen",
        },
        {
          id: "retainer",
          title: "Aylık Teknik Destek (Retainer)",
          timeline: "Aylık / Esnek",
          summary:
            "Mevcut scraper, AI otomasyonu veya web uygulamanız için düzenli bakım, güncelleme ve öncelikli geliştirme desteği.",
          deliverables: [
            "Site değişikliklerine karşı proaktif scraper bakımı",
            "Haftalık yeni özellik ve performans iyileştirmeleri",
            "Doğrudan teknik danışmanlık ve öncelikli müdahale",
          ],
          href: `${contactBase}?service=yapay-zeka-otomasyon&complexity=standard&delivery=api`,
          ctaLabel: "Destek Modelini Konuşalım",
        },
      ];

  const faqs = isEn
    ? [
        {
          question: "Who owns the source code after delivery?",
          answer:
            "You retain 100% ownership of the source code, repositories, and deployment configuration upon project completion and final payment.",
        },
        {
          question: "How do milestones and payments work?",
          answer:
            "Once scope and timeline are agreed upon, projects typically run on a 50% kickoff / 50% delivery split, or weekly milestone stages for larger builds.",
        },
        {
          question: "Do you provide post-launch support and maintenance?",
          answer:
            "Yes. Every project includes a post-launch bug-fix window, and you can optionally continue with a monthly retainer for ongoing updates or scraper maintenance.",
        },
        {
          question: "What if my technical requirements aren't fully defined yet?",
          answer:
            "Share your business goal and any reference sites or tools on the contact form. Within 24 hours, I will reply with a clear technical scope and the leanest path to launch.",
        },
      ]
    : [
        {
          question: "Teslimattan sonra kaynak kodların mülkiyeti kimde kalır?",
          answer:
            "Proje tamamlanıp teslim edildiğinde tüm kaynak kodları, repo geçmişi ve kurulum dokümantasyonu %100 size ait olur.",
        },
        {
          question: "Ödeme ve sözleşme süreci nasıl ilerler?",
          answer:
            "Kapsam ve teslim tarihi netleştikten sonra küçük/orta projelerde %50 başlangıç ve %50 teslimat, daha büyük sistemlerde kilometre taşı bazlı aşamalı ödeme uygulanır.",
        },
        {
          question: "Teslim sonrasında bakım ve teknik destek veriyor musunuz?",
          answer:
            "Evet. Tüm projelerde teslim sonrası hata düzeltme garantisi bulunur; hedef sitelerin değişebildiği scraping ve aktif SaaS projelerinde aylık bakım desteği de alabilirsiniz.",
        },
        {
          question: "Teknik detaylar henüz kafamda net değil, yine de yazabilir miyim?",
          answer:
            "Elbette. İletişim formunda çözmek istediğiniz problemi ve varsa örnek siteleri yazmanız yeterli; 24 saat içinde teknik yaklaşım ve en ekonomik başlangıç planıyla dönüş yaparım.",
        },
      ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      className="w-full border-t border-border/10 bg-background px-4 py-16 sm:px-6 sm:py-24 md:px-12"
      aria-labelledby="engagement-heading"
    >
      <JsonLd data={faqSchema} />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <h2
            id="engagement-heading"
            className="font-jakarta text-2xl font-extrabold tracking-tight text-foreground text-balance sm:text-3xl md:text-5xl"
          >
            {isEn
              ? "Clear engagement models built for fast shipping."
              : "Hızlı ve öngörülebilir teslimat için çalışma modelleri."}
          </h2>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
            {isEn
              ? "Choose a focused sprint, an end-to-end product build, or ongoing monthly engineering capacity."
              : "İhtiyacınıza göre tek seferlik otomasyon sprinti, sıfırdan ürün geliştirme veya aylık teknik destek modeliyle çalışabilirsiniz."}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {models.map((model) => (
            <div
              key={model.id}
              className={`flex flex-col justify-between rounded-2xl border bg-card p-6 sm:p-8 ${
                model.featured ? "border-brand-red/60" : "border-border"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                    {model.timeline}
                  </span>
                  {model.featured && model.featuredLabel && (
                    <span className="rounded-full bg-brand-red/10 px-3 py-1 text-xs font-semibold text-brand-red">
                      {model.featuredLabel}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-jakarta text-xl font-bold text-foreground text-balance">
                  {model.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {model.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-border pt-5">
                  {model.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-brand-red"
                        aria-hidden="true"
                      />
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href={model.href}
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    model.featured
                      ? "bg-brand-red text-primary-foreground hover:opacity-90"
                      : "border border-border bg-background text-foreground hover:border-brand-red/50"
                  }`}
                >
                  <span>{model.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <FAQAccordion
          faqs={faqs}
          title={
            isEn
              ? "Frequently Asked Questions"
              : "Freelance Çalışma Hakkında Sık Sorulanlar"
          }
        />

        {/* Direct Closing CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <h3 className="font-jakarta text-xl font-bold text-foreground text-balance sm:text-2xl">
              {isEn
                ? "Ready to scope your project?"
                : "Projenizi netleştirmeye hazır mısınız?"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
              {isEn
                ? "Send your goals and target systems—I will reply within 24 hours with a concrete technical plan and estimate."
                : "Hedefinizi ve entegre edilecek sistemleri paylaşın; 24 saat içinde teknik plan ve tahmini takvimle dönüş yapayım."}
            </p>
          </div>
          <Link
            href={contactBase}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <span>{isEn ? "Send Project Brief" : "Proje Özeti Gönder"}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
