import { z } from "zod";
import { CONTACT_EMAIL } from "@/lib/site";
import {
  deliveryMeta,
  getServiceConfig,
  type ComplexityId,
  type DeliveryId,
} from "@/lib/calculator-configs";

export const BUDGET_OPTIONS = [
  "micro",
  "starter",
  "standard",
  "advanced",
  "enterprise",
  "undecided",
] as const;

export const TIMELINE_OPTIONS = [
  "asap",
  "this_month",
  "flexible",
] as const;

export const ContactBriefSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Ad en az 2 karakter olmalıdır / Name must be at least 2 characters.")
      .max(100, "Ad en fazla 100 karakter olabilir / Name cannot exceed 100 characters."),
    email: z
      .string()
      .trim()
      .email("Geçerli bir e-posta adresi girin / Please enter a valid email address.")
      .max(160, "E-posta en fazla 160 karakter olabilir."),
    company: z
      .string()
      .trim()
      .max(120, "Şirket/proje adı en fazla 120 karakter olabilir.")
      .optional()
      .default(""),
    service: z
      .string()
      .trim()
      .min(1, "Lütfen bir hizmet seçin / Please select a service.")
      .max(80),
    method: z.string().trim().max(80).optional().default(""),
    complexity: z.enum(["standard", "advanced", "enterprise"]).optional(),
    delivery: z.enum(["database", "api", "dashboard"]).optional(),
    budgetRange: z.enum(BUDGET_OPTIONS),
    timeline: z.enum(TIMELINE_OPTIONS),
    message: z
      .string()
      .trim()
      .min(15, "Proje özeti en az 15 karakter olmalıdır / Project brief must be at least 15 characters.")
      .max(3000, "Proje özeti en fazla 3000 karakter olabilir."),
    locale: z.enum(["tr", "en"]).default("tr"),
    website: z.string().max(200).optional().default(""),
  })
  .strict();

export type ContactBriefDTO = z.infer<typeof ContactBriefSchema>;
export type BudgetOption = (typeof BUDGET_OPTIONS)[number];
export type TimelineOption = (typeof TIMELINE_OPTIONS)[number];

type ServiceBudgetMap = Record<BudgetOption, { tr: string; en: string }>;

const UNDECIDED_BUDGET_LABEL = {
  tr: "Kapsam sonrası netleşecek",
  en: "To be scoped together",
} as const;

const serviceBudgetLabels: Record<string, ServiceBudgetMap> = {
  "web-scraping": {
    micro: { tr: "0 - 2.500 TL", en: "$0 - $150" },
    starter: { tr: "2.500 - 6.000 TL", en: "$150 - $350" },
    standard: { tr: "6.000 - 12.000 TL", en: "$350 - $700" },
    advanced: { tr: "12.000 - 25.000 TL", en: "$700 - $1,400" },
    enterprise: { tr: "25.000 TL+ / Sürekli Pipeline", en: "$1,400+ / Scale Pipeline" },
    undecided: UNDECIDED_BUDGET_LABEL,
  },
  "rakip-fiyat-takip-sistemi": {
    micro: { tr: "0 - 4.000 TL", en: "$0 - $250" },
    starter: { tr: "4.000 - 8.000 TL", en: "$250 - $450" },
    standard: { tr: "8.000 - 16.000 TL", en: "$450 - $900" },
    advanced: { tr: "16.000 - 30.000 TL", en: "$900 - $1,700" },
    enterprise: { tr: "30.000 TL+ / Çoklu Pazar Yeri", en: "$1,700+ / Multi-Marketplace" },
    undecided: UNDECIDED_BUDGET_LABEL,
  },
  "e-ticaret-urun-veri-aktarimi": {
    micro: { tr: "0 - 2.500 TL", en: "$0 - $150" },
    starter: { tr: "2.500 - 5.000 TL", en: "$150 - $300" },
    standard: { tr: "5.000 - 10.000 TL", en: "$300 - $600" },
    advanced: { tr: "10.000 - 20.000 TL", en: "$600 - $1,200" },
    enterprise: { tr: "20.000 TL+ / Çoklu Tedarikçi", en: "$1,200+ / Multi-Supplier" },
    undecided: UNDECIDED_BUDGET_LABEL,
  },
  "yapay-zeka-otomasyon": {
    micro: { tr: "0 - 10.000 TL", en: "$0 - $600" },
    starter: { tr: "10.000 - 20.000 TL", en: "$600 - $1,150" },
    standard: { tr: "20.000 - 40.000 TL", en: "$1,150 - $2,300" },
    advanced: { tr: "40.000 - 75.000 TL", en: "$2,300 - $4,300" },
    enterprise: { tr: "75.000 TL+ / Özel RAG & Agent", en: "$4,300+ / Custom RAG & Agent" },
    undecided: UNDECIDED_BUDGET_LABEL,
  },
  "api-gelistirme": {
    micro: { tr: "0 - 7.500 TL", en: "$0 - $450" },
    starter: { tr: "7.500 - 15.000 TL", en: "$450 - $850" },
    standard: { tr: "15.000 - 30.000 TL", en: "$850 - $1,700" },
    advanced: { tr: "30.000 - 60.000 TL", en: "$1,700 - $3,400" },
    enterprise: { tr: "60.000 TL+ / Yüksek Hacimli API", en: "$3,400+ / High-Throughput API" },
    undecided: UNDECIDED_BUDGET_LABEL,
  },
  "nextjs-gelistirme": {
    micro: { tr: "0 - 12.000 TL", en: "$0 - $700" },
    starter: { tr: "12.000 - 25.000 TL", en: "$700 - $1,400" },
    standard: { tr: "25.000 - 50.000 TL", en: "$1,400 - $2,850" },
    advanced: { tr: "50.000 - 90.000 TL", en: "$2,850 - $5,200" },
    enterprise: { tr: "90.000 TL+ / Tam Kapsamlı SaaS", en: "$5,200+ / Full-Scale SaaS" },
    undecided: UNDECIDED_BUDGET_LABEL,
  },
  "ozel-yazilim-gelistirme": {
    micro: { tr: "0 - 15.000 TL", en: "$0 - $850" },
    starter: { tr: "15.000 - 30.000 TL", en: "$850 - $1,700" },
    standard: { tr: "30.000 - 60.000 TL", en: "$1,700 - $3,400" },
    advanced: { tr: "60.000 - 110.000 TL", en: "$3,400 - $6,300" },
    enterprise: { tr: "110.000 TL+ / Uçtan Uca Sistem", en: "$6,300+ / End-to-End System" },
    undecided: UNDECIDED_BUDGET_LABEL,
  },
};

const timelineLabels: Record<TimelineOption, { tr: string; en: string }> = {
  asap: { tr: "Acil (1-2 hafta içinde başlangıç)", en: "ASAP (Start within 1-2 weeks)" },
  this_month: { tr: "Bu ay içinde", en: "Within this month" },
  flexible: { tr: "Esnek zaman planı", en: "Flexible timeline" },
};

const complexityLabels: Record<ComplexityId, { tr: string; en: string }> = {
  standard: { tr: "MVP / Standart", en: "MVP / Standard" },
  advanced: { tr: "İleri Seviye", en: "Advanced" },
  enterprise: { tr: "Kurumsal / Yüksek Ölçek", en: "Enterprise / High Scale" },
};

export function getBudgetLabel(option: BudgetOption, locale: "tr" | "en", service?: string) {
  const map =
    (service ? serviceBudgetLabels[service] : undefined) ??
    serviceBudgetLabels["ozel-yazilim-gelistirme"];
  return map[option][locale];
}

export function getTimelineLabel(option: TimelineOption, locale: "tr" | "en") {
  return timelineLabels[option][locale];
}

export function getComplexityLabel(complexity: ComplexityId, locale: "tr" | "en") {
  return complexityLabels[complexity][locale];
}

export function resolveScopeSummary(input: {
  service: string;
  method?: string;
  complexity?: ComplexityId;
  delivery?: DeliveryId;
  locale: "tr" | "en";
}) {
  const isEn = input.locale === "en";
  const serviceConfig = getServiceConfig(input.service);
  const method = input.method
    ? serviceConfig.methods.find((m) => m.id === input.method)
    : undefined;
  const delivery = input.delivery ? deliveryMeta[input.delivery] : undefined;
  const estimate =
    method && input.complexity && input.delivery
      ? method.timelines[input.complexity][input.delivery][input.locale]
      : undefined;

  return {
    serviceTitle: isEn ? serviceConfig.serviceNameEN : serviceConfig.serviceNameTR,
    methodTitle: method ? (isEn ? method.labelEN : method.labelTR) : undefined,
    complexityTitle: input.complexity ? getComplexityLabel(input.complexity, input.locale) : undefined,
    deliveryTitle: delivery ? (isEn ? delivery.labelEN : delivery.labelTR) : undefined,
    estimatedTimeline: estimate,
  };
}

export function buildContactBriefText(data: ContactBriefDTO): {
  subject: string;
  body: string;
  mailtoUrl: string;
} {
  const isEn = data.locale === "en";
  const scope = resolveScopeSummary({
    service: data.service,
    method: data.method,
    complexity: data.complexity,
    delivery: data.delivery,
    locale: data.locale,
  });

  const subject = isEn
    ? `[Project Brief] ${scope.serviceTitle} — ${data.name}`
    : `[Proje Talebi] ${scope.serviceTitle} — ${data.name}`;

  const lines = [
    isEn ? `Name: ${data.name}` : `Ad Soyad: ${data.name}`,
    `Email: ${data.email}`,
    ...(data.company ? [isEn ? `Company / Project: ${data.company}` : `Şirket / Proje: ${data.company}`] : []),
    isEn ? `Service: ${scope.serviceTitle}` : `Hizmet: ${scope.serviceTitle}`,
    ...(scope.methodTitle ? [isEn ? `Architecture: ${scope.methodTitle}` : `Mimari Yaklaşım: ${scope.methodTitle}`] : []),
    ...(scope.complexityTitle ? [isEn ? `Scope Tier: ${scope.complexityTitle}` : `Kapsam Seviyesi: ${scope.complexityTitle}`] : []),
    ...(scope.deliveryTitle ? [isEn ? `Delivery Layer: ${scope.deliveryTitle}` : `Teslimat Katmanı: ${scope.deliveryTitle}`] : []),
    ...(scope.estimatedTimeline ? [isEn ? `Estimated Window: ${scope.estimatedTimeline}` : `Tahmini Süre: ${scope.estimatedTimeline}`] : []),
    isEn
      ? `Budget Range: ${getBudgetLabel(data.budgetRange, "en", data.service)}`
      : `Bütçe Aralığı: ${getBudgetLabel(data.budgetRange, "tr", data.service)}`,
    isEn
      ? `Target Start: ${getTimelineLabel(data.timeline, "en")}`
      : `Başlangıç Zamanı: ${getTimelineLabel(data.timeline, "tr")}`,
    "",
    isEn ? "Project Brief:" : "Proje Detayları:",
    data.message,
  ];

  const body = lines.join("\n");
  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { subject, body, mailtoUrl };
}
