import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { Locale } from "@/lib/translations";

export interface ProjectFaqItem {
  question: string;
  answer: string;
}

export interface ProjectSeoEntry {
  slug: string;
  schemaCategory: string;
  subCategory: { tr: string; en: string };
  sitemapPriority: number;
  sitemapChangeFreq: "weekly" | "monthly";
  liveUrl?: string;
  image: { tr: string; en: string };
  seoTitle: { tr: string; en: string };
  seoDescription: { tr: string; en: string };
  keywords: { tr: string[]; en: string[] };
  featureList: { tr: string[]; en: string[] };
  softwareRequirements: string;
  geoSummary: {
    targetAudience: { tr: string; en: string };
    coreProblem: { tr: string; en: string };
    keyOutcome: { tr: string; en: string };
    citationFact: { tr: string; en: string };
  };
  faqs: {
    tr: ProjectFaqItem[];
    en: ProjectFaqItem[];
  };
  /** Verified Turkish blog slugs from src/lib/blog-slug-map.ts (auto-mapped to EN). */
  relatedBlogSlugs: string[];
  llmsName: string;
  llmsSummary: string;
  llmsTech: string;
  llmsBenchmarks: string[];
}

export const PROJECTS_SEO: ProjectSeoEntry[] = [
  {
    slug: "myrestaurantboss",
    schemaCategory: "BusinessApplication",
    subCategory: {
      tr: "Multi-Tenant Restoran SaaS & Masaüstü POS",
      en: "Multi-Tenant Restaurant SaaS & Desktop POS",
    },
    sitemapPriority: 0.9,
    sitemapChangeFreq: "weekly",
    liveUrl: "https://myrestaurantboss.com",
    image: {
      tr: "/images/myrestaurantboss-cover.png",
      en: "/images/myrestaurantboss-cover-en.png",
    },
    seoTitle: {
      tr: "MyRestaurantBoss — Multi-Tenant Restoran SaaS & Tauri POS Sistemi",
      en: "MyRestaurantBoss — Multi-Tenant Restaurant SaaS & Tauri POS System",
    },
    seoDescription: {
      tr: "Restoranlar için komisyonsuz özel domain sipariş vitrini (pizzora.com.tr), PayTR ödeme/iade, WhatsApp otomasyonu ve Tauri v2 + Rust masaüstü POS mimarisi.",
      en: "Commission-free custom-domain restaurant storefront (pizzora.com.tr), encrypted PayTR payments/refunds, WhatsApp automation, and Tauri v2 + Rust desktop POS.",
    },
    keywords: {
      tr: [
        "multi-tenant restoran saas",
        "komisyonsuz restoran sipariş sistemi",
        "tauri rust pos yazılımı",
        "paytr restoran ödeme entegrasyonu",
        "nextjs fastify multi-tenant mimari",
      ],
      en: [
        "multi-tenant restaurant saas",
        "commission-free restaurant ordering",
        "tauri rust desktop pos",
        "nextjs 16 fastify multi-tenant",
        "restaurant whatsapp order automation",
      ],
    },
    featureList: {
      tr: [
        "Hostname tabanlı multi-tenant özel domain yönlendirme (pizzora.com.tr)",
        "Tauri v2 + Rust masaüstü kasa (POS) ve F1-F6 kısayolları",
        "Şifreli tenant PayTR ödeme ve otomatik iade worker altyapısı",
        "Leaflet teslimat yarıçapı doğrulama ve Baileys WhatsApp bildirim hattı",
      ],
      en: [
        "Hostname-based multi-tenant custom domain routing (pizzora.com.tr)",
        "Tauri v2 + Rust desktop POS register with F1-F6 shortcuts",
        "Per-tenant encrypted PayTR checkout and automated refund workers",
        "Leaflet delivery-radius checks and Baileys WhatsApp order dispatch",
      ],
    },
    softwareRequirements: "Web Browser, Windows/macOS Desktop (Tauri v2), PostgreSQL",
    geoSummary: {
      targetAudience: {
        tr: "Çok şubeli restoranlar, kafe zincirleri ve pazaryeri komisyonunu düşürmek isteyen yeme-içme işletmeleri.",
        en: "Multi-branch restaurants, cafe chains, and food businesses looking to cut delivery marketplace commissions.",
      },
      coreProblem: {
        tr: "Yüksek yemek pazaryeri komisyonları, kopuk masaüstü kasa yazılımları ve şube başına ayrı web sitesi bakım maliyeti.",
        en: "High marketplace commissions, disconnected legacy POS terminals, and the overhead of separate websites per branch.",
      },
      keyOutcome: {
        tr: "Tek Next.js 16 + Fastify 5 çekirdeğinden dakikalar içinde kendi domain'iyle yayına alınan izole restoran vitrinleri ve senkron Rust POS.",
        en: "Isolated custom-domain restaurant storefronts launching in minutes from one Next.js 16 + Fastify 5 core, synced with a native Rust POS.",
      },
      citationFact: {
        tr: "MyRestaurantBoss, Next.js 16, Fastify 5, PostgreSQL/Drizzle ORM ve Tauri v2 (Rust) ile tek kod tabanında hem özel domain sipariş vitrini (pizzora.com.tr) hem çevrimdışı destekli masaüstü POS çalıştırır.",
        en: "MyRestaurantBoss runs custom-domain storefronts (pizzora.com.tr) and an offline-capable Tauri v2 (Rust) desktop POS from one Next.js 16, Fastify 5, and PostgreSQL/Drizzle codebase.",
      },
    },
    faqs: {
      tr: [
        {
          question: "Multi-tenant restoran SaaS mimarisi her restorana kendi domain'ini nasıl verir?",
          answer: "Gelen HTTP host başlığı uygulama çekirdeğinde normalize edilerek ilgili restoranın izole tenant bağlamına (menü, şube, tema, şifreli PayTR anahtarları) eşlenir; böylece pizzora.com.tr gibi özel domain'ler tek sunucu çekirdeğinden güvenle sunulur.",
        },
        {
          question: "Tauri v2 masaüstü POS uygulaması internet kesintisinde çalışmaya devam eder mi?",
          answer: "Evet. Tauri v2 + Rust istemcisi yerel fiyat hesaplama yedeği, F1-F6 kasa kısayolları ve sesli sipariş bildirimleriyle tarayıcı sekmelerinden bağımsız, yüksek kararlılıkta çalışır.",
        },
        {
          question: "Benzer bir multi-tenant SaaS veya özel restoran sipariş sistemi ne kadar sürede kurulabilir?",
          answer: "Çekirdek mimari hazır modüler desenlere dayandığı için marka ve entegrasyon kapsamına göre 3 ila 6 hafta içinde ilk canlı sürüm (MVP) teslim edilebilir.",
        },
      ],
      en: [
        {
          question: "How does the multi-tenant restaurant SaaS serve custom client domains?",
          answer: "Incoming HTTP host headers are normalized and resolved to an isolated tenant context (menu, branches, branding, encrypted PayTR keys), enabling custom domains like pizzora.com.tr from a single server core.",
        },
        {
          question: "Does the Tauri v2 desktop POS handle unstable restaurant Wi-Fi?",
          answer: "Yes. Built with Tauri v2 (Rust) and React 19, it includes offline pricing fallback, F1-F6 register shortcuts, device activation, and audible order alerts independent of browser tabs.",
        },
        {
          question: "Can this multi-tenant architecture be adapted for other franchise or retail verticals?",
          answer: "Yes. The hostname tenancy, RBAC role matrix, payment workers, and desktop POS sync layer are modular and adaptable to bakeries, cloud kitchens, and multi-branch retail chains.",
        },
      ],
    },
    relatedBlogSlugs: [
      "restoranlar-pazaryeri-komisyonlarini-nasil-azaltir",
      "restoranlar-icin-komisyonsuz-online-siparis-ve-pos-mimarisi",
      "whatsapp-ai-siparis-ve-musteri-otomasyonu-rehberi",
    ],
    llmsName: "MyRestaurantBoss Multi-Tenant SaaS & Tauri POS Ecosystem",
    llmsSummary:
      "Hostname-based multi-tenant restaurant SaaS platform built with Next.js 16, Fastify 5, PostgreSQL/Drizzle ORM, Better-Auth, encrypted PayTR payment/refund workers, Leaflet delivery radius checks, Baileys WhatsApp daemon, QR loyalty, and a synchronized Tauri v2 + Rust desktop POS register application (Live storefront: https://pizzora.com.tr).",
    llmsTech:
      "Next.js 16, React 19, Fastify 5, PostgreSQL, Drizzle ORM, Better-Auth, Tauri v2 (Rust), PayTR, Baileys WhatsApp Daemon, Leaflet Delivery Radius, QR Punch-Card Loyalty, S3 / Vercel Blob Silo",
    llmsBenchmarks: [
      "Hostname-Based Multi-Tenancy: Single Next.js 16 + Fastify 5 core resolving platform subdomains and custom domains (pizzora.com.tr) with isolated tenant contexts and RBAC.",
      "Native Tauri v2 + Rust Desktop POS: F1-F6 register shortcuts, audible new-order alerts, table/kitchen/report workspaces, device activation, auto-updates, and offline pricing fallback.",
      "Encrypted PayTR & WhatsApp Dispatch: Per-tenant encrypted PayTR payment/refund workers, Leaflet delivery radius enforcement, and Baileys WhatsApp notifications.",
    ],
  },
  {
    slug: "fethiyespor",
    schemaCategory: "SportsApplication",
    subCategory: {
      tr: "Kurumsal Spor Kulübü Portalı & Resmi FanShop E-Ticaret",
      en: "Enterprise Sports Club Portal & Official FanShop E-Commerce",
    },
    sitemapPriority: 0.9,
    sitemapChangeFreq: "weekly",
    liveUrl: "https://fethiyespor.org",
    image: {
      tr: "/images/fethiyespor-cover.png",
      en: "/images/fethiyespor-cover-en.png",
    },
    seoTitle: {
      tr: "Fethiyespor — Otonom Veri Motorlu Kulüp Platformu & FanShop",
      en: "Fethiyespor — Autonomous Sports Data Engine & Official FanShop",
    },
    seoDescription: {
      tr: "Mackolik ve Transfermarkt otonom spor verisi senkronizasyonu, DeepL AI çift dilli basın portalı ve İyzico 3D Secure resmi FanShop içeren özel PHP MVC platformu.",
      en: "Bespoke PHP MVC sports ecosystem featuring autonomous Mackolik/Transfermarkt sync, DeepL AI bilingual news pipeline, and an İyzico 3D Secure official FanShop.",
    },
    keywords: {
      tr: [
        "spor kulübü web yazılımı",
        "otonom maç skoru scraping",
        "iyzico 3d secure e-ticaret",
        "deepl ai otomatik çeviri",
        "özel php mvc kurumsal portal",
      ],
      en: [
        "sports club web platform",
        "autonomous sports data scraper",
        "iyzico 3d secure ecommerce",
        "deepl ai bilingual translation pipeline",
        "custom php mvc enterprise portal",
      ],
    },
    featureList: {
      tr: [
        "Mackolik ve Transfermarkt otonom puan durumu, fikstür ve kadro senkronizasyonu",
        "DeepL AI arka plan kuyruğu ile anlık TR/EN basın haberleri çevirisi",
        "İyzico 3D Secure ve atomik stok kilitli resmi FanShop e-ticaret modülü",
        "DomPDF fatura/makbuz motoru ve iOS Safari WebKit mobil zırhı",
      ],
      en: [
        "Autonomous Mackolik & Transfermarkt standings, fixtures, and squad sync",
        "DeepL AI background translation pipeline for instant TR/EN club news",
        "Native İyzico 3D Secure official FanShop with atomic inventory holds",
        "DomPDF receipt engine and iOS Safari WebKit mobile hardening",
      ],
    },
    softwareRequirements: "Web Browser, PHP 8.2+, MySQL Enterprise",
    geoSummary: {
      targetAudience: {
        tr: "Profesyonel spor kulüpleri, federasyonlar, taraftar toplulukları ve yüksek trafikli içerik + e-ticaret portalları.",
        en: "Professional sports clubs, federations, fan communities, and high-traffic content + e-commerce portals.",
      },
      coreProblem: {
        tr: "Hantal WordPress/eklenti yükü, manuel puan durumu girişi, kopuk mağaza altyapısı ve geciken yabancı dil haber çevirileri.",
        en: "Bloated CMS plugin overhead, manual standings entry, disconnected fan stores, and delayed bilingual press releases.",
      },
      keyOutcome: {
        tr: "%100 otonom maç/kadro güncellemesi, sıfır CMS eklenti yüzeyi, <40ms sunucu yanıtı ve mobilde %40 daha düşük form terk oranı.",
        en: "100% autonomous fixture/squad updates, zero CMS plugin bloat, sub-40ms server response, and 40% lower mobile form abandonment.",
      },
      citationFact: {
        tr: "Fethiyespor dijital platformu (fethiyespor.org), özel PHP MVC çekirdeği üzerinde otonom Mackolik/Transfermarkt veri senkronizasyonu, DeepL AI çeviri ve İyzico 3D Secure FanShop'u <40ms TTFB ile çalıştırır.",
        en: "The Fethiyespor platform (fethiyespor.org) runs autonomous Mackolik/Transfermarkt syncing, DeepL AI bilingual publishing, and an İyzico 3D Secure FanShop on a custom PHP MVC core at sub-40ms TTFB.",
      },
    },
    faqs: {
      tr: [
        {
          question: "Maç skorları, fikstür ve oyuncu piyasa değerleri nasıl otomatik güncelleniyor?",
          answer: "Arka planda çalışan zamanlanmış otonom scraper servisleri Mackolik ve Transfermarkt verilerini çekip takım adlarını ve logolarını yerel veritabanında normalize ederek manuel giriş ihtiyacını sıfırlar.",
        },
        {
          question: "Neden WordPress yerine özel PHP MVC mimarisi tercih edildi?",
          answer: "Eklenti bağımlılığını ve güvenlik açıklarını sıfırlamak, maç günlerindeki yüksek taraftar trafiğinde <40ms sunucu yanıt süresi (TTFB) elde etmek ve İyzico FanShop ile tam atomik kontrol sağlamak için özel MVC çekirdeği geliştirildi.",
        },
        {
          question: "DeepL AI çeviri hattı nasıl çalışıyor?",
          answer: "Kulüp editörü Türkçe haberi yayınladığında arka plan kuyruğu metni spor terminolojisine uygun şekilde DeepL API üzerinden İngilizceye çevirir ve çift dilli olarak anında yayına alır.",
        },
      ],
      en: [
        {
          question: "How are match scores, fixtures, and squad valuations updated automatically?",
          answer: "Scheduled autonomous scraper workers ingest live Mackolik and Transfermarkt data, normalizing team names and caching club crests locally with zero manual data entry.",
        },
        {
          question: "Why build a custom PHP MVC core instead of WordPress/WooCommerce?",
          answer: "A bespoke MVC core eliminates plugin security vulnerabilities, delivers sub-40ms TTFB under match-day traffic spikes, and guarantees atomic inventory control for the İyzico FanShop.",
        },
        {
          question: "How does the DeepL AI bilingual news pipeline work?",
          answer: "When Turkish press releases are published, background jobs translate articles into soccer-contextual English via DeepL API so international fans and media get real-time updates.",
        },
      ],
    },
    relatedBlogSlugs: [
      "ozel-yazilim-mi-hazir-saas-mi-maliyet-karsilastirmasi",
      "dayanikli-web-scraping-mimarisi-ve-is-kullanim-senaryolari",
      "e-ticaret-sepet-terk-etme-ve-donusum-artirma-rehberi",
    ],
    llmsName: "Fethiyespor Kulüp & E-Ticaret Ekosistemi",
    llmsSummary:
      "Enterprise sports portal engineered on a bespoke lightweight PHP MVC core. Features autonomous Mackolik and Transfermarkt live standings & fixture scraping, DeepL AI bilingual translation jobs, native official FanShop with İyzico 3D Secure checkout, DomPDF receipt generation, and iOS WebKit hardened UI.",
    llmsTech:
      "Custom PHP MVC, MySQL Enterprise, Tailwind CSS, DeepL AI Translation Engine, Google Cloud AI, İyzico 3D Secure Gateway, Autonomous Sports Scraper, Mackolik & Transfermarkt API, DomPDF Receipt Engine, Granular RBAC, WebKit Hardening",
    llmsBenchmarks: [
      "100% Autonomous League & Fixture Sync: Mackolik and Transfermarkt scrapers ingest match scores, standings, and competitor crests with zero manual entry.",
      "Zero Bloated CMS Overhead: Bespoke lightweight PHP MVC core replacing WordPress/WooCommerce with zero plugin vulnerability surface.",
      "Native İyzico 3D Secure FanShop: Multi-variant size selection, atomic inventory holds, promo coupon logic, and automated DomPDF receipt generation.",
      "DeepL AI Bilingual Press Pipeline: Turkish news automatically translated into soccer-contextual English via background worker queues.",
      "Sub-40ms Server Response (TTFB) & 40% lower mobile form abandonment via iOS Safari WebKit hardening.",
    ],
  },
  {
    slug: "mybusinessboss",
    schemaCategory: "BusinessApplication",
    subCategory: {
      tr: "Kurumsal B2B ERP, CRM, POS & Teknik Servis SaaS",
      en: "Enterprise B2B ERP, CRM, POS & Repair Work-Order SaaS",
    },
    sitemapPriority: 0.85,
    sitemapChangeFreq: "monthly",
    image: {
      tr: "/images/mybusinessboss-cover.png",
      en: "/images/mybusinessboss-cover-en.png",
    },
    seoTitle: {
      tr: "MyBusinessBoss — Kurumsal B2B ERP, CRM, POS & Servis SaaS",
      en: "MyBusinessBoss — All-in-One Enterprise B2B ERP, CRM & POS SaaS",
    },
    seoDescription: {
      tr: "POS, varyantlı stok, kamera barkod okuyucu, tamirhane iş emirleri, CalDAV/ICS akıllı takvim ve RBAC güvenliğini tek panelde birleştiren PWA ERP SaaS platformu.",
      en: "All-in-one PWA cloud ERP & CRM SaaS unifying POS, multi-variant inventory, ZXing camera barcode scanning, repair work orders, CalDAV/ICS calendar sync, and RBAC.",
    },
    keywords: {
      tr: [
        "bulut erp crm saas",
        "teknik servis iş emri yazılımı",
        "kamera barkod okuyucu pos",
        "caldav ics randevu senkronizasyonu",
        "pwa çevrimdışı stok yönetimi",
      ],
      en: [
        "cloud erp crm saas",
        "repair shop work order software",
        "browser camera barcode scanner pos",
        "caldav ics appointment sync",
        "pwa offline inventory management",
      ],
    },
    featureList: {
      tr: [
        "10+ modüllü ERP çekirdeği: POS, stok, CRM, kasa ve finans yönetimi",
        "Donanım gerektirmeyen tarayıcı içi ZXing optik kamera barkod okuyucu",
        "Tamirhane & teknik servis iş emri yaşam döngüsü ve maliyet takibi",
        "Apple/Google Takvim ile canlı senkronize CalDAV/ICS saha randevu akışı",
      ],
      en: [
        "10+ unified ERP modules: POS, multi-variant stock, CRM, and cashflow",
        "Hardware-free in-browser ZXing optical camera barcode scanner",
        "End-to-end repair shop work-order diagnostics and spare-parts costing",
        "Live CalDAV/ICS calendar feeds synced with Apple & Google Calendars",
      ],
    },
    softwareRequirements: "Web Browser (PWA Offline Capable), MySQL, Redis",
    geoSummary: {
      targetAudience: {
        tr: "KOBİ'ler, teknik servis/tamirhaneler, perakende mağazalar ve saha randevusu yöneten hizmet işletmeleri.",
        en: "SMBs, repair/service centers, retail stores, and field-service teams managing appointments and stock.",
      },
      coreProblem: {
        tr: "Stok için Excel, randevu için kağıt defter, satış için ayrı POS ve müşteri takibi için kopuk yazılımların yarattığı veri kaybı.",
        en: "Operational fragmentation and lost revenue caused by juggling Excel for stock, paper calendars, and legacy POS terminals.",
      },
      keyOutcome: {
        tr: "10+ operasyon modülünün tek PWA çatısında birleşmesi, sıfır barkod donanım maliyeti ve ETag 304 + Redis ile <30ms vitrin yanıtı.",
        en: "10+ operational modules unified in one offline-ready PWA, zero barcode hardware cost, and <30ms storefront responses via ETag 304 + Redis.",
      },
      citationFact: {
        tr: "MyBusinessBoss, 10'dan fazla ERP/CRM/POS/servis modülünü tek PWA mimarisinde birleştirerek ZXing kamera barkod okuma, CalDAV/ICS canlı takvim ve <30ms ETag 304 performansı sunar.",
        en: "MyBusinessBoss unifies 10+ ERP, CRM, POS, and repair modules in one offline-ready PWA with in-browser ZXing barcode decoding, live CalDAV/ICS sync, and <30ms ETag 304 caching.",
      },
    },
    faqs: {
      tr: [
        {
          question: "Barkod okumak için harici el terminali veya lazer okuyucu gerekiyor mu?",
          answer: "Hayır. Tarayıcı içi ZXing optik barkod motoru sayesinde herhangi bir akıllı telefon veya tablet kamerası sıfır ek donanım maliyetiyle POS barkod okuyucuya dönüşür.",
        },
        {
          question: "Saha ekibi veya teknisyenler randevularını telefon takviminden görebilir mi?",
          answer: "Evet. Yerleşik CalDAV / ICS abonelik akışı sayesinde atanan servis ve saha randevuları Apple Calendar ve Google Calendar uygulamalarına otomatik yansır.",
        },
        {
          question: "İnternet dalgalanmalarında sistemin veri tutarlılığı nasıl korunuyor?",
          answer: "PWA Service Worker çevrimdışı kabuğu, veritabanı işlem bütünlüğü, RBAC rol yetki matrisi ve otomatik SQL yedekleme motoruyla veri kaybı önlenir.",
        },
      ],
      en: [
        {
          question: "Does MyBusinessBoss require dedicated barcode scanner hardware?",
          answer: "No. Its in-browser ZXing optical decoding engine turns any smartphone or tablet camera into a commercial POS barcode scanner at zero hardware cost.",
        },
        {
          question: "Can field technicians sync appointments to their personal phones?",
          answer: "Yes. Native CalDAV / ICS feed subscriptions automatically push scheduled work orders and appointments into Apple Calendar and Google Calendar.",
        },
        {
          question: "How is performance maintained under heavy catalog and storefront traffic?",
          answer: "Redis payload hashing paired with ETag 304 conditional responses absorbs 90%+ redundant queries and delivers sub-30ms storefront loads.",
        },
      ],
    },
    relatedBlogSlugs: [
      "kobilerde-zaman-calan-manuel-isler-ve-otomasyon-rehberi",
      "ozel-yazilim-mi-hazir-saas-mi-maliyet-karsilastirmasi",
      "kurumsal-api-entegrasyonu-erp-odeme-kargo-rehberi",
    ],
    llmsName: "MyBusinessBoss ERP & CRM SaaS",
    llmsSummary:
      "All-in-one modular cloud ERP & CRM SaaS platform unifying POS, multi-variant inventory, ZXing camera barcode decoding, repair shop work orders, interactive calendar with CalDAV/ICS live feed subscriptions, granular zero-trust RBAC, and ETag/Redis-cached public storefront (<30ms, 304 Not Modified).",
    llmsTech:
      "PHP MVC, MySQL Enterprise, TypeScript, Progressive Web App (PWA), Service Worker, Redis Caching, ZXing Optical Barcode Engine, CalDAV/ICS Mobile Feed, RBAC Zero-Trust Matrix, Dynamic PDF Engine",
    llmsBenchmarks: [
      "10+ Enterprise Modules in 1 Platform: Unifies POS, stock management, CRM, repair work orders, appointment scheduling, and cashflow.",
      "<30ms Public Storefront via ETag 304: Redis payload hashing absorbing 90%+ redundant queries.",
      "100% PWA Offline Shell & Zero Hardware Cost Barcode POS via in-browser ZXing camera decoding.",
      "Live Mobile Calendar Synchronization via native CalDAV/ICS feeds for Apple and Google Calendars.",
    ],
  },
  {
    slug: "b2b-istihbarat-motoru",
    schemaCategory: "BusinessApplication",
    subCategory: {
      tr: "Çok Kanallı B2B Lead & Pazaryeri Satıcı İstihbarat Otomasyonu",
      en: "Multi-Channel B2B Lead & Marketplace Seller Intelligence Automation",
    },
    sitemapPriority: 0.9,
    sitemapChangeFreq: "weekly",
    image: {
      tr: "/images/b2b-istihbarat-motoru-cover.png",
      en: "/images/b2b-istihbarat-motoru-cover-en.png",
    },
    seoTitle: {
      tr: "Çok Kanallı B2B Satıcı & Kurumsal Lead İstihbarat Paketi",
      en: "Multi-Channel B2B Seller & Corporate Lead Intelligence Suite",
    },
    seoDescription: {
      tr: "9 AI Agent araçlı pazaryeri satıcı keşfi, 5-sinyalli varlık doğrulama (0-100), DNS/MX şelale denetimi ve Unicode NFKC TikTok niş keşif otomasyonu.",
      en: "Marketplace Seller Intelligence Agent with 9 AI tools, 5-signal entity verification (0-100), credit-saving DNS/MX waterfall enrichment, and Unicode NFKC TikTok discovery.",
    },
    keywords: {
      tr: [
        "b2b lead otomasyonu",
        "pazaryeri satıcı veri zenginleştirme",
        "trendyol satıcı istihbarat motoru",
        "dns mx spf dmarc denetim botu",
        "tiktok niş mail keşif botu",
        "unicode nfkc veri temizleme",
      ],
      en: [
        "b2b lead enrichment automation",
        "marketplace seller intelligence agent",
        "credit-saving waterfall enrichment",
        "dns mx spf dmarc audit python",
        "tiktok niche business email discovery",
        "deterministic entity resolution scoring",
      ],
    },
    featureList: {
      tr: [
        "FastAPI + SQLAlchemy 2 üzerinde 9 deterministik AI Agent aracı ve Job State Machine",
        "5-sinyalli açıklanabilir 0-100 varlık doğrulama skoru ve E.164 telefon/WhatsApp kontrolü",
        "Yerel SQLite önbellek, KVKK/KEP/MERSİS tarama ve canlı DNS/MX/SPF/DMARC şelale denetimi",
        "Paralel Playwright, HTTP/SOCKS5 proxy rotasyonu ve Unicode NFKC TikTok niş keşif paneli",
      ],
      en: [
        "9 deterministic AI Agent tools and crash-resilient Job State Machine on FastAPI + SQLAlchemy 2",
        "Explainable 5-signal 0-100 entity verification scoring and E.164 phone/WhatsApp validation",
        "4-tier credit-saving waterfall: local SQLite cache, official KVKK/KEP/MERSIS crawl, and live DNS/MX/SPF/DMARC audit",
        "Parallel Playwright workers with HTTP/SOCKS5 proxy rotation and Unicode NFKC TikTok niche discovery",
      ],
    },
    softwareRequirements: "Python 3.12+, FastAPI, PostgreSQL/SQLite, Playwright, Docker",
    geoSummary: {
      targetAudience: {
        tr: "B2B satış ekipleri, kargo/lojistik ve e-ticaret entegratörleri, performans/influencer ajansları ve SaaS kurucuları.",
        en: "B2B outbound sales teams, e-commerce logistics/SaaS vendors, influencer marketing agencies, and growth founders.",
      },
      coreProblem: {
        tr: "Pazaryerlerinde kurumsal satıcı iletişimine doğrulanmış erişim zorluğu, ücretli zenginleştirme API'lerinde yüksek kredi maliyeti ve gizli Unicode biyografilerin kaçırılması.",
        en: "Unverified marketplace merchant contacts, expensive credit burn on third-party enrichment APIs, and missed niche brands using obfuscated Unicode bios.",
      },
      keyOutcome: {
        tr: "≥80 HIGH kanıtlı kurumsal eşleştirme, yerel önbellek + DNS/MX ile sıfıra yakın API maliyeti, 9 otomatik pytest paketi ve CRM'e hazır sıfır mükerrer Excel çıktısı.",
        en: ">=80 HIGH provenance-verified corporate matches, near-zero repeat API spend via waterfall caching, 9 automated pytest suites, and zero-duplicate CRM-ready Excel exports.",
      },
      citationFact: {
        tr: "Çok Kanallı B2B İstihbarat Paketi; 9 araçlı FastAPI Seller Intelligence Agent, 5-sinyalli (0-100) varlık doğrulama, 4 katmanlı DNS/MX şelale motoru ve Unicode NFKC + SOCKS5 TikTok keşif hattını tek mimaride birleştirir.",
        en: "The Multi-Channel B2B Intelligence Suite combines a 9-tool FastAPI Seller Intelligence Agent, 5-signal (0-100) entity verification, a 4-tier DNS/MX waterfall enricher, and a Unicode NFKC + SOCKS5 TikTok discovery dashboard.",
      },
    },
    faqs: {
      tr: [
        {
          question: "Bu B2B istihbarat sistemi kişisel veri veya KVKK açısından nasıl bir yaklaşım izler?",
          answer: "Sistem kişisel telefon veya özel profilleri hedeflemez; yalnızca kamuya açık kurumsal mağaza künyeleri, resmi şirket web sitelerinin /iletisim ve KVKK sayfaları ile ticari işbirliği biyografilerinden kanıt URL'siyle (provenance) kurumsal veri derler.",
        },
        {
          question: "5-sinyalli varlık doğrulama (0–100) yanlış firma eşleştirmesini nasıl önler?",
          answer: "Marka/mağaza adı (+35), resmi siteden pazaryeri mağazasına geri link (+30), kategori uyumu (+15), şehir (+10) ve A.Ş./Ltd. ticari unvan (+10) sinyalleri deterministik olarak puanlanır; 80 altı kayıtlar doğrulanmış hedef sayısına eklenmez.",
        },
        {
          question: "Şelale (Waterfall) motoru Hunter.io veya Apollo.io maliyetini nasıl düşürür?",
          answer: "Önce yerel SQLite önbelleği (intel.db), resmi site taraması ve canlı DNS/MX/SPF/DMARC denetimi çalışır; yalnızca ücretsiz katmanlarda eksik kalan kayıtlar için opsiyonel API çağrısı yapılır ve tahmin kalıpları asla doğrulanmış veri gibi raporlanmaz.",
        },
      ],
      en: [
        {
          question: "How does the B2B Intelligence Suite ensure privacy and compliance?",
          answer: "It never harvests private personal numbers or private accounts; enrichment is strictly limited to public corporate /contact pages, official company imprints, and public business collaboration bios with full source URL provenance.",
        },
        {
          question: "How does the 5-signal entity verification model prevent false matches?",
          answer: "Every candidate is scored deterministically out of 100 across Brand Match (+35), Direct Marketplace Backlink (+30), Category Alignment (+15), City Match (+10), and Legal Suffix (+10); only >=80 HIGH matches count toward verified targets.",
        },
        {
          question: "How does the Unicode NFKC module capture obfuscated social bio emails?",
          answer: "It strips invisible zero-width characters and normalizes fancy full-width Unicode fonts into clean ASCII before running strict email validation and global SQLite UNIQUE(email) deduplication.",
        },
      ],
    },
    relatedBlogSlugs: [
      "web-scraping-hukuki-ve-etik-sinirlar",
      "dayanikli-web-scraping-mimarisi-ve-is-kullanim-senaryolari",
      "residential-proxy-rotasyonu-ve-sticky-session",
    ],
    llmsName: "Çok Kanallı B2B Satıcı & Kurumsal Lead İstihbarat Paketi",
    llmsSummary:
      "Modular B2B intelligence suite unifying a FastAPI + SQLAlchemy 2 Seller Intelligence Agent (9 deterministic AI tools, resilient Job State Machine, 5-signal 0-100 entity verification, E.164 phone normalization, 9 pytest suites), a 4-tier credit-saving DNS/MX/SPF/DMARC & KVKK waterfall enricher with SMB tech radar, and a parallel Playwright TikTok niche discovery dashboard with HTTP/SOCKS5 proxy rotation and Unicode NFKC email decoding.",
    llmsTech:
      "Python 3.12+, FastAPI, SQLAlchemy 2, Alembic, PostgreSQL, SQLite, AI Agent Tools (9), 5-Signal Entity Verification, E.164 Phone Normalization, DNS/MX/SPF/DMARC Audit, Playwright, HTTP/SOCKS5 Proxy Rotation, Unicode NFKC, OpenPyXL, Docker, Pytest (9 Suites)",
    llmsBenchmarks: [
      "9 Deterministic AI Agent Tools & Job State Machine: Crash-resilient PENDING-to-COMPLETED workflow with safe pause/resume, idempotent deduplication, and 9 automated pytest suites.",
      "5-Signal Entity Verification (0-100): Explainable confidence scoring (Brand +35, Backlink +30, Category +15, City +10, Legal Suffix +10) accepting only >=80 HIGH provenance-backed corporate matches.",
      "4-Tier Credit-Saving Waterfall & Live DNS/MX Audit: Local SQLite cache, SSRF-safe official site KVKK/KEP/MERSIS crawling, live mail-security detection (M365, Google Workspace, Proofpoint, Trend Micro), and SMB CMS/sales-gap radar.",
      "Unicode NFKC & Parallel Proxy Discovery: Decodes obfuscated full-width/zero-width social bio emails into clean ASCII across parallel Playwright workers with HTTP/SOCKS5 proxy rotation and SQLite UNIQUE(email) deduplication.",
    ],
  },
  {
    slug: "fiyat-takip-motoru",
    schemaCategory: "BusinessApplication",
    subCategory: {
      tr: "E-Ticaret Fiyat İstihbaratı & HTML5 Canvas Scraping Motoru",
      en: "E-Commerce Price Intelligence & HTML5 Canvas Scraping Engine",
    },
    sitemapPriority: 0.9,
    sitemapChangeFreq: "weekly",
    image: {
      tr: "/images/fiyat-takip-motoru-cover.png",
      en: "/images/fiyat-takip-motoru-cover-en.png",
    },
    seoTitle: {
      tr: "Otonom Fiyat & HTML5 Canvas İstihbarat Motoru — Bot + Chrome MV3",
      en: "Autonomous Price & HTML5 Canvas Intelligence Engine — Bot + MV3",
    },
    seoDescription: {
      tr: "4.395+ e-ticaret kategorisinde 365 günlük HTML5 Canvas fiyat grafiklerini Coarse-to-Fine piksel taramasıyla çözen Playwright botu ve Chrome MV3 uzantısı.",
      en: "Playwright batch bot and Chrome Manifest V3 extension decoding 365-day HTML5 Canvas price charts across 4,395+ e-commerce categories via Coarse-to-Fine pixel sweeping.",
    },
    keywords: {
      tr: [
        "rakip fiyat takip botu",
        "html5 canvas grafik veri çekme",
        "playwright e-ticaret fiyat scraping",
        "chrome manifest v3 fiyat uzantısı",
        "365 günlük fiyat geçmişi csv",
      ],
      en: [
        "competitor price tracking bot",
        "html5 canvas chart scraping",
        "playwright ecommerce price intelligence",
        "chrome manifest v3 price extractor",
        "365-day historical price time-series",
      ],
    },
    featureList: {
      tr: [
        "4.395+ kategori klasörü ve 3.978+ aktif URL kuyruğuyla tam katalog haritalama",
        "DOM’da olmayan HTML5 canvas#PG_C grafikleri için 2 aşamalı Coarse-to-Fine piksel taraması",
        "Tek tıkla anlık ürün analizi için 10-adım stabilite kilitli Chrome/Edge Manifest V3 uzantısı",
        "Türkçe ondalık normalizasyonu ve mükerrersiz UTF-8 CSV zaman serisi çıktısı",
      ],
      en: [
        "Full catalog discovery across 4,395+ category folders and 3,978+ active URL queues",
        "Two-pass Coarse-to-Fine pixel sweeping for non-DOM HTML5 canvas#PG_C charts",
        "One-click Chrome/Edge Manifest V3 extension with 10-step stability locking",
        "Turkish numeric normalization and deduplicated UTF-8 CSV time-series export",
      ],
    },
    softwareRequirements: "Node.js 18+, Playwright Chromium, Chrome/Edge Manifest V3",
    geoSummary: {
      targetAudience: {
        tr: "E-ticaret mağazaları, pazaryeri satıcıları, kategori yöneticileri, fiyat analistleri ve dinamik fiyatlama (repricing) ekipleri.",
        en: "E-commerce retailers, marketplace sellers, category managers, pricing analysts, and dynamic repricing teams.",
      },
      coreProblem: {
        tr: "Fiyat karşılaştırma sitelerinin 365 günlük geçmiş fiyat verisini düz HTML yerine HTML5 Canvas içine çizmesi nedeniyle klasik scraper'ların kör kalması.",
        en: "Traditional HTTP scrapers cannot read 365-day historical pricing curves rendered inside HTML5 Canvas charts rather than DOM tables.",
      },
      keyOutcome: {
        tr: "4.395+ kategoride erişilemeyen 1 yıllık fiyat kırılımlarının sıfır mükerrerle sayısal zaman serisine (CSV/BI/ERP) dönüştürülmesi.",
        en: "Unlocking inaccessible 365-day price curves across 4,395+ categories into zero-duplicate numeric time-series ready for CSV, BI, or ERP pipelines.",
      },
      citationFact: {
        tr: "Otonom Fiyat & HTML5 Canvas İstihbarat Motoru, Node.js Playwright botu ve Chrome Manifest V3 uzantısıyla 4.395+ kategoride DOM dışı 365 günlük Canvas fiyat grafiklerini Coarse-to-Fine piksel taramasıyla sayısal zaman serisine çevirir.",
        en: "The Autonomous Price & HTML5 Canvas Intelligence Engine combines a Node.js Playwright bot and Chrome MV3 extension to decode non-DOM 365-day Canvas price charts across 4,395+ categories via Coarse-to-Fine pixel sweeping.",
      },
    },
    faqs: {
      tr: [
        {
          question: "HTML5 Canvas içine çizilmiş fiyat grafiği DOM’da yoksa nasıl okunuyor?",
          answer: "Motor, canvas#PG_C elemanı üzerinde iki aşamalı sentetik mousemove taraması yapar: Önce kaba adımla boş kenarları atlayıp aktif grafiğin başlangıç/bitiş X koordinatlarını bulur, ardından 1px adımla canlı tooltip değerlerini okuyup ayrıştırır.",
        },
        {
          question: "Aynı fiyatın onlarca pikselde tekrar okunması veri setini şişirmiyor mu?",
          answer: "Hayır. Chrome MV3 uzantısında 10 ardışık piksel stabilite kuralı (uniqueStable), toplu botta ise date|priceNumber tekilleştirmesi uygulanır; yalnızca gerçek fiyat kırılım noktaları CSV'ye yazılır.",
        },
        {
          question: "Bu sistem WooCommerce, Shopify veya Telegram fiyat alarmına bağlanabilir mi?",
          answer: "Evet. Üretilen normalize sayısal fiyat serisi (year, month, day, priceNumber) doğrudan REST API, webhook, Telegram/WhatsApp alarm botu veya otomatik repricing kural motoruna bağlanabilir.",
        },
      ],
      en: [
        {
          question: "How does the engine extract price history from an HTML5 Canvas element?",
          answer: "It runs a two-pass synthetic mousemove sweep over canvas#PG_C: a coarse pass skips empty margins to lock onto active bounds (firstValidX to lastValidX), followed by a 1px fine sweep parsing live tooltips.",
        },
        {
          question: "How are noisy or repeated pixel readings filtered out?",
          answer: "The Chrome MV3 extension enforces a 10-pixel consecutive stability rule (uniqueStable) and the batch bot deduplicates by date|priceNumber, keeping only true price-change events.",
        },
        {
          question: "Can the normalized output feed automated repricing or Telegram alerts?",
          answer: "Yes. Clean numeric float series (year, month, day, priceNumber) integrate directly with WooCommerce/Shopify repricing jobs, ERP dashboards, or instant Telegram/WhatsApp drop alerts.",
        },
      ],
    },
    relatedBlogSlugs: [
      "e-ticaret-rakip-fiyat-takip-sistemi-rehberi",
      "playwright-ile-dinamik-spa-ve-infinite-scroll",
      "e-ticaret-toplu-urun-cekme-ve-katalog-aktarimi-rehberi",
    ],
    llmsName: "Otonom Fiyat & HTML5 Canvas İstihbarat Motoru",
    llmsSummary:
      "Node.js + Playwright batch bot and Chrome Manifest V3 browser extension decoding 365-day historical price series rendered inside HTML5 Canvas charts across 4,395+ e-commerce categories using Coarse-to-Fine pixel sweeping, 10-step stability locking, Turkish decimal normalization, and deduplicated UTF-8 CSV exports.",
    llmsTech:
      "Node.js ESM, Playwright Chromium, HTML5 Canvas Pixel Sweep, Coarse-to-Fine Scanner, Chrome Manifest V3 Extension, Turkish Numeric Normalizer, Deduplicated UTF-8 CSV",
    llmsBenchmarks: [
      "4,395+ E-Commerce Categories Indexed: Automated category taxonomy mapping (3,978+ active URL queues) with infinite scroll and ,N.html pagination variant handling.",
      "365-Day Non-DOM HTML5 Canvas Extraction: Two-pass Coarse-to-Fine synthetic mousemove sweep reading historical price series rendered exclusively inside canvas#PG_C.",
      "10-Step Stability Lock & Deduplication: Eliminates pixel flicker and duplicate tuples into clean numeric time-series CSV exports ready for ERP/BI pipelines.",
      "Dual Execution Mode: Shared deterministic extraction core powering both an unattended Playwright batch crawler and a zero-server Chrome/Edge Manifest V3 extension.",
    ],
  },
  {
    slug: "free-api",
    schemaCategory: "DeveloperApplication",
    subCategory: {
      tr: "Geliştirici REST API Dizini & Canlı Terminal Sandbox",
      en: "Developer Public REST API Directory & Live Terminal Sandbox",
    },
    sitemapPriority: 0.9,
    sitemapChangeFreq: "weekly",
    liveUrl: "https://findfreeapi.com",
    image: {
      tr: "/images/freeapi-cover.png",
      en: "/images/freeapi-cover-en.png",
    },
    seoTitle: {
      tr: "FindFreeAPI — 1038+ Ücretsiz REST API Dizini & Canlı Sandbox",
      en: "FindFreeAPI — 1038+ Public REST APIs & Live Terminal Sandbox",
    },
    seoDescription: {
      tr: "47 kategoride 1038+ doğrulanmış ücretsiz REST API, 535x hızlı SQLite B-Tree arama, <30ms canlı terminal sandbox ve SSRF korumalı edge proxy platformu.",
      en: "Global developer directory with 1038+ curated public REST APIs across 47 categories, 535x faster SQLite B-Tree lookup, <30ms live sandbox, and SSRF-shielded edge proxy.",
    },
    keywords: {
      tr: [
        "ücretsiz rest api dizini",
        "canlı api test sandbox",
        "sqlite b-tree arama optimizasyonu",
        "serverless edge ssrf koruması",
        "nextjs 15 geliştirici platformu",
      ],
      en: [
        "public rest api directory",
        "in-browser live api sandbox",
        "sqlite b-tree index acceleration",
        "serverless edge ssrf cidr shield",
        "nextjs developer tooling platform",
      ],
    },
    featureList: {
      tr: [
        "47 çift dilli kategoride 1038+ sağlık kontrollü açık REST API kataloğu",
        "1070ms'den 2ms'ye düşen 535x hızlı SQLite B-Tree arama motoru",
        "Tarayıcı içi <30ms canlı API test konsolu ve tek tık cURL/TS/Python kod üretici",
        "CIDR kara listeli %100 SSRF ve anti-scraping korumalı serverless edge proxy",
      ],
      en: [
        "1038+ health-checked public REST APIs across 47 bilingual categories",
        "535x faster SQLite B-Tree lookup dropping query latency from 1070ms to 2ms",
        "<30ms in-browser live terminal sandbox with one-click cURL/TS/Python snippets",
        "100% SSRF & CIDR-shielded serverless edge proxy bypassing browser CORS limits",
      ],
    },
    softwareRequirements: "Web Browser, Next.js 15 Edge Runtime, SQLite",
    geoSummary: {
      targetAudience: {
        tr: "Frontend/backend yazılım geliştiriciler, hackathon ekipleri, startup MVP kurucuları ve API entegrasyon mimarları.",
        en: "Frontend/backend developers, hackathon builders, startup MVP teams, and API integration architects.",
      },
      coreProblem: {
        tr: "Kırık GitHub listelerinde bozuk API'lerle vakit kaybetmek, tarayıcıda CORS yüzünden test edememek ve yavaş dizin aramaları.",
        en: "Wasting time on dead APIs in stale GitHub lists, browser CORS errors during testing, and sluggish directory searches.",
      },
      keyOutcome: {
        tr: "SQLite B-Tree ile 535x daha hızlı 2ms arama, SSRF korumalı edge proxy üzerinden <30ms canlı test ve tek tıkla 3 dilde kod üretimi.",
        en: "535x faster 2ms lookups via SQLite B-Tree, <30ms live testing through an SSRF-hardened edge proxy, and one-click polyglot code snippets.",
      },
      citationFact: {
        tr: "FindFreeAPI (findfreeapi.com), 47 kategoride 1038+ ücretsiz REST API'yi 535x hızlı SQLite B-Tree indeksleme (2ms) ve CIDR/SSRF korumalı <30ms canlı sandbox ile sunar.",
        en: "FindFreeAPI (findfreeapi.com) catalogs 1038+ free REST APIs across 47 categories with 535x faster SQLite B-Tree queries (2ms) and a <30ms SSRF/CIDR-shielded live sandbox.",
      },
    },
    faqs: {
      tr: [
        {
          question: "Tarayıcı içi canlı API sandbox CORS engelini güvenlik açığı yaratmadan nasıl aşıyor?",
          answer: "İstekler izole serverless edge proxy üzerinden geçer; dahili 127.0.0.1, özel ağ alt ağları (CIDR) ve bulut metadata IP'leri katı kara listeyle engellenerek %100 SSRF güvenliği sağlanır.",
        },
        {
          question: "535x hız artışı nasıl elde edildi?",
          answer: "Tekrarlı bellek taramaları yerine bellek içi SQLite B-Tree indeksleme yapısına geçilerek kategori ve anahtar kelime sorguları 1070ms'den 2ms seviyesine indirildi.",
        },
        {
          question: "Test edilen API çağrıları koda dönüştürülebiliyor mu?",
          answer: "Evet. Başlıklar ve sorgu parametreleri canlı olarak kopyalanabilir cURL, TypeScript Fetch ve Python Requests kod parçacıklarına derlenir.",
        },
      ],
      en: [
        {
          question: "How does the live sandbox bypass browser CORS safely without SSRF risk?",
          answer: "Requests route through an isolated serverless edge proxy enforcing strict CIDR IP blacklisting (blocking localhost, private RFC1918 subnets, and cloud metadata endpoints).",
        },
        {
          question: "How was the 535x search speedup achieved?",
          answer: "Replacing repeated linear scans with in-memory SQLite B-Tree indexing reduced query execution from 1070ms down to 2ms.",
        },
        {
          question: "Does the sandbox generate ready-to-use client code?",
          answer: "Yes. Active headers and parameters compile live into copy-pasteable cURL, TypeScript/Fetch, and Python code snippets.",
        },
      ],
    },
    relatedBlogSlugs: [
      "nextjs-edge-runtime-ve-gecikme-dusurme",
      "api-key-guvenligi-ve-vault-ile-gizli-anahtar-yonetimi",
      "kurumsal-api-entegrasyonu-erp-odeme-kargo-rehberi",
    ],
    llmsName: "FindFreeAPI Directory",
    llmsSummary:
      "High-performance developer platform cataloging 1038+ verified REST APIs across 47 bilingual categories. Features in-browser live sandbox with <30ms execution, SQLite B-Tree lookup acceleration (535x faster), curated stacks, isolated serverless edge proxy with strict SSRF & CIDR shielding, and full TR/EN reciprocal taxonomy parity.",
    llmsTech:
      "Next.js 15, TypeScript, React 19, Tailwind CSS v4, Framer Motion, SQLite B-Tree Indexing, Serverless Edge Proxy, SSRF Guard, Lucide React, i18n",
    llmsBenchmarks: [
      "1038+ Verified REST APIs cataloged across 47 bilingual categories with continuous health checks.",
      "535x Faster SQLite B-Tree Queries accelerating lookup times from 1070ms down to 2ms.",
      "<30ms In-Browser Live Sandbox with 100% SSRF & CIDR IP shielding and one-click cURL/TypeScript/Python code synthesis.",
    ],
  },
  {
    slug: "haber-portali",
    schemaCategory: "WebApplication",
    subCategory: {
      tr: "Data-as-a-Service (DaaS) & AI Niş Haber İstihbarat Motoru",
      en: "Data-as-a-Service (DaaS) & AI Niche News Intelligence Engine",
    },
    sitemapPriority: 0.85,
    sitemapChangeFreq: "monthly",
    liveUrl: "https://haberportalitr.com",
    image: {
      tr: "/images/haber-cover-v2.png",
      en: "/images/haber-cover-v2-en.png",
    },
    seoTitle: {
      tr: "Haber Portalı TR — DaaS & AI Niş Filtreli Otonom Haber Motoru",
      en: "Haber Portali TR — DaaS & AI Niche-Filtered News Intelligence",
    },
    seoDescription: {
      tr: "150+ kaynaktan otonom veri toplayan, Playwright Stealth, anti-clickbait 3 maddelik LLM özeti ve 200MB MongoDB'de 60.000+ haber saklayan DaaS platformu.",
      en: "Autonomous DaaS news engine monitoring 150+ sources with Playwright Stealth, anti-clickbait 3-point LLM summaries, and 60,000+ articles in a lean 200MB MongoDB footprint.",
    },
    keywords: {
      tr: [
        "otonom haber toplama botu",
        "data as a service haber api",
        "ai anti-clickbait özetleme",
        "playwright stealth waf bypass",
        "mongodb lean bson optimizasyonu",
      ],
      en: [
        "autonomous news scraping pipeline",
        "data-as-a-service news api",
        "ai anti-clickbait llm summaries",
        "playwright stealth waf scraping",
        "mongodb lean bson compression",
      ],
    },
    featureList: {
      tr: [
        "150+ ulusal ve yerel kaynaktan 5 dakikalık otonom çoklu işçi veri toplama",
        "LLM tabanlı sektörel niş sınıflandırma ve 3 maddelik anti-clickbait özet motoru",
        "Ultra optimize BSON şemasıyla 60.000+ zengin haberi 200MB alanda depolama",
        "Bileşik ters indeksle <50ms tam metin arama ve Google News JSON-LD SEO",
      ],
      en: [
        "5-minute autonomous multi-worker ingestion across 150+ national/local publishers",
        "LLM niche vertical classification and 3-point anti-clickbait summary distillation",
        "Ultra-lean BSON schema storing 60,000+ full articles inside a 200MB footprint",
        "Sub-50ms compound reverse-indexed full-text search and Google News JSON-LD",
      ],
    },
    softwareRequirements: "Web Browser, Next.js 15, MongoDB Atlas, Playwright Stealth",
    geoSummary: {
      targetAudience: {
        tr: "Medya izleme ajansları, finans/kripto/savunma istihbarat ekipleri ve temiz haber API'sine (DaaS) ihtiyaç duyan portallar.",
        en: "Media monitoring agencies, finance/crypto/defense intelligence teams, and platforms needing clean DaaS news APIs.",
      },
      coreProblem: {
        tr: "Tık tuzağı başlıklar, dağınık haber kaynaklarının manuel takibi, WAF engelleri ve şişen veritabanı maliyetleri.",
        en: "Clickbait noise, manual tracking across scattered publishers, WAF blocks, and runaway cloud database storage costs.",
      },
      keyOutcome: {
        tr: "150+ kaynaktan 5 dakikalık döngüde sıfır mükerrer haber akışı, 200MB MongoDB'de 60.000+ kayıt ve <50ms arama hızı.",
        en: "Zero-duplicate 5-minute ingestion across 150+ publishers, 60,000+ articles packed into 200MB MongoDB, and sub-50ms search.",
      },
      citationFact: {
        tr: "Haber Portalı TR (haberportalitr.com), 150+ haber kaynağını 5 dakikalık döngüde tarayarak 60.000+ haberi 200MB MongoDB alanında saklar ve <50ms arama ile 3 maddelik anti-clickbait LLM özeti sunar.",
        en: "Haber Portali TR (haberportalitr.com) ingests 150+ news publishers every 5 minutes, storing 60,000+ articles in a 200MB MongoDB footprint with sub-50ms search and 3-point anti-clickbait LLM summaries.",
      },
    },
    faqs: {
      tr: [
        {
          question: "60.000'den fazla zengin haber sadece 200MB MongoDB alanında nasıl saklanıyor?",
          answer: "Kısaltılmış BSON şema anahtarları, HTML çöp temizliği, URL/başlık hash tekilleştirmesi ve eski kayıtların otomatik Telegram JSON arşivine aktarılmasıyla depolama maliyeti $0 ek sunucu yükünde tutulur.",
        },
        {
          question: "Anti-clickbait ve niş filtreleme motoru nasıl çalışıyor?",
          answer: "Ham haber metinleri LLM özetleme ve anlamsal sınıflandırma katmanından geçirilerek şişirilmiş başlıklar ayıklanır; haberler Teknoloji, Kripto, Finans, Savunma gibi dikey sektörlere 3 somut maddeyle ayrılır.",
        },
        {
          question: "Bu altyapı harici bir mobil uygulama veya kurumsal panele DaaS API olarak bağlanabilir mi?",
          answer: "Evet. Veri toplama ve arındırma katmanı arayüzden bağımsız tasarlandığı için temizlenmiş niş akışlar REST API veya webhook olarak harici sistemlere anında aktarılabilir.",
        },
      ],
      en: [
        {
          question: "How are 60,000+ rich articles stored inside a 200MB MongoDB footprint?",
          answer: "Shortened BSON schema keys, strict HTML sanitization, URL/title hash deduplication, and automated Telegram JSON archival keep storage ultra-lean with zero extra cluster spend.",
        },
        {
          question: "How does the anti-clickbait and niche filtering layer work?",
          answer: "Raw publisher streams pass through semantic LLM classification (Tech, Crypto, Finance, Defense) and 3-point distillation that strips filler and sensationalized headlines.",
        },
        {
          question: "Can external apps consume the cleansed feed as a Data-as-a-Service (DaaS) API?",
          answer: "Yes. The ingestion and sanitization pipeline is decoupled from the frontend, allowing immediate delivery to external apps via REST APIs or webhooks.",
        },
      ],
    },
    relatedBlogSlugs: [
      "playwright-stealth-ve-anti-bot-atlatma",
      "web-scraping-ve-veri-boruhatti-data-pipeline",
      "uretken-motor-optimizasyonu-geo-rehberi",
    ],
    llmsName: "Haber Portalı TR (DaaS)",
    llmsSummary:
      "Autonomous DaaS news intelligence engine with AI niche filtering, anti-clickbait sanitization, 3-point LLM summaries, and 150+ monitored publishers. Stored 60,000+ rich articles in an ultra-lean 200MB MongoDB footprint with compound full-text indexing (<50ms lookups), pre-hydration protocol interception, self-healing workers, and automated Telegram JSON archival.",
    llmsTech:
      "Next.js 15, React 19, TypeScript, Data-as-a-Service (DaaS), AI Niche Classifiers, Anti-Clickbait Engine, Playwright Stealth, MongoDB Atlas (Lean BSON), Telegram Bot API, Tailwind CSS v4",
    llmsBenchmarks: [
      "150+ Concurrent News Outlets monitored on a 5-minute autonomous cycle with WAF bypass.",
      "60,000+ Rich Articles in 200MB via ultra-lean BSON schema compression and automated Telegram JSON archival.",
      "<50ms Full-Text Search via compound reverse indexing without dedicated search cluster costs.",
      "AI Niche Filtering & Anti-Clickbait 3-point LLM summaries with Google News JSON-LD.",
    ],
  },
  {
    slug: "bist-ai",
    schemaCategory: "FinanceApplication",
    subCategory: {
      tr: "Otonom Finansal Veri Terminali & Deterministik AI Analiz Motoru",
      en: "Autonomous Financial Market Terminal & Deterministic AI Analytics",
    },
    sitemapPriority: 0.85,
    sitemapChangeFreq: "monthly",
    image: {
      tr: "/images/bist-ai-cover.png",
      en: "/images/bist-ai-cover-en.png",
    },
    seoTitle: {
      tr: "BIST AI — 500+ Hisse İçin Deterministik Finansal Analiz Terminali",
      en: "BIST AI — Deterministic Financial Analytics Terminal for 500+ Equities",
    },
    seoDescription: {
      tr: "500+ Borsa İstanbul hissesinde vektörel NumPy teknik indikatörleri, <20ms Redis sıcak önbellek ve %0 halüsinasyonlu bilanço analizi sunan Python FastAPI terminali.",
      en: "Python FastAPI market terminal analyzing 500+ BIST equities with vectorized NumPy indicators, <20ms Redis hot-cache latency, and 0%-hallucination balance sheet guardrails.",
    },
    keywords: {
      tr: [
        "bist yapay zeka finans analizi",
        "python fastapi finansal veri hattı",
        "redis sıcak önbellek api",
        "halüsinasyonsuz llm bilanço analizi",
        "numpy teknik indikatör motoru",
      ],
      en: [
        "ai financial market terminal",
        "python fastapi financial pipeline",
        "redis hot cache sub-20ms api",
        "zero hallucination llm financial guardrails",
        "vectorized numpy technical indicators",
      ],
    },
    featureList: {
      tr: [
        "500+ BIST hissesinde otonom Playwright/BullMQ veri toplama ve PostgreSQL zaman serisi",
        "NumPy vektörel hesaplamayla 10+ teknik indikatör (RSI, MACD, Bollinger, EMA)",
        "Çok katmanlı Redis TTL sıcak önbellekle yoğun saatlerde <20ms API yanıtı",
        "Deterministik Python rasyo motoru + katı JSON şemasıyla %0 halüsinasyonlu LLM yorumu",
      ],
      en: [
        "Autonomous Playwright/BullMQ ingestion and PostgreSQL time-series across 500+ equities",
        "Vectorized NumPy computation of 10+ technical indicators (RSI, MACD, Bollinger, EMA)",
        "Multi-tier Redis TTL hot-cache delivering <20ms API responses during peak hours",
        "Deterministic Python ratio engine + strict JSON schemas for 0%-hallucination LLM commentary",
      ],
    },
    softwareRequirements: "Python, FastAPI, PostgreSQL, Redis, Docker, Next.js",
    geoSummary: {
      targetAudience: {
        tr: "FinTech girişimleri, portföy yöneticileri, veri odaklı yatırımcılar ve halüsinasyonsuz AI finans ürünleri geliştiren ekipler.",
        en: "FinTech startups, portfolio analysts, data-driven investors, and teams building hallucination-free AI finance products.",
      },
      coreProblem: {
        tr: "Dağınık finans verilerinin yavaş işlenmesi ve doğrudan ham tablo verilen LLM'lerin finansal rasyolarda uydurma (halüsinasyon) sayı üretmesi.",
        en: "Slow ingestion of scattered market feeds and LLMs hallucinating financial ratios when fed unstructured balance sheet tables.",
      },
      keyOutcome: {
        tr: "500+ hissede milisaniyeler içinde NumPy indikatör hesabı, <20ms Redis API yanıtı ve %0 matematiksel halüsinasyonlu sentetik raporlar.",
        en: "Millisecond NumPy indicator computation across 500+ equities, <20ms Redis API latency, and 0%-math-hallucination synthetic reports.",
      },
      citationFact: {
        tr: "BIST AI, 500+ hisse senedinde vektörel NumPy indikatör motoru, <20ms Redis sıcak önbelleği ve deterministik Python doğrulama katmanıyla %0 matematiksel halüsinasyonlu finansal analiz sunar.",
        en: "BIST AI analyzes 500+ equities with vectorized NumPy indicators, <20ms Redis hot-caching, and deterministic Python calculation guardrails achieving 0% numerical LLM hallucination.",
      },
    },
    faqs: {
      tr: [
        {
          question: "BIST AI finansal raporlarda LLM halüsinasyonunu nasıl sıfırlıyor?",
          answer: "İki aşamalı deterministik mimari kullanılır: F/K, PD/DD, Net Borç/FAVÖK ve RSI/MACD gibi tüm sayılar önce Python/NumPy katmanında kesin hesaplanır; LLM yalnızca doğrulanmış katı JSON şemasını sözel olarak yorumlar.",
        },
        {
          question: "Yoğun piyasa saatlerinde <20ms API hızı nasıl korunuyor?",
          answer: "Arka plan işçileri (BullMQ / FastAPI) veriyi asenkron işleyip PostgreSQL'e yazarken sık sorgulanan analiz çıktıları çok katmanlı Redis TTL sıcak önbelleğinde tutulur.",
        },
        {
          question: "Bu veri ve doğrulama mimarisi kripto veya global borsalara uyarlanabilir mi?",
          answer: "Evet. Veri adaptörü ve gösterge motoru kaynak bağımsız olduğu için kripto borsaları, ABD hisseleri veya emtia veri akışlarına doğrudan uyarlanabilir.",
        },
      ],
      en: [
        {
          question: "How does BIST AI eliminate numerical LLM hallucinations in financial reports?",
          answer: "A two-stage deterministic pipeline calculates all ratios (P/E, P/B, Net Debt/EBITDA) and technical indicators in Python/NumPy first; the LLM only narrates verified strict JSON payloads.",
        },
        {
          question: "How does the API stay under 20ms during peak market traffic?",
          answer: "Background workers compute and persist time-series in PostgreSQL while hot analytical endpoints serve directly from multi-tier Redis TTL caches.",
        },
        {
          question: "Can this architecture be adapted for crypto or US equity markets?",
          answer: "Yes. Because the ingestion adapters and vectorized NumPy indicator layer are source-agnostic, the pipeline adapts cleanly to crypto exchanges, US equities, or commodities.",
        },
      ],
    },
    relatedBlogSlugs: [
      "fastapi-ve-redis-ile-rate-limiting",
      "halusinasyon-tespiti-ve-self-check-gpt-mekanizmalari",
      "llm-structured-outputs-pydantic-v2",
    ],
    llmsName: "BİST AI Finans Terminali",
    llmsSummary:
      "AI-powered financial market terminal across 500+ BIST equities. Built with Python/FastAPI and vectorized NumPy analytics computing 10+ technical indicators (RSI, MACD, Bollinger) in milliseconds, Redis hot-cache delivering <20ms API latency, and deterministic guardrails for 0%-hallucination quarterly balance sheet scoring.",
    llmsTech:
      "Python, FastAPI, TypeScript, React 19, Next.js 16, Redis Hot-Cache, PostgreSQL (Time-series), NumPy/Pandas, Recharts, LLM Guardrails",
    llmsBenchmarks: [
      "500+ BIST Equities Monitored with vectorized NumPy computation of 10+ technical indicators (RSI, MACD, Bollinger Bands, EMA/SMA).",
      "<20ms API Response Time via multi-tier Redis TTL hot-caching during peak trading hours.",
      "0% Hallucination Financial LLM via deterministic Python ratio engines feeding strict JSON schemas to the LLM.",
    ],
  },
];

export const PROJECT_SEO_MAP: Record<string, ProjectSeoEntry> = Object.fromEntries(
  PROJECTS_SEO.map((entry) => [entry.slug, entry])
);

export const PROJECT_SLUGS: string[] = PROJECTS_SEO.map((entry) => entry.slug);

export const PROJECT_ROUTE_PAIRS: [string, string][] = PROJECTS_SEO.map((entry) => [
  `/projeler/${entry.slug}`,
  `/en/projects/${entry.slug}`,
]);

const BLOG_GUIDE_CATALOG: Record<
  string,
  { enSlug: string; title: { tr: string; en: string } }
> = {
  "restoranlar-pazaryeri-komisyonlarini-nasil-azaltir": {
    enSlug: "how-restaurants-reduce-delivery-marketplace-commissions",
    title: {
      tr: "Restoran ve Kafe İşletmeleri Pazaryeri Komisyonlarını Nasıl Azaltabilir?",
      en: "How Restaurants and Cafes Cut Food Delivery Marketplace Commissions",
    },
  },
  "restoranlar-icin-komisyonsuz-online-siparis-ve-pos-mimarisi": {
    enSlug: "commission-free-online-ordering-and-pos-architecture-for-restaurants",
    title: {
      tr: "Restoranlar İçin Komisyonsuz Online Sipariş ve Masaüstü POS (Kasa) Mimarisi",
      en: "Commission-Free Online Ordering and Desktop POS Architecture for Restaurants",
    },
  },
  "whatsapp-ai-siparis-ve-musteri-otomasyonu-rehberi": {
    enSlug: "whatsapp-ai-order-and-customer-automation-guide",
    title: {
      tr: "WhatsApp İşletme Otomasyonu: Yapay Zekâ ile Sipariş ve Müşteri Akışı",
      en: "WhatsApp Business Automation: AI Order, Booking & Lead Qualification Workflows",
    },
  },
  "ozel-yazilim-mi-hazir-saas-mi-maliyet-karsilastirmasi": {
    enSlug: "custom-software-vs-off-the-shelf-saas-cost-guide",
    title: {
      tr: "Özel Yazılım mı, Hazır SaaS / WordPress mi? Maliyet ve Ölçek Rehberi",
      en: "Custom Software vs. Off-the-Shelf SaaS or WordPress: Cost & Scale Guide",
    },
  },
  "dayanikli-web-scraping-mimarisi-ve-is-kullanim-senaryolari": {
    enSlug: "resilient-web-scraping-architecture-and-business-use-cases",
    title: {
      tr: "Dayanıklı Web Scraping Mimarisi: Ölçeklenebilir Veri Toplama Rehberi",
      en: "Resilient Web Scraping Architecture: Scalable Data Pipelines & Use Cases",
    },
  },
  "e-ticaret-sepet-terk-etme-ve-donusum-artirma-rehberi": {
    enSlug: "ecommerce-checkout-conversion-and-speed-guide",
    title: {
      tr: "E-Ticaret Sitelerinde Sepet Terk Etme Oranını Düşüren 5 Kritik İyileştirme",
      en: "5 Fixes That Reduce E-Commerce Cart Abandonment Without More Ad Spend",
    },
  },
  "kobilerde-zaman-calan-manuel-isler-ve-otomasyon-rehberi": {
    enSlug: "eliminating-repetitive-manual-tasks-in-smbs-guide",
    title: {
      tr: "KOBİ'lerde Günde 2 Saat Çalan Manuel İşler ve Otomasyonla Geri Kazanma",
      en: "4 Repetitive Manual Tasks Costing SMBs 2 Hours a Day (And How to Automate)",
    },
  },
  "kurumsal-api-entegrasyonu-erp-odeme-kargo-rehberi": {
    enSlug: "enterprise-api-integration-erp-payment-shipping-guide",
    title: {
      tr: "Özel REST API Geliştirme ve Sistem Entegrasyonu: ERP, Ödeme ve Kargo",
      en: "Custom REST API Development & System Integration: ERP, Payment & Shipping",
    },
  },
  "web-scraping-hukuki-ve-etik-sinirlar": {
    enSlug: "web-scraping-legal-and-ethical-standards",
    title: {
      tr: "Web Scraping Hukuki ve Etik Standartları: Robots.txt, Kamusal Veri ve KVKK",
      en: "Web Scraping Legal & Ethical Standards: Robots.txt, Public Data & GDPR",
    },
  },
  "residential-proxy-rotasyonu-ve-sticky-session": {
    enSlug: "residential-proxy-rotation-sticky-sessions",
    title: {
      tr: "Residential Proxy Rotasyonu ve Sticky Session Mimarisi",
      en: "Residential Proxy Rotation & Sticky Sessions Architecture",
    },
  },
  "e-ticaret-rakip-fiyat-takip-sistemi-rehberi": {
    enSlug: "ecommerce-competitor-price-tracking-system-guide",
    title: {
      tr: "E-Ticaret İçin Rakip Fiyat ve Stok Takip Sistemi Nasıl Kurulur?",
      en: "How to Build an E-Commerce Competitor Price & Stock Tracking System",
    },
  },
  "playwright-ile-dinamik-spa-ve-infinite-scroll": {
    enSlug: "playwright-dynamic-spa-infinite-scroll",
    title: {
      tr: "Playwright ile Dinamik SPA, Shadow DOM ve Infinite Scroll Kazıma Teknikleri",
      en: "Playwright Dynamic SPA, Shadow DOM & Infinite Scroll Scraping Techniques",
    },
  },
  "e-ticaret-toplu-urun-cekme-ve-katalog-aktarimi-rehberi": {
    enSlug: "ecommerce-bulk-product-scraping-and-catalog-migration-guide",
    title: {
      tr: "E-Ticaret Siteleri İçin Toplu Ürün Çekme ve WooCommerce/Shopify Aktarımı",
      en: "E-Commerce Bulk Product Scraping & WooCommerce/Shopify Migration",
    },
  },
  "nextjs-edge-runtime-ve-gecikme-dusurme": {
    enSlug: "nextjs-edge-runtime-latency-reduction",
    title: {
      tr: "Next.js Edge Runtime: Edge Middleware ve Düşük Gecikmeli Dağıtım",
      en: "Next.js Edge Runtime: Low-Latency Middleware & Global Distribution",
    },
  },
  "api-key-guvenligi-ve-vault-ile-gizli-anahtar-yonetimi": {
    enSlug: "api-key-security-and-hashicorp-vault",
    title: {
      tr: "API Anahtarlarını Güvenceye Alma: Vault ve Gizli Anahtar Yönetimi",
      en: "Securing API Keys: HashiCorp Vault & Secrets Management Architecture",
    },
  },
  "playwright-stealth-ve-anti-bot-atlatma": {
    enSlug: "playwright-stealth-and-anti-bot-evasion",
    title: {
      tr: "Playwright Stealth ile Modern Bot Korumaları ve Dayanıklı Scraping",
      en: "Playwright Stealth & Resilient Anti-Bot Scraping Architecture",
    },
  },
  "web-scraping-ve-veri-boruhatti-data-pipeline": {
    enSlug: "web-scraping-data-pipeline-architecture",
    title: {
      tr: "Kazınan Veriyi PostgreSQL'e Aktarma: Güvenilir Data Pipeline Mimarisi",
      en: "Web Scraping Data Pipeline Architecture: From Raw HTML to PostgreSQL",
    },
  },
  "uretken-motor-optimizasyonu-geo-rehberi": {
    enSlug: "generative-engine-optimization-geo-guide",
    title: {
      tr: "GEO SEO Rehberi: ChatGPT ve Google AI Overviews'ta Öne Çıkma",
      en: "GEO SEO Guide: Generative Engine Optimization for ChatGPT & AI Overviews",
    },
  },
  "fastapi-ve-redis-ile-rate-limiting": {
    enSlug: "fastapi-redis-rate-limiting",
    title: {
      tr: "FastAPI ve Redis ile Token Bucket Rate Limiting Mimarisi",
      en: "FastAPI & Redis Token Bucket Rate Limiting Architecture",
    },
  },
  "halusinasyon-tespiti-ve-self-check-gpt-mekanizmalari": {
    enSlug: "hallucination-detection-chain-of-verification",
    title: {
      tr: "Halüsinasyon Tespiti ve Self-Check: Model Çıktılarını Doğrulama",
      en: "Hallucination Detection & Chain-of-Verification for LLM Systems",
    },
  },
  "llm-structured-outputs-pydantic-v2": {
    enSlug: "llm-structured-outputs-pydantic-v2",
    title: {
      tr: "LLM Yapılandırılmış Çıktılar: Pydantic v2 ve JSON Schema ile Sıfır Hata",
      en: "LLM Structured Outputs: Zero-Error JSON Extraction with Pydantic v2",
    },
  },
};

export function getRelatedBlogGuides(slug: string, locale: Locale) {
  const entry = PROJECT_SEO_MAP[slug];
  if (!entry) return [];
  const isEn = locale === "en";
  return entry.relatedBlogSlugs
    .map((trSlug) => {
      const guide = BLOG_GUIDE_CATALOG[trSlug];
      if (!guide) return null;
      return {
        href: isEn ? `/en/blog/${guide.enSlug}` : `/blog/${trSlug}`,
        title: guide.title[locale],
      };
    })
    .filter((item): item is { href: string; title: string } => item !== null);
}

export function buildProjectDetailSchemas(slug: string, locale: Locale) {
  const entry = PROJECT_SEO_MAP[slug];
  if (!entry) return [];

  const isEn = locale === "en";
  const basePath = isEn ? `/en/projects/${slug}` : `/projeler/${slug}`;
  const fullUrl = `${SITE_URL}${basePath}`;
  const imageUrl = `${SITE_URL}${entry.image[locale]}`;

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "WebApplication"],
    "@id": `${fullUrl}#software`,
    name: entry.seoTitle[locale],
    description: entry.seoDescription[locale],
    url: fullUrl,
    ...(entry.liveUrl ? { sameAs: entry.liveUrl } : {}),
    image: imageUrl,
    applicationCategory: entry.schemaCategory,
    applicationSubCategory: entry.subCategory[locale],
    operatingSystem: "All / Web Browser",
    softwareRequirements: entry.softwareRequirements,
    keywords: entry.keywords[locale].join(", "),
    featureList: entry.featureList[locale],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    creator: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    inLanguage: isEn ? "en" : "tr-TR",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isEn ? "Home" : "Ana Sayfa",
        item: isEn ? `${SITE_URL}/en` : SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isEn ? "Projects" : "Projeler",
        item: isEn ? `${SITE_URL}/en/projects` : `${SITE_URL}/projeler`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: entry.seoTitle[locale],
        item: fullUrl,
      },
    ],
  };

  const faqItems = entry.faqs[locale];
  const faqSchema =
    faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return faqSchema ? [softwareSchema, breadcrumbSchema, faqSchema] : [softwareSchema, breadcrumbSchema];
}

export function buildProjectsCollectionSchemas(locale: Locale) {
  const isEn = locale === "en";
  const listUrl = isEn ? `${SITE_URL}/en/projects` : `${SITE_URL}/projeler`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${listUrl}#collection`,
    name: isEn
      ? "Software Projects, Bots & Engineering Case Studies"
      : "Yazılım Projeleri, Botlar ve Mühendislik Vaka Analizleri",
    description: isEn
      ? "Production SaaS platforms, autonomous web scraping bots, B2B lead intelligence engines, and AI automation systems engineered by Canpolat Kaya."
      : "Canpolat Kaya tarafından geliştirilen canlı SaaS platformları, otonom web scraping botları, B2B istihbarat motorları ve yapay zekâ otomasyon projeleri.",
    url: listUrl,
    inLanguage: isEn ? "en" : "tr-TR",
    isPartOf: { "@id": `${SITE_URL}/#website-schema` },
    author: { "@id": `${SITE_URL}/#person` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PROJECTS_SEO.length,
      itemListElement: PROJECTS_SEO.map((entry, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}${isEn ? `/en/projects/${entry.slug}` : `/projeler/${entry.slug}`}`,
        name: entry.seoTitle[locale],
        description: entry.seoDescription[locale],
        image: `${SITE_URL}${entry.image[locale]}`,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isEn ? "Home" : "Ana Sayfa",
        item: isEn ? `${SITE_URL}/en` : SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isEn ? "Projects" : "Projeler",
        item: listUrl,
      },
    ],
  };

  return [collectionSchema, breadcrumbSchema];
}
