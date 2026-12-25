import type { Metadata } from "next";
import { DemosHubView } from "@/components/demos-hub-view";
import { LIVE_DEMOS } from "@/lib/demos";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Canlı B2B Demolar & Hazır Sektörel Veri Setleri",
  description:
    "Oto filtre OEM, rakip çapraz kod ve 21.517 araç uyumluluk veritabanı dahil canlı sorgulanabilir B2B demoları ve indirilebilir örnek CSV/JSON/SQL veri setleri.",
  alternates: {
    canonical: `${SITE_URL}/demolar`,
    languages: {
      tr: `${SITE_URL}/demolar`,
      en: `${SITE_URL}/en/demos`,
      "x-default": `${SITE_URL}/demolar`,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: `${SITE_URL}/demolar`,
    siteName: SITE_NAME,
    title: "Canlı B2B Demolar & Hazır Sektörel Veri Setleri | Canpolat Kaya",
    description:
      "Canlı sorgulanabilir oto filtre OEM & çapraz kod veritabanı ve B2B veri vitrinleri. 24 satır ücretsiz örnek Excel/CSV, JSON ve SQL indirin.",
  },
  robots: { index: true, follow: true },
};

export default function DemolarPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/demolar#webpage`,
        url: `${SITE_URL}/demolar`,
        name: "Canlı B2B Demolar & Hazır Sektörel Veri Setleri",
        description:
          "Canpolat Kaya tarafından geliştirilen canlı sorgulanabilir B2B veri vitrinleri ve indirilebilir sektörel veri setleri.",
        inLanguage: "tr-TR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: LIVE_DEMOS.map((demo, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: demo.title.tr,
            url: `${SITE_URL}${demo.href}`,
            description: demo.description.tr,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Demolar",
            item: `${SITE_URL}/demolar`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <DemosHubView locale="tr" />
    </>
  );
}
