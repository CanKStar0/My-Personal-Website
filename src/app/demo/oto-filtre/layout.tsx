import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/demo/oto-filtre`;
const TITLE =
  "Oto Filtre OEM, Çapraz Kod & Araç Uyumluluk Veritabanı | Hazır Excel, SQL, JSON Veri Seti";
const DESCRIPTION =
  "Oto filtre toptancıları, B2B portalları ve Trendyol / Hepsiburada satıcıları için 3.124 filtre ürünü, 491 markadan 114.117 OEM & rakip çapraz kod ve 21.517 araç eşleşmesi içeren tek seferlik hazır veritabanı. 32 satır ücretsiz örnek indirin.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: [
    "oto filtre veritabanı",
    "oto yedek parça çapraz kod veritabanı",
    "tecdoc alternatifi veri seti",
    "oto filtre oem çapraz kod excel",
    "trendyol oto yedek parça araç uyumluluk verisi",
    "filtre katalog xml json sql",
    "b2b yedek parça veri seti",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Oto Filtre OEM, Çapraz Kod ve Araç Uyumluluk Veritabanı",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function OtoFiltreDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
