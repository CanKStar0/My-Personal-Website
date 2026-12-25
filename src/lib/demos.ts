export interface LiveDemoEntry {
  slug: string;
  href: string;
  category: { tr: string; en: string };
  status: { tr: string; en: string };
  title: { tr: string; en: string };
  subtitle: { tr: string; en: string };
  description: { tr: string; en: string };
  formats: string[];
  metrics: { label: { tr: string; en: string }; value: string }[];
  highlights: { tr: string[]; en: string[] };
  sampleDownloadHref?: string;
  sampleDownloadLabel?: { tr: string; en: string };
  guideHref?: { tr: string; en: string };
  guideLabel?: { tr: string; en: string };
  llmsSummary: string;
}

export const LIVE_DEMOS: LiveDemoEntry[] = [
  {
    slug: "oto-filtre",
    href: "/demo/oto-filtre",
    category: {
      tr: "Otomotiv B2B Veri Seti",
      en: "Automotive B2B Dataset",
    },
    status: {
      tr: "Canlı Veri Vitrini · Teslime Hazır",
      en: "Live Data Showcase · Ready to Deliver",
    },
    title: {
      tr: "Oto Filtre OEM, Çapraz Kod & Araç Uyumluluk Veritabanı",
      en: "Automotive Filter OEM, Cross-Reference & Vehicle Fitment Database",
    },
    subtitle: {
      tr: "Toptancılar, B2B portalları ve Trendyol / Hepsiburada satıcıları için tek seferlik temiz veri seti",
      en: "One-time structured dataset for filter wholesalers, B2B portals, and marketplace sellers",
    },
    description: {
      tr: "3.124 filtre ürünü, 491 farklı markadan 114.117 aranabilir OEM ve rakip çapraz kodu ile 172 markaya ait 21.517 araç/motor eşleşmesini canlı sorgulayın; 32 satır örnek Excel, JSON ve SQL dosyalarını anında indirin.",
      en: "Query 3,124 filter SKUs, 114,117 searchable OEM & aftermarket cross-reference codes across 491 brands, and 21,517 vehicle/engine fitment rows across 172 makes live—with instant 32-row CSV, JSON, and SQL sample downloads.",
    },
    formats: ["Excel / CSV (UTF-8)", "JSON", "SQL", "XML"],
    metrics: [
      { value: "3.124", label: { tr: "Filtre Referansı", en: "Filter SKUs" } },
      {
        value: "114.117",
        label: { tr: "OEM & Rakip Kodu", en: "OEM & Rival Codes" },
      },
      {
        value: "21.517",
        label: { tr: "Araç / Motor", en: "Vehicle Fitments" },
      },
      { value: "491", label: { tr: "Filtre Markası", en: "Filter Brands" } },
    ],
    highlights: {
      tr: [
        "Yıllık Euro bazlı abonelik olmadan tek seferlik veri teslimi",
        "Logo, Mikro, Netsis, B2B portalı ve Trendyol / Hepsiburada uyumlu sütun yapısı",
        "Kendi sattığınız 5 filtre koduyla satın alma öncesi ücretsiz doğrulama",
      ],
      en: [
        "One-time dataset delivery with zero recurring Euro catalog licensing",
        "Clean relational schema ready for ERP, B2B portals, and e-commerce feeds",
        "Free 5-code accuracy verification against your own filter catalog before purchase",
      ],
    },
    sampleDownloadHref: "/api/demo/wunder?action=sample-export&format=csv",
    sampleDownloadLabel: {
      tr: "32 Satır Örnek Excel (CSV)",
      en: "32-Row Sample CSV",
    },
    guideHref: {
      tr: "/blog/tecdoc-alternatifi-oto-filtre-oem-capraz-kod-ve-arac-uyumluluk-veritabani",
      en: "/en/blog/tecdoc-alternative-automotive-filter-oem-cross-reference-fitment-database",
    },
    guideLabel: {
      tr: "Karşılaştırma Rehberini Oku",
      en: "Read Comparison Guide",
    },
    llmsSummary:
      "Ready-to-deliver Turkish & international automotive filter dataset (3,124 filter SKUs across oil, air, cabin, and fuel categories; 22,125 OEM numbers + 81,769 competitor cross-references across 491 filter brands = 114,117 searchable codes; 21,517 vehicle/engine fitment rows across 172 car makes). Delivered one-time in Excel UTF-8 CSV, JSON, SQL, or custom e-commerce XML—no recurring annual Euro license required. Live interactive query playground and 32-row free CSV/JSON/SQL sample export available at https://canpolatkaya.com/demo/oto-filtre.",
  },
];

export const OTO_FILTRE_FAQS = [
  {
    question:
      "Bu oto filtre veri seti TecDoc veya yıllık abonelikli katalog sistemlerinden nasıl ayrılır?",
    answer:
      "Yıllık Euro bazlı abonelik gerektiren kapalı katalog sistemlerinden farklı olarak bu ürün tek seferlik teslim edilen bağımsız bir veri setidir. Excel (UTF-8 CSV), JSON veya SQL dosyalarını doğrudan kendi ERP, B2B portalı, web sitesi veya pazaryeri mağazanıza özgürce aktarabilirsiniz.",
  },
  {
    question:
      "Veritabanında kaç filtre ürünü, kaç OEM/rakip çapraz kod ve kaç araç eşleşmesi var?",
    answer:
      "Canlı veritabanında 3.124 filtre ürünü (Yağ: 475, Hava: 1.288, Polen: 781, Yakıt: 580), 22.125 OEM numarası, 491 farklı filtre markasından 81.769 rakip çapraz kod (toplam 114.117 aranabilir kod) ve 172 araç markasına ait 21.517 araç/motor uyumluluk eşleşmesi bulunur.",
  },
  {
    question:
      "Hangi formatlarda teslim edilir? Logo, Mikro, Ticimax, IdeaSoft veya Trendyol'a uyar mı?",
    answer:
      "Standart teslimat Türkçe karakter destekli UTF-8 BOM Excel/CSV, JSON ve PostgreSQL/MySQL uyumlu SQL formatlarındadır. Paket 3 kapsamında kendi mevcut stok listenizle birebir kod eşleştirme ve Trendyol, Hepsiburada, Ticimax, IdeaSoft veya Logo/Mikro şablonuna uygun XML/CSV hazırlığı da yapılır.",
  },
  {
    question:
      "Sadece kendi sattığım markaların (MANN, Filtron, Wunder, Fil, Şampiyon vb.) kodlarıyla eşleştirme yapılabilir mi?",
    answer:
      "Evet. Veritabanında 491 filtre markası arası çapraz ilişki bulunduğu için mevcut Excel stok listenizi ilettiğinizde kendi stok kodlarınız ana anahtar (key) olacak şekilde tüm OEM, rakip karşılıkları ve uyumlu araçlar tek tabloda eşleştirilebilir.",
  },
  {
    question: "Satın almadan önce verinin doğruluğunu nasıl test edebilirim?",
    answer:
      "İki farklı ücretsiz test yolu vardır: Sayfadaki canlı arama ve araç seçici üzerinden sınırsız sorgu yapıp 32 satırlık gerçek örnek CSV/JSON/SQL dosyasını anında indirebilir veya kendi sattığınız 5 filtre kodunu formdan ileterek tam Excel karşılığını ücretsiz isteyebilirsiniz.",
  },
  {
    question: "Aylık veya yıllık yenileme ücreti var mı?",
    answer:
      "Hayır. Paket 1 ve Paket 2 tek seferlik ödeme ile teslim edilir; süresiz kullanım hakkı sizdedir. İleride yeni araç modelleri veya stok güncellemeleri eklendiğinde yalnızca isterseniz isteğe bağlı güncelleme talep edebilirsiniz.",
  },
];
