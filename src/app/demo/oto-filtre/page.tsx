import { DataShowcaseClient } from "@/components/demo/b2b/data-showcase-client";
import { OTO_FILTRE_FAQS } from "@/lib/demos";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import {
  getB2BCatalogStats,
  getB2BProducts,
  getB2BVehiclesIndex,
} from "@/lib/wunder-demo";

export default function OtoFiltreDataShowcasePage() {
  const products = getB2BProducts(24);
  const { makes } = getB2BVehiclesIndex();
  const stats = getB2BCatalogStats();

  const pageUrl = `${SITE_URL}/demo/oto-filtre`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        "@id": `${pageUrl}#dataset`,
        name: "Oto Filtre OEM, Rakip Çapraz Kod ve Araç Uyumluluk Veritabanı",
        alternateName:
          "Automotive Filter OEM, Cross-Reference & Vehicle Fitment Dataset",
        description: `Oto filtre toptancıları, B2B yedek parça portalları ve e-ticaret satıcıları için ${stats.totalProducts} filtre ürünü, ${stats.totalRivalBrands} markadan ${stats.totalSearchCodes} aranabilir OEM ve rakip çapraz kod ve ${stats.totalVehicleBrands} araç markasına ait ${stats.totalVehicles} araç/motor uyumluluk eşleşmesi içeren tek seferlik hazır veri seti.`,
        url: pageUrl,
        inLanguage: "tr-TR",
        isAccessibleForFree: false,
        creator: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: SITE_NAME,
          url: SITE_URL,
        },
        keywords: [
          "oto filtre veritabanı",
          "OEM çapraz kod Excel",
          "araç uyumluluk verisi",
          "TecDoc alternatifi veri seti",
          "Trendyol yedek parça XML",
          "B2B filtre kataloğu",
        ],
        spatialCoverage: {
          "@type": "Place",
          name: "Türkiye & Avrupa Araç Parkı",
        },
        variableMeasured: [
          "Filtre Referans Kodu",
          "Kategori (Yağ, Hava, Polen, Yakıt)",
          "OEM Parça Numaraları",
          "Rakip / Muadil Çapraz Kodlar",
          "Araç Marka, Model, Yıl ve Motor Uyumluluğu",
        ],
        distribution: [
          {
            "@type": "DataDownload",
            name: "32 Satır Örnek Excel / CSV (UTF-8 BOM)",
            encodingFormat: "text/csv",
            contentUrl: `${SITE_URL}/api/demo/wunder?action=sample-export&format=csv`,
          },
          {
            "@type": "DataDownload",
            name: "32 Satır Örnek JSON",
            encodingFormat: "application/json",
            contentUrl: `${SITE_URL}/api/demo/wunder?action=sample-export&format=json`,
          },
          {
            "@type": "DataDownload",
            name: "Örnek SQL Tablo Şeması (PostgreSQL / MySQL)",
            encodingFormat: "application/sql",
            contentUrl: `${SITE_URL}/api/demo/wunder?action=sample-export&format=sql`,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Oto Filtre Hazır Veri Seti & Özel Stok Eşleştirme",
        provider: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: SITE_NAME,
          url: SITE_URL,
        },
        areaServed: "TR",
        serviceType: "B2B Automotive Filter Cross-Reference & Fitment Database",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Oto Filtre Veri Teslim Paketleri",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Paket 1 · Çapraz Kod & OEM Verisi (Excel/CSV)",
              description: `${stats.totalProducts} filtre ürünü, ${stats.totalOemCodes} OEM ve ${stats.totalRivalBrands} markadan ${stats.totalRivalCodes} rakip çapraz kod.`,
            },
            {
              "@type": "Offer",
              name: "Paket 2 · Tam Katalog + Araç Uyumluluk (CSV, JSON, SQL)",
              description: `Paket 1 kapsamı + ${stats.totalVehicleBrands} marka ve ${stats.totalVehicles} araç/motor uyumluluk tablosu + görsel arşivi.`,
            },
            {
              "@type": "Offer",
              name: "Paket 3 · Kendi Stok Listenize Özel Eşleştirme & XML",
              description:
                "Mevcut stok listenizin 114.117 kodla birebir eşleştirilmesi ve Trendyol/Hepsiburada/ERP/B2B formatında teslimi.",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: OTO_FILTRE_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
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
          {
            "@type": "ListItem",
            position: 3,
            name: "Oto Filtre Veritabanı",
            item: pageUrl,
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
      <DataShowcaseClient
        initialProducts={products}
        vehicleMakes={makes}
        stats={stats}
      />
    </>
  );
}
