import type { Metadata } from "next";
import { DemosHubView } from "@/components/demos-hub-view";
import { LIVE_DEMOS } from "@/lib/demos";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Live B2B Demos & Ready-to-Use Industry Datasets",
  description:
    "Explore live interactive B2B data playgrounds including the Automotive Filter OEM, Cross-Reference & 21,517 Vehicle Fitment Database with free CSV, JSON, and SQL sample exports.",
  alternates: {
    canonical: `${SITE_URL}/en/demos`,
    languages: {
      tr: `${SITE_URL}/demolar`,
      en: `${SITE_URL}/en/demos`,
      "x-default": `${SITE_URL}/demolar`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/en/demos`,
    siteName: SITE_NAME,
    title: "Live B2B Demos & Ready-to-Use Industry Datasets | Canpolat Kaya",
    description:
      "Query structured B2B datasets live in your browser and download free CSV, JSON, and SQL sample exports.",
  },
  robots: { index: true, follow: true },
};

export default function EnDemosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/en/demos#webpage`,
        url: `${SITE_URL}/en/demos`,
        name: "Live B2B Demos & Ready-to-Use Industry Datasets",
        description:
          "Interactive B2B data playgrounds and verified structured datasets built by Canpolat Kaya.",
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: LIVE_DEMOS.map((demo, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: demo.title.en,
            url: `${SITE_URL}${demo.href}`,
            description: demo.description.en,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/en`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Demos",
            item: `${SITE_URL}/en/demos`,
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
      <DemosHubView locale="en" />
    </>
  );
}
