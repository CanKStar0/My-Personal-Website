"use client";

import { motion } from "framer-motion";
import { Database, Zap, Search, ShieldCheck, Server, RefreshCw, Cpu, Layers, ArrowRight, Gauge, TrendingUp, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/translations";

export interface EngineeringMetric {
  value: string;
  label: { tr: string; en: string };
  subtext: { tr: string; en: string };
  icon: typeof Zap;
  color: "red" | "emerald" | "blue" | "amber" | "purple";
}

export interface ArchitectureStep {
  step: string;
  title: { tr: string; en: string };
  desc: { tr: string; en: string };
  badge: { tr: string; en: string };
}

export interface DeepWarStory {
  title: { tr: string; en: string };
  subtitle: { tr: string; en: string };
  problem: { tr: string; en: string };
  solution: { tr: string; en: string };
  impact: { tr: string; en: string };
}

export interface BenchmarkRow {
  metric: { tr: string; en: string };
  legacy: { tr: string; en: string };
  optimized: { tr: string; en: string };
  gain: { tr: string; en: string };
  isHighlight?: boolean;
}

export interface EngineeringBenchmarkData {
  badge: { tr: string; en: string };
  title: { tr: string; en: string };
  subtitle: { tr: string; en: string };
  context: { tr: string; en: string };
  terminalCommands: string[];
  terminalOutputHeader: string;
  datasetInfo: { tr: string; en: string };
  rows: BenchmarkRow[];
  takeawaysTitle: { tr: string; en: string };
  takeaways: {
    badge: { tr: string; en: string };
    title: { tr: string; en: string };
    desc: { tr: string; en: string };
  }[];
}

export interface EngineeringCaseStudyData {
  metrics: EngineeringMetric[];
  benchmark?: EngineeringBenchmarkData;
  architectureSteps: ArchitectureStep[];
  warStories: DeepWarStory[];
}

export const MY_RESTAURANT_BOSS_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "Multi-Tenant",
      label: { tr: "Hostname & Özel Domain", en: "Hostname & Custom Domains" },
      subtext: { tr: "myrestaurantboss.com + pizzora.com.tr", en: "myrestaurantboss.com + pizzora.com.tr" },
      icon: Layers,
      color: "red",
    },
    {
      value: "Tauri v2",
      label: { tr: "Masaüstü Kasa (POS)", en: "Desktop POS Client" },
      subtext: { tr: "Rust + React 19 + F1-F6 Kısayollar", en: "Rust + React 19 + F1-F6 Hotkeys" },
      icon: Zap,
      color: "emerald",
    },
    {
      value: "PayTR + WA",
      label: { tr: "Ödeme, İade & WhatsApp", en: "Checkout, Refunds & WhatsApp" },
      subtext: { tr: "Şifreli Kimlik & Baileys Daemon", en: "Encrypted Creds & Baileys Daemon" },
      icon: ShieldCheck,
      color: "blue",
    },
    {
      value: "PostgreSQL",
      label: { tr: "Drizzle ORM & Silo Medya", en: "Drizzle ORM & Media Silo" },
      subtext: { tr: "Şube, Rol Matrisi & QR Sadakat", en: "Branches, RBAC & QR Loyalty" },
      icon: Database,
      color: "purple",
    },
  ],
  architectureSteps: [
    {
      step: "01",
      title: { tr: "Hostname & Tenant Çözümleme", en: "Hostname & Tenant Resolution" },
      desc: {
        tr: "Gelen HTTP host başlığı normalize edilerek platform alt domaini veya müşteri özel domaini (pizzora.com.tr) izole tenant bağlamına yönlendirilir.",
        en: "Incoming HTTP host headers are normalized and routed to either platform subdomains or custom client domains (pizzora.com.tr) in an isolated tenant context.",
      },
      badge: { tr: "Tenancy Layer", en: "Tenancy Layer" },
    },
    {
      step: "02",
      title: { tr: "Storefront, Yarıçap & PayTR", en: "Storefront, Radius & PayTR" },
      desc: {
        tr: "Leaflet teslimat yarıçapı doğrulaması, kupon/sadakat puanı hesaplaması ve tenant başına şifrelenmiş PayTR ödeme/iade akışı çalışır.",
        en: "Leaflet delivery-radius validation, coupon/punch-card loyalty math, and per-tenant encrypted PayTR checkout and refund workflows.",
      },
      badge: { tr: "Commerce Core", en: "Commerce Core" },
    },
    {
      step: "03",
      title: { tr: "Fastify 5 Backend & Bildirim", en: "Fastify 5 Backend & Dispatch" },
      desc: {
        tr: "Sipariş olayları PostgreSQL + Drizzle ORM ile işlenir; Baileys WhatsApp daemon'u ve e-posta worker'ları anlık bildirim gönderir.",
        en: "Order events persist via PostgreSQL + Drizzle ORM while a Baileys WhatsApp daemon and email workers dispatch live notifications.",
      },
      badge: { tr: "Event Pipeline", en: "Event Pipeline" },
    },
    {
      step: "04",
      title: { tr: "Tauri v2 Masaüstü POS Kasa", en: "Tauri v2 Desktop POS Register" },
      desc: {
        tr: "Kasiyerler masa, gel-al, paket, mutfak ve rapor ekranlarını sesli sipariş zili, çevrimdışı fiyat yedeği ve otomatik güncellemeyle yönetir.",
        en: "Cashiers manage dine-in, pickup, delivery, kitchen, and report workspaces with audible alerts, offline pricing fallback, and auto-updates.",
      },
      badge: { tr: "Desktop POS", en: "Desktop POS" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "Alt Domain ve Özel Müşteri Domain'lerinde İzole Multi-Tenancy",
        en: "Isolated Multi-Tenancy Across Subdomains and Custom Domains",
      },
      subtitle: {
        tr: "TEKNİK MİMARİ · HOSTNAME CLASSIFICATION & RBAC",
        en: "ARCHITECTURE · HOSTNAME CLASSIFICATION & RBAC",
      },
      problem: {
        tr: "Aynı uygulama çekirdeğinde hem platform yönetim panelini, hem alt domain restoranları hem de pizzora.com.tr gibi tamamen bağımsız müşteri domain'lerini oturum ve veri sızıntısı olmadan çalıştırmak gerekiyordu.",
        en: "A single application core had to serve the platform control plane, tenant subdomains, and fully custom domains like pizzora.com.tr without cross-tenant session or data leakage.",
      },
      solution: {
        tr: "Katı hostname normalizasyonu, ayrılmış slug koruması, Better-Auth oturum izolasyonu, rol matrisi (tenant-role-matrix) ve şifrelenmiş PayTR ödeme kimlik bilgisi saklama katmanı geliştirildi.",
        en: "Implemented strict hostname normalization, reserved-slug guards, Better-Auth session isolation, a verified tenant-role matrix, and encrypted PayTR credential storage.",
      },
      impact: {
        tr: "Tek kod tabanından yeni restoran markaları dakikalar içinde kendi domain'i, menüsü ve ödeme altyapısıyla yayına alınabiliyor.",
        en: "New restaurant brands launch from one codebase in minutes with their own custom domain, menu, and isolated checkout.",
      },
    },
    {
      title: {
        tr: "Web Platformuyla Senkron Tauri v2 Masaüstü Kasa (POS) Yazılımı",
        en: "Synchronized Tauri v2 Desktop POS Client for Floor & Kitchen",
      },
      subtitle: {
        tr: "MASAÜSTÜ MÜHENDİSLİĞİ · TAURI V2 + RUST + OFFLINE FALLBACK",
        en: "DESKTOP ENGINEERING · TAURI V2 + RUST + OFFLINE FALLBACK",
      },
      problem: {
        tr: "Yoğun restoran saatlerinde tarayıcı sekmeleri kaza ile kapanabiliyor, internet dalgalanmalarında fiyat hesaplama aksayabiliyor ve yeni web siparişleri kasiyer tarafından kaçırılabiliyordu.",
        en: "During peak dining hours, browser tabs are easily closed, unstable connections disrupt pricing checks, and incoming web orders can be missed by cashiers.",
      },
      solution: {
        tr: "Tauri v2 (Rust) ve React 19 ile F1-F6 klavye kısayollu, sesli sipariş uyarılı, cihaz aktivasyonlu, otomatik güncelleyicili ve çevrimdışı fiyat motorlu yerel masaüstü kasa uygulaması geliştirildi.",
        en: "Built a native desktop POS with Tauri v2 (Rust) and React 19 featuring F1-F6 hotkeys, audible new-order alerts, device activation, auto-updates, and offline pricing calculation.",
      },
      impact: {
        tr: "Web vitrininden (pizzora.com.tr) düşen siparişler saniyeler içinde kasa ve mutfak ekranına sesli uyarıyla aktarılıyor.",
        en: "Web storefront orders (pizzora.com.tr) surface on the cashier and kitchen screens within seconds with audible alerts.",
      },
    },
  ],
};

export const HABER_PORTALI_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "150+",
      label: { tr: "Eşzamanlı Veri Kaynağı", en: "Simultaneous News Sources" },
      subtext: { tr: "7/24 Kesintisiz Çoklu İşçi Protokolü", en: "Zero-Downtime Multi-Worker Ingestion" },
      icon: Layers,
      color: "red",
    },
    {
      value: "200 MB",
      label: { tr: "60.000+ Zengin Haber", en: "60,000+ Full Articles" },
      subtext: { tr: "Ultra Optimize BSON & Şema Sıkıştırma", en: "Ultra-Lean BSON & Schema Compression" },
      icon: Database,
      color: "emerald",
    },
    {
      value: "<50 ms",
      label: { tr: "Tek Kelime Hızlı Arama", en: "Full-Text Search Latency" },
      subtext: { tr: "Bileşik Ters İndeksleme Mimarisi", en: "Compound Reverse Indexing Engine" },
      icon: Search,
      color: "blue",
    },
    {
      value: "5 Dk",
      label: { tr: "Otonom Akış Döngüsü", en: "Autonomous Sync Cycle" },
      subtext: { tr: "Hedef Siteden Önce Düşen Akış", en: "Pre-Hydration Protocol Interception" },
      icon: RefreshCw,
      color: "amber",
    },
    {
      value: "$0",
      label: { tr: "Ek Altyapı Maliyeti", en: "Bloated Server Spend" },
      subtext: { tr: "Hafif & Yüksek Verimli Hat", en: "High-Efficiency Protocol Pipeline" },
      icon: ShieldCheck,
      color: "purple",
    },
  ],
  architectureSteps: [
    {
      step: "01",
      title: { tr: "150+ Dinamik Hedef Kaynak", en: "150+ Dynamic Target Sources" },
      desc: {
        tr: "Ulusal ve yerel 150'den fazla haber portalının API, RSS ve dinamik DOM yapıları eşzamanlı izlenir.",
        en: "Simultaneously monitoring APIs, RSS streams, and dynamic DOM feeds across 150+ national/local news outlets.",
      },
      badge: { tr: "Veri Girişi", en: "Ingestion" },
    },
    {
      step: "02",
      title: { tr: "Hafif Protokol & Stealth Scraper", en: "Lightweight Protocol & Stealth Scraper" },
      desc: {
        tr: "Gereksiz tarayıcı yükünü sıfırlayan hafif HTTP istemcisi; Cloudflare/WAF korumalı sitelerde izole Playwright Stealth motoru.",
        en: "High-speed HTTP client for raw protocol interception, backed by isolated Playwright Stealth for WAF challenges.",
      },
      badge: { tr: "Bypass & Kazıma", en: "Scraping" },
    },
    {
      step: "03",
      title: { tr: "AI Niş Filtreleme & Anti-Clickbait Süzgeci", en: "AI Niche Filtering & Anti-Clickbait Sanitizer" },
      desc: {
        tr: "Gereksiz tık tuzakları ayıklanır, haberler Teknoloji, Kripto ve Finans gibi niş sektörlere LLM ile otomatik sınıflandırılır.",
        en: "Clickbait clutter is eradicated, classifying streams into domain niches like Tech, Crypto, and Finance via LLM.",
      },
      badge: { tr: "AI Filtreleme", en: "AI Engine" },
    },
    {
      step: "04",
      title: { tr: "Arındırma, Hash & Mükerrer Kontrolü", en: "Sanitization & Deduplication Pipeline" },
      desc: {
        tr: "HTML çöplerinden arındırılan veri, URL ve başlık hash'leri üzerinden milisaniyeler içinde tekilleştirilir.",
        en: "Raw HTML bloat is stripped; unique URL/title hashing guarantees zero duplicate entries across pipelines.",
      },
      badge: { tr: "Normalizasyon", en: "Sanitization" },
    },
    {
      step: "05",
      title: { tr: "200MB Lean MongoDB & Bileşik İndeks", en: "200MB Lean MongoDB & Compound Index" },
      desc: {
        tr: "Kısaltılmış alan adları ve optimize BSON tipleriyle 60.000 dopdolu haber yalnızca 200MB alanda saklanır.",
        en: "Shortened schema keys and lean BSON typing store 60,000 rich articles inside a strict 200MB footprint.",
      },
      badge: { tr: "Ultra Sıkıştırma", en: "Storage Opt" },
    },
    {
      step: "06",
      title: { tr: "Data-as-a-Service (DaaS) & Reaktif Dağıtım", en: "Data-as-a-Service (DaaS) & Reactive Delivery" },
      desc: {
        tr: "Web portalı, harici bültenler ve API istemcileri için <50ms ters indeksli sorgulama ve kesintisiz DaaS veri akışı.",
        en: "Sub-50ms reverse-indexed lookups and continuous DaaS data feeds powering the web UI, newsletters, and API consumers.",
      },
      badge: { tr: "DaaS Sunum", en: "DaaS Feed" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "200 MB Alanda 60.000 Zengin Haberi Saklama Sanatı",
        en: "The 200MB Storage Feat: 60,000 Rich Articles in Ultra-Lean MongoDB",
      },
      subtitle: {
        tr: "Veritabanı Şişkinliğini Sıfırlayan BSON Optimizasyonu",
        en: "Eliminating Database Bloat via Schema & Index Engineering",
      },
      problem: {
        tr: "Geleneksel CMS ve scraping sistemlerinde 10.000 tam sayfa haber depolandığında veritabanı boyutu 2-5 GB'a fırlar, RAM kilitlenir ve sunucu maliyetleri katlanır.",
        en: "Traditional CMS and scraping architectures balloon to 2-5 GB after merely 10,000 articles, saturating RAM and inflating cloud database tiers.",
      },
      solution: {
        tr: "Şema seviyesinde gereksiz DOM meta verileri budandı, alan adları optimize edildi ve yalnızca arama için kritik bileşik (compound) indeksler tutuldu. 14 günden eski veriler ise otomatik olarak Telegram Bot API üzerinden sıkıştırılmış .json olarak arşivlenip ana depolama hafifletildi.",
        en: "Stripped redundant DOM metadata, engineered short schema keys, and tuned compound index sizes. Articles older than 14 days are automatically exported to Telegram Bot API as compressed JSON document archives, keeping primary storage ultra-lean.",
      },
      impact: {
        tr: "200 MB gibi kısıtlı bir kotada 60.000 dopdolu haber sıfır bellek darboğazı ve $0 ek altyapı faturasıyla 7/24 çalışır hale getirildi.",
        en: "Accomplished 60,000 full-page records in a strict 200MB tier with zero memory bottlenecks and $0 bloated database upgrades.",
      },
    },
    {
      title: {
        tr: "150+ Kaynaktan Eşzamanlı ve Sıfır Kopmalı Veri Akışı",
        en: "150+ Concurrent News Sources with Zero Downtime",
      },
      subtitle: {
        tr: "Farklı DOM Mimarilerini Yöneten İzole İşçi Kuyrukları",
        en: "Isolated Worker Architecture Across Diverse Target Structures",
      },
      problem: {
        tr: "150 farklı sitenin her birinde farklı HTML etiketleri, anti-bot filtreleri ve anlık çökme riskleri vardır. Tek bir sitenin yapısı değiştiğinde tüm kazıma hattının çökmesi sık görülen bir problemdir.",
        en: "150 independent outlets present completely different DOM structures, WAF anti-bot barriers, and transient timeouts. A breaking change on one site often crashes standard monolithic crawlers.",
      },
      solution: {
        tr: "Her kaynak için izole çalışan hata toleranslı (fault-tolerant) asenkron işçiler kurgulandı. Ağır siteler için hafif HTTP protokol dinleyicileri, Cloudflare korumalı zorlu hedefler için ise dinamik Playwright Stealth devreye sokuldu.",
        en: "Built isolated, fault-tolerant async worker pipelines with exponential backoff. Lightweight HTTP listeners handle raw streams, dynamically promoting to Playwright Stealth only when WAF challenges are detected.",
      },
      impact: {
        tr: "150'den fazla kaynak aynı anda taranırken sıfır kesinti, otomatik kendini onarma (self-healing) ve 5 dakikalık taze veri döngüsü sağlandı.",
        en: "Continuous, non-blocking ingestion across 150+ simultaneous publishers with self-healing recovery and a 5-minute freshness cycle.",
      },
    },
    {
      title: {
        tr: "Pre-Hydration Hız Üstünlüğü: Haberi Kaynak Siteden Önce Yakalamak",
        en: "Pre-Hydration Speed Supremacy: Intercepting News Ahead of Publisher Frontends",
      },
      subtitle: {
        tr: "Ağır JavaScript Yüklemesini Beklemeyen Doğrudan Veri Akışı",
        en: "Direct Protocol Streaming Beating Client-Side Client Hydration",
      },
      problem: {
        tr: "Geleneksel botlar sayfaların yüklenmesini, JavaScript render edilmesini ve reklamların açılmasını beklerken saniyeler kaybeder.",
        en: "Conventional browser bots waste precious seconds waiting for full-page renders, JavaScript client hydration, and advertising trackers.",
      },
      solution: {
        tr: "Kaynak sitelerin arka uç veri yayınlarını ve API akışlarını doğrudan protokol seviyesinde yakalayan akıllı bir dinleyici mimarisi inşa edildi. Sayfa arayüzü çizilmeden önce ham içerik çekilip işlendi.",
        en: "Constructed direct protocol-level stream listeners that intercept raw publisher data pipelines at the network layer before frontend DOM hydration occurs.",
      },
      impact: {
        tr: "Haber henüz yayıncının kendi son kullanıcı arayüzünde tam görünmeden bizim sistemimizde filtrelenip yayına hazır hale getirildi.",
        en: "Articles are ingested, sanitized, and ready for query before the target publisher's own web UI completes rendering.",
      },
    },
    {
      title: {
        tr: "Tek Kelimeyle 60.000 Haberi <50ms'de Tarayan Ters İndeks Arama",
        en: "Sub-50ms Full-Text Keyword Search Across 60,000 Articles",
      },
      subtitle: {
        tr: "Pahalı Arama Kümelerine İhtiyaç Duymayan Optimize Arama Katmanı",
        en: "ElasticSearch-Level Search Velocity with Zero External Cluster Overhead",
      },
      problem: {
        tr: "Büyük veri kümelerinde tam metin arama yapmak için genelde pahalı harici ElasticSearch veya Algolia kümeleri gerekir.",
        en: "Performing instantaneous full-text searches over tens of thousands of articles traditionally requires costly dedicated ElasticSearch or Algolia clusters.",
      },
      solution: {
        tr: "MongoDB üzerinde özel bileşik ters indeksler (Compound Text Indexes) ve optimize edilmiş regex sorgu yürütücüsü kurgulandı. Arama kutusuna tek bir kelime yazıldığı anda indeks tablosu üzerinden doğrudan hedefe ulaşıldı.",
        en: "Engineered compound text indexes and lean regex query execution directly on the primary database, performing direct index-tree lookups from single-word queries.",
      },
      impact: {
        tr: "60.000 kayıt arasında 50 milisaniyenin altında akıcı, anlık arama deneyimi; sıfır harici servis maliyeti.",
        en: "Sub-50ms query response times across 60,000 records with zero external SaaS fees or infrastructure overhead.",
      },
    },
  ],
};

export const BIST_AI_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "500+",
      label: { tr: "BIST Hisse Kapsamı", en: "Tracked Equities" },
      subtext: { tr: "Tüm Borsa İstanbul Hisselerinde Anlık İzleme", en: "Real-Time Market Data Across All BIST Equities" },
      icon: Layers,
      color: "blue",
    },
    {
      value: "<20 ms",
      label: { tr: "API Yanıt Süresi", en: "API Latency" },
      subtext: { tr: "Redis Bellek İçi Hot-Cache Mimarisi", en: "Redis In-Memory Hot Cache Layer" },
      icon: Zap,
      color: "emerald",
    },
    {
      value: "10+",
      label: { tr: "Teknik İndikatör", en: "Technical Indicators" },
      subtext: { tr: "RSI, MACD, Bollinger, EMA, SMA, Stochastic", en: "Vectorized Multi-Period Mathematical Engine" },
      icon: Cpu,
      color: "amber",
    },
    {
      value: "0%",
      label: { tr: "LLM Halüsinasyon Riski", en: "LLM Hallucination Rate" },
      subtext: { tr: "Deterministik Finansal Oran ve JSON Guardrail", en: "Deterministic Financial Guardrails & Strict JSON" },
      icon: ShieldCheck,
      color: "purple",
    },
    {
      value: "100%",
      label: { tr: "Otonom Bilanço Ayrıştırma", en: "Autonomous Balance Parsing" },
      subtext: { tr: "KAP ve Çeyreklik Finansal Rapor Motoru", en: "Automated Quarterly Financial Statement Parser" },
      icon: Database,
      color: "red",
    },
  ],
  architectureSteps: [
    {
      step: "01",
      title: { tr: "Anlık Piyasa & KAP Veri Girişi", en: "Live Market & Disclosure Ingestion" },
      desc: {
        tr: "500'den fazla hissenin fiyat akışları, derinlik verileri ve KAP bildirimleri asenkron tarayıcı ve API protokolleriyle toplanır.",
        en: "Asynchronous stream ingestion pulling price feeds, market depth, and corporate disclosures across 500+ equities.",
      },
      badge: { tr: "Veri Girişi", en: "Market Feed" },
    },
    {
      step: "02",
      title: { tr: "Python / FastAPI Analitik Motoru", en: "Python / FastAPI Analytics Engine" },
      desc: {
        tr: "Vektörize matematiksel dizilerle (NumPy/Pandas) RSI, MACD ve hareketli ortalamalar milisaniyeler içinde hesaplanır.",
        en: "Vectorized mathematical processing computing RSI, MACD, Bollinger Bands, and moving averages in milliseconds.",
      },
      badge: { tr: "Hesaplama", en: "Vector Engine" },
    },
    {
      step: "03",
      title: { tr: "Deterministik Oranlar & LLM Bilanço Analizi", en: "Deterministic Ratios & LLM Analysis" },
      desc: {
        tr: "Tüm finansal rasyolar (F/K, PD/DD, FAVÖK) matematiksel olarak doğrulanır; yapılandırılmış JSON istemleriyle LLM yorumu üretilir.",
        en: "Deterministic validation of all financial ratios (P/E, P/B, EBITDA) fed into structured JSON schemas for AI commentary.",
      },
      badge: { tr: "AI & Analiz", en: "AI Reasoning" },
    },
    {
      step: "04",
      title: { tr: "PostgreSQL & Redis Hot-Cache", en: "PostgreSQL & Redis Hot-Cache" },
      desc: {
        tr: "Geçmiş veri PostgreSQL'de saklanırken, anlık finansal göstergeler Redis üzerinde <20ms erişim için önbelleklenir.",
        en: "Historical time-series persisted in PostgreSQL; hot analytical snapshots cached in Redis for <20ms query velocity.",
      },
      badge: { tr: "Hibrit Bellek", en: "Storage & Cache" },
    },
    {
      step: "05",
      title: { tr: "Reaktif Next.js Finans Terminali", en: "Reactive Next.js Financial Terminal" },
      desc: {
        tr: "Recharts ve dinamik veri bağlama ile hisse filtreleme, teknik puanlama ve görsel analizler sıfır gecikmeyle sunulur.",
        en: "Dynamic Recharts charting, instant stock screening, and interactive financial scorecards delivered with zero UI lag.",
      },
      badge: { tr: "Canlı Terminal", en: "Terminal UI" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "Redis Hot-Cache ile 500+ Hissede <20ms API Yanıt Süresi",
        en: "Sub-20ms API Response via Redis Hot Cache Across 500+ Equities",
      },
      subtitle: {
        tr: "Piyasa Saatlerinde SQL Darboğazını Sıfırlayan Önbellek Mimarisi",
        en: "Eliminating Database Bottlenecks During Peak Trading Hours",
      },
      problem: {
        tr: "Piyasa açıkken 500'den fazla hissenin anlık teknik göstergelerini doğrudan veritabanından hesaplamak 800ms'lik gecikmelere ve CPU kilitlenmelerine yol açıyordu.",
        en: "Calculating real-time indicators directly from relational SQL queries during market hours caused 800ms+ latency spikes and severe CPU bottlenecks.",
      },
      solution: {
        tr: "Redis üzerinde çok katmanlı TTL önbellekleme kurgulandı. Önceden hesaplanan teknik özetler serialize edilmiş bellek içi arabelleklerde (in-memory buffer) tutuldu ve sadece veri değiştiğinde geçersiz kılındı.",
        en: "Engineered a tiered Redis TTL caching strategy. Pre-computed analytical snapshots are stored in memory, invalidating only upon verified new tick intervals.",
      },
      impact: {
        tr: "API yanıt süreleri 800ms'den 20ms'nin altına indirildi (%97.5 hızlanma); binlerce eşzamanlı sorgu sıfır sunucu yorgunluğuyla karşılandı.",
        en: "Slashed API response times from 800ms to under 20ms (97.5% improvement), handling concurrent requests effortlessly.",
      },
    },
    {
      title: {
        tr: "Vektörize Analitik Motoru: 10+ Teknik Göstergeyi Milisaniyede Hesaplama",
        en: "Vectorized Indicator Pipeline: 10+ Technical Indicators in Milliseconds",
      },
      subtitle: {
        tr: "Python Döngü Yavaşlığını Ortadan Kaldıran Matematiksel Mimari",
        en: "Bypassing Python Loop Overhead via Vectorized Math Arrays",
      },
      problem: {
        tr: "Geleneksel Python for-loop döngüleriyle RSI, MACD, Bollinger ve hareketli ortalamaları 500 hisse için hesaplamak saniyeler sürüyordu.",
        en: "Traditional Python iterative loops computing multi-period RSI, MACD, and Bollinger Bands took several seconds across large ticker universes.",
      },
      solution: {
        tr: "Hesaplama motoru vektörize matematiksel matrisler (NumPy/Pandas) üzerine yeniden inşa edildi ve asenkron FastAPI uç noktalarıyla birleştirildi.",
        en: "Rebuilt the calculation pipeline utilizing vectorized array operations (NumPy/Pandas) integrated into non-blocking asynchronous FastAPI endpoints.",
      },
      impact: {
        tr: "10'dan fazla karmaşık teknik indikatör tüm BIST hisseleri için tek haneli milisaniyelerde hesaplandı.",
        en: "Computed 10+ complex technical indicators across the entire market universe in single-digit milliseconds.",
      },
    },
    {
      title: {
        tr: "Sıfır Halüsinasyon: Deterministik Guardrail ile Güvenilir Bilanço Analizi",
        en: "Zero-Hallucination AI: Deterministic Guardrails for Financial Statements",
      },
      subtitle: {
        tr: "Yapay Zekânın Yanılsamasını Engelleyen İki Aşamalı Finansal Doğrulama",
        en: "Two-Stage Pipeline Guaranteeing Audit-Grade Balance Sheet Scoring",
      },
      problem: {
        tr: "Ham finansal tablolar doğrudan genel LLM modellerine verildiğinde kâr rakamlarını uydurma, rasyoları yanlış hesaplama ve kritik finansal yanılsamalar (hallucination) yaşanır.",
        en: "Feeding raw balance sheets directly into generic LLMs frequently causes fabricated financial ratios, distorted EBITDA calculations, and dangerous hallucinations.",
      },
      solution: {
        tr: "İki aşamalı hibrit bir boru hattı kuruldu: Önce deterministik Python motoru tüm rasyoları (F/K, PD/DD, Net Borç/FAVÖK) matematiksel olarak hesaplar; ardından bu doğrulanmış kesin sayılar yapılandırılmış katı JSON şemasıyla LLM'e sadece yorumlatılır.",
        en: "Constructed a strict two-stage pipeline: a deterministic mathematical engine first computes exact financial metrics, then feeds verified structured JSON payloads to the LLM solely for qualitative executive synthesis.",
      },
      impact: {
        tr: "Bilanço puanlamasında %0 halüsinasyon oranı sağlandı; yatırımcıya ve analiste güvenilir, kurumsal düzeyde özetler üretildi.",
        en: "Achieved a 0% hallucination rate in balance sheet scoring, delivering enterprise-grade financial summaries.",
      },
    },
    {
      title: {
        tr: "Otonom KAP Bildirimi ve Çeyreklik Bilanço Çıkarım Motoru",
        en: "Autonomous Corporate Disclosure & Quarterly Statement Parser",
      },
      subtitle: {
        tr: "Karmaşık Finansal Tabloları Standartlaştıran Otomasyon",
        en: "Automating Unstructured Financial Table Normalization",
      },
      problem: {
        tr: "Farklı şirketlerin çeyreklik finansal raporları, dipnotları ve KAP bildirimleri standart olmayan karmaşık tablo yapılarında yayınlanır.",
        en: "Public disclosure reports arrive with inconsistent accounting item naming, nested table layouts, and irregular publishing schedules.",
      },
      solution: {
        tr: "Düzensiz finansal kalemleri eşleştiren, dönemsel karşılaştırmaları (YoY ve QoQ) otomatik çıkaran ve veritabanına normalize edilmiş şemayla yazan otonom bir ayrıştırma motoru geliştirildi.",
        en: "Engineered an intelligent parser that reconciles disparate accounting line items, calculates year-over-year (YoY) and quarter-over-quarter (QoQ) deltas, and stores normalized models.",
      },
      impact: {
        tr: "Çeyreklik bilançolar yayınlandığı anda sıfır insan müdahalesiyle dakikalar içinde işlenip puanlandı.",
        en: "Quarterly statements are ingested, parsed, and scored within minutes of publication with 100% autonomy.",
      },
    },
  ],
};

export const FREE_API_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "1038+",
      label: { tr: "Doğrulanmış REST API", en: "Verified REST APIs" },
      subtext: { tr: "47 Dikey Kategoride 7/24 İzlenen Dizin", en: "Continuously Monitored Across 47 Categories" },
      icon: Layers,
      color: "blue",
    },
    {
      value: "535x",
      label: { tr: "SQLite Hız Artışı", en: "Faster SQLite Execution" },
      subtext: { tr: "1070 ms'den 2 ms'ye (100 Eşzamanlı Arama)", en: "1070ms down to 2ms (100 Lookups Batch)" },
      icon: Zap,
      color: "emerald",
    },
    {
      value: "0.27 MB",
      label: { tr: "SQLite RAM Tüketimi", en: "RAM Memory Footprint" },
      subtext: { tr: "170.540 Kayıtta Sıfır Bellek Şişmesi", en: "Near-Zero Footprint on 170k Records" },
      icon: Database,
      color: "purple",
    },
    {
      value: "100%",
      label: { tr: "SSRF & Bot Koruması", en: "SSRF & Bot Shielding" },
      subtext: { tr: "İzole Sunucu Tarafı Güvenlik Duvarı", en: "Isolated Serverless Edge Security Firewall" },
      icon: ShieldCheck,
      color: "red",
    },
    {
      value: "47",
      label: { tr: "Çift Dilli Kategori", en: "Bilingual Categories" },
      subtext: { tr: "Finans, AI, Siber Güvenlik, Hava Durumu, Kripto", en: "Finance, AI, Cybersecurity, Weather, Crypto" },
      icon: Cpu,
      color: "amber",
    },
  ],
  benchmark: {
    badge: {
      tr: "Canlı Donanım Kıyaslama Testi (Real-World Benchmark)",
      en: "Real-World Hardware Benchmark",
    },
    title: {
      tr: "JSON Array in RAM vs. İndeksli SQLite B-Tree Performans Testi",
      en: "JSON Array in RAM vs. Indexed SQLite DB Benchmark",
    },
    subtitle: {
      tr: "Eleştiri Botunun Uyarısıyla Aşırı Mühendisliği Bıraktık, 170.540 Satırlık Darboğazı Çözdük",
      en: "Zero Over-Engineering: Solving the 170,540-Row Dataset Bottleneck Under Load",
    },
    context: {
      tr: "Teori ve süslü lafları bir kenara bıraktık; en büyük darboğazımız olan world-cities (26.9 MB / 170.540 satır) üzerinde doğrudan canlı ve çıplak donanım kıyaslama testi (100 eşzamanlı şehir araması) gerçekleştirdik.",
      en: "Eliminating theoretical overhead to benchmark the heaviest dataset bottleneck (world-cities: 26.9 MB / 170,540 records) directly under real-world serverless conditions with 100 concurrent queries.",
    },
    terminalCommands: [
      `node -e "const { DatabaseSync } = require('node:sqlite'); console.log('node:sqlite built-in is available!');"`,
      `node benchmark_cities.js`,
    ],
    terminalOutputHeader: "📊 REAL-WORLD BENCHMARK: JSON Array in RAM vs. Indexed SQLite DB",
    datasetInfo: {
      tr: "Veri Seti: world-cities (26.9 MB, 170.540 kayıt / 100 Eşzamanlı Sorgu)",
      en: "Dataset: world-cities (26.9 MB, 170,540 rows / 100 Concurrent Lookups)",
    },
    rows: [
      {
        metric: {
          tr: "RAM Tüketimi (Heap Memory)",
          en: "RAM Footprint (Heap Memory)",
        },
        legacy: {
          tr: "+88.10 MB (100 cold start'ta ~8.8 GB)",
          en: "+88.10 MB (~8.8 GB across 100 cold starts)",
        },
        optimized: {
          tr: "0.27 MB (Sıfıra yakın bellek)",
          en: "0.27 MB (Near-zero footprint)",
        },
        gain: {
          tr: "%100 RAM Tasarrufu",
          en: "100% RAM Reduction",
        },
        isHighlight: true,
      },
      {
        metric: {
          tr: "100 Arama Süresi (Execution)",
          en: "100 Search Batch Time",
        },
        legacy: {
          tr: "1070 ms (1.07 saniye)",
          en: "1070 ms (1.07 seconds)",
        },
        optimized: {
          tr: "2 ms (0.002 saniye)",
          en: "2 ms (0.002 seconds)",
        },
        gain: {
          tr: "535 KAT DAHA HIZLI",
          en: "535x Faster Execution",
        },
        isHighlight: true,
      },
      {
        metric: {
          tr: "İstek Başına Gecikme (Latency)",
          en: "Per-Request Latency",
        },
        legacy: {
          tr: "10.7 ms / sorgu (CPU kilitlenir)",
          en: "10.7 ms / query (CPU saturation)",
        },
        optimized: {
          tr: "0.02 ms / sorgu (Sub-millisecond)",
          en: "0.02 ms / query (Sub-millisecond)",
        },
        gain: {
          tr: "Anında Yanıt (<0.05ms)",
          en: "Instant Response (<0.05ms)",
        },
        isHighlight: false,
      },
      {
        metric: {
          tr: "10k Trafik Dayanımı (Concurrency)",
          en: "10k Concurrency Resilience",
        },
        legacy: {
          tr: "💥 Serverless 504 / RAM Crash",
          en: "💥 Serverless 504 / RAM Crash",
        },
        optimized: {
          tr: "🛡️ 0 Çökme, 0 MB Şişme",
          en: "🛡️ 0 Crashes, 0 Memory Leak",
        },
        gain: {
          tr: "Kurşungeçirmez Altyapı",
          en: "Bulletproof Infrastructure",
        },
        isHighlight: true,
      },
    ],
    takeawaysTitle: {
      tr: "Botun Tespiti Neden Haklı Çıktı & Mimari Analiz",
      en: "Why the Profiling Insight Won & Architectural Breakdown",
    },
    takeaways: [
      {
        badge: { tr: "01. Heap Bellek Şişmesi", en: "01. Heap Saturation" },
        title: {
          tr: "RAM Şişmesi Gerçekti (100 Cold Start = 8.8 GB)",
          en: "Heap Saturation Was Real (100 Cold Starts = 8.8 GB)",
        },
        desc: {
          tr: "26 MB'lık JSON dosyası RAM'e açıldığında JavaScript nesne ağaçları (object overhead) yüzünden tam 88.10 MB bellek yutuyordu. Vercel veya serverless edge konteynerlerinde 100 instance açıldığında 8.8 GB RAM tüketip faturayı patlatacak ve 504 bellek aşımı çökmelerine neden olacaktı.",
          en: "Hydrating a 26 MB raw JSON file into in-memory JavaScript objects ballooned process memory by +88.10 MB. Across 100 serverless cold start containers, this would devour ~8.8 GB RAM, triggering 504 Gateway Timeouts and extreme cloud compute billing.",
        },
      },
      {
        badge: { tr: "02. Disk B-Tree İndeksi", en: "02. Disk B-Tree Index" },
        title: {
          tr: "SQLite Çözümü: 170.000 Satırı RAM'e Yüklemeden Diskten Okuma",
          en: "SQLite Solution: Querying 170k Rows Without Loading to RAM",
        },
        desc: {
          tr: "İndeksli SQLite B-Tree mimarisiyle 170.540 satır RAM'e HİÇ yüklenmedi. Yalnızca aranan kelimenin birkaç kilobaytlık disk indeksi anlık okundu. RAM tüketimi 0.27 MB'ta sabit tutulurken arama süresi 1070ms'den 2ms'ye (535 kat hız artışı) düşürüldü.",
          en: "With indexed SQLite B-Trees, 170,540 rows are never loaded into RAM. The engine seeks tiny disk-backed index pages on demand, keeping RAM usage pinned at a negligible 0.27 MB while boosting query performance 535x (from 1070ms down to 2ms).",
        },
      },
    ],
  },
  architectureSteps: [
    {
      step: "01",
      title: { tr: "500+ API Otomasyonu & Sağlık Kontrolü", en: "500+ API Health & Ingestion Engine" },
      desc: {
        tr: "46 kategorideki yüzlerce endpoint'in erişilebilirliği, auth tipleri ve yanıt kodları periyodik olarak doğrulanır.",
        en: "Periodic automated validation checking uptime, authentication headers, and response formats across hundreds of endpoints.",
      },
      badge: { tr: "Sağlık Takibi", en: "Health Check" },
    },
    {
      step: "02",
      title: { tr: "Güvenli Edge Sandbox & SSRF Kalkanı", en: "Secure Edge Sandbox & SSRF Guard" },
      desc: {
        tr: "Kullanıcı istekleri yerel ağ erişimlerini (127.0.0.1, 10.0.0.0/8) engelleyen izole serverless proxy katmanından geçirilir.",
        en: "User-triggered API test runs are routed through an isolated serverless proxy with strict CIDR IP blacklists preventing SSRF attacks.",
      },
      badge: { tr: "Güvenlik Duvarı", en: "SSRF Guard" },
    },
    {
      step: "03",
      title: { tr: "46 Dikey Kategori & Çift Dilli Taksonomi", en: "46 Bilingual Categories & Search Matrix" },
      desc: {
        tr: "Hava durumu, yapay zekâ, finans ve kripto gibi dikey kategorilerde yay mekanizmalı hızlı dil değişimi ve anlık arama senkronizasyonu.",
        en: "Instant category filtering and search synchronization across 46 vertical categories with seamless TR/EN parity.",
      },
      badge: { tr: "Dizinleme", en: "Taxonomy" },
    },
    {
      step: "04",
      title: { tr: "Dinamik Çoklu Dil Kod Sentezi", en: "Dynamic Polyglot Code Synthesis" },
      desc: {
        tr: "Kullanıcının girdiği parametreler ve header bilgileri anında cURL, JavaScript/Fetch ve Python/Requests kod bloklarına dönüştürülür.",
        en: "Parameters, query strings, and headers are dynamically compiled into production-ready cURL, JS/TS Fetch, and Python snippets.",
      },
      badge: { tr: "Kod Üretimi", en: "Code Generator" },
    },
    {
      step: "05",
      title: { tr: "Canlı macOS/Linux Terminal Konsolu", en: "Live macOS/Linux Terminal Console" },
      desc: {
        tr: "Renkli syntax highlighting, durum kodları ve kopyalanabilir JSON yanıtları ile sayfadan çıkmadan test imkânı.",
        en: "In-browser terminal interface rendering colored syntax highlighting, status indicators, and formatted JSON in sub-30ms.",
      },
      badge: { tr: "Geliştirici UI", en: "Terminal UI" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "26.9 MB JSON Darboğazından 535 Kat Hızlı İndeksli SQLite B-Tree'ye",
        en: "Slashing 26.9MB JSON Bloat via 535x Faster Indexed SQLite B-Trees",
      },
      subtitle: {
        tr: "170.540 Kayıtlı world-cities Veri Setinde Sıfır RAM Darboğazı",
        en: "Zero Memory Footprint Across 170,540 City Records Under High Concurrency",
      },
      problem: {
        tr: "26.9 MB boyutundaki world-cities (170.540 kayıt) JSON dosyasını RAM'e açıp Array.filter() ile aramak istek başına 10.7ms gecikme ve 88MB bellek şişmesine yol açıyordu; 100 eşzamanlı serverless konteynerde 8.8 GB RAM harcayıp 504 çöküş riski yaratıyordu.",
        en: "Parsing a 26.9 MB JSON array of 170,540 world cities into RAM and filtering with Array.filter() consumed 88MB per worker with 10.7ms latency, creating severe 8.8 GB RAM exhaustion risks across 100 serverless cold starts.",
      },
      solution: {
        tr: "Aşırı mühendislikten kaçınılarak Node.js dahili SQLite motoru (node:sqlite) ve disk indeksli B-Tree mimarisi kuruldu. 170.540 satır belleğe yüklenmeden yalnızca filtrelenen indeks sayfaları anlık okundu.",
        en: "Eliminated theoretical bloat by implementing Node.js built-in SQLite (node:sqlite) with disk-backed B-Tree indexes. 170,540 records are queried directly from disk index pages without ever saturating heap RAM.",
      },
      impact: {
        tr: "100 eşzamanlı arama süresi 1070 ms'den 2 ms'ye (535 kat daha hızlı) indi, RAM tüketimi 88.10 MB'tan 0.27 MB'a (%100 tasarruf) düşürüldü ve 10k anlık istekte sıfır çökme garantilendi.",
        en: "100-lookup batch runtime plummeted from 1070ms to 2ms (535x acceleration), RAM shrank from 88.10MB to 0.27MB (100% savings), guaranteeing zero crashes under 10k traffic spikes.",
      },
    },
    {
      title: {
        tr: "Edge Sandbox Mimarisi & SSRF Güvenlik Duvarı",
        en: "Edge Sandbox Architecture & SSRF Security Firewall",
      },
      subtitle: {
        tr: "Kullanıcı İsteklerini Yerel Ağdan İzole Eden Güvenli Proxy",
        en: "Zero-Trust Outbound Request Routing & IP Blacklisting",
      },
      problem: {
        tr: "Kullanıcıların tarayıcı üzerinden diledikleri rastgele bir API'ye istek atmasına izin vermek; yerel sunucu ağını tarama (SSRF), IP karalisteye girme ve CORS engelleri doğurur.",
        en: "Permitting users to execute arbitrary HTTP requests directly from an in-browser sandbox opens severe SSRF risks, local IP probing, and CORS blocking.",
      },
      solution: {
        tr: "Yerel IP aralıklarını (127.0.0.1, 10.0.0.0/8, 192.168.0.0/16) ve AWS/Cloud meta veri adreslerini (169.254.169.254) kesin olarak engelleyen, hız sınırlamalı (Rate-Limiting) izole bir Edge Proxy kurgulandı.",
        en: "Built a hardened serverless edge proxy enforcing strict CIDR IP blacklisting, blocking all internal loopbacks, private subnets, and cloud metadata endpoints.",
      },
      impact: {
        tr: "Kullanıcılar tüm harici API'leri CORS hatası almadan test edebilirken, sunucu altyapısı %100 siber güvenlik standartlarında korundu.",
        en: "Developers test external APIs with zero CORS friction while server infrastructure maintains 100% immunity against SSRF exploits.",
      },
    },
    {
      title: {
        tr: "Canlı macOS/Linux Terminal Sandbox & <30ms JSON Çıktısı",
        en: "Live Terminal Sandbox & Sub-30ms Formatted JSON Response",
      },
      subtitle: {
        tr: "Geliştiriciyi Sayfada Tutan İnteraktif IDE Deneyimi",
        en: "In-Browser IDE Terminal Eliminating Context Switching",
      },
      problem: {
        tr: "Geliştiriciler bir API'yi test etmek için sayfayı terk edip Postman veya yerel terminale geçmek zorunda kalır; büyük JSON çıktılarında arayüz kilitlenir.",
        en: "Developers typically abandon documentation to test endpoints in external tools like Postman, while large JSON payloads frequently freeze web interfaces.",
      },
      solution: {
        tr: "Sözdizimi vurgulamalı (Syntax Highlighting), renk kodlu HTTP durum rozetlerine sahip ve tek tıkla kopyalanabilen hafif, sanallaştırılmış bir terminal emülatörü geliştirildi.",
        en: "Engineered a lightweight, virtualized terminal component featuring color-coded HTTP status badges, collapsible JSON nodes, and sub-30ms render velocity.",
      },
      impact: {
        tr: "Kullanıcılar 500'den fazla API'yi sayfadan ayrılmadan, 30 milisaniyenin altında akıcı bir terminal deneyimiyle anında test edebilir hale geldi.",
        en: "Developers test and debug any endpoint directly within the browser in under 30 milliseconds with zero context switching.",
      },
    },
    {
      title: {
        tr: "46 Dikey Kategori & Çift Dilli Anlık Taksonomi",
        en: "46 Bilingual Categories & Instant Reactive Search",
      },
      subtitle: {
        tr: "Yüzlerce API'yi Yük Süresi Olmadan Sınıflandıran Hafif Şema",
        en: "Zero-Latency Client-Side Taxonomy with Complete TR/EN Parity",
      },
      problem: {
        tr: "500'den fazla API'yi Hava Durumu, Kripto, Finans ve Yapay Zekâ gibi 46 kategoride çift dilli (TR/EN) sunmak yüksek bundle boyutuna ve filtreleme yavaşlığına yol açabilir.",
        en: "Categorizing 500+ diverse APIs across 46 bilingual domains can bloat client JavaScript bundles and introduce search latency.",
      },
      solution: {
        tr: "Sıkıştırılmış taksonomi veri modelleri, yay fiziğine sahip dinamik dil anahtarı (Spring-physics Language Toggle) ve istemci tarafında çalışan milisaniyelik bulanık arama (Fuzzy Search) inşa edildi.",
        en: "Engineered a compressed metadata taxonomy with a fluid spring-physics language toggle and instant client-side fuzzy search across all endpoints.",
      },
      impact: {
        tr: "Kategoriler arasında sıfır gecikmeyle geçiş yapılırken Türkçe ve İngilizce rotalar arasında %100 içerik eşitliği sağlandı.",
        en: "Instant zero-lag category filtering with complete reciprocal SEO parity between Turkish and English routes.",
      },
    },
    {
      title: {
        tr: "Tek Tıkla Çoklu Dilde (cURL, JS, Python) Üretime Hazır Kod",
        en: "One-Click Polyglot Code Synthesis (cURL, JS/TS, Python)",
      },
      subtitle: {
        tr: "Entegrasyon Süresini Dakikalardan Saniyelere İndiren Kod Üretimi",
        en: "Slashing Third-Party API Integration Friction to Zero",
      },
      problem: {
        tr: "Farklı programlama dillerinde API çağrısı yaparken header, query parametresi ve JSON gövde formatlarını manuel yazmak geliştirici hatasına ve zaman kaybına sebep olur.",
        en: "Manually formatting HTTP headers, authentication tokens, and payload bodies across different programming languages causes integration bugs and wasted time.",
      },
      solution: {
        tr: "Kullanıcının terminalde girdiği tüm parametreleri otomatik olarak cURL komutuna, TypeScript/Fetch bloğuna ve Python/Requests betiğine dönüştüren reaktif bir kod sentezleyici yazıldı.",
        en: "Built a dynamic code synthesis engine that compiles live user inputs into copy-pasteable cURL, TypeScript Fetch, and Python Requests snippets.",
      },
      impact: {
        tr: "Geliştiriciler test ettikleri çalışan bir API'nin kodunu tek tıkla kopyalayıp kendi projelerine saniyeler içinde entegre edebilir hale geldi.",
        en: "Slashed API adoption time from minutes of manual boilerplate coding to a single one-click copy-paste action.",
      },
    },
  ],
};

export const MY_BUSINESS_BOSS_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "10+ Modül",
      label: { tr: "All-in-One SaaS Çözümü", en: "Unified SaaS Architecture" },
      subtext: { tr: "POS, CRM, Stok, Servis & Kasa", en: "POS, CRM, Stock, Repairs & Finance" },
      icon: Layers,
      color: "red",
    },
    {
      value: "<30 ms",
      label: { tr: "Sunucu & ETag 304 Yanıtı", en: "Server & ETag 304 Latency" },
      subtext: { tr: "Redis Destekli Sıfır DB Yükü", en: "Redis In-Memory Cache Optimization" },
      icon: Zap,
      color: "emerald",
    },
    {
      value: "%100 PWA",
      label: { tr: "Çevrimdışı Çalışma Kabiliyeti", en: "Offline Progressive Shell" },
      subtext: { tr: "Service Worker Shell Cache", en: "Service Worker In-Browser Cache" },
      icon: RefreshCw,
      color: "blue",
    },
    {
      value: "0 Veri Kaybı",
      label: { tr: "Tam Denetim & İşlem Güvencesi", en: "Zero Data Loss & Audit Trail" },
      subtext: { tr: "ACID Uyumlu MySQL & Audit Logger", en: "ACID MySQL + Enterprise Audit Log" },
      icon: ShieldCheck,
      color: "amber",
    },
    {
      value: "3 Dil",
      label: { tr: "Dinamik Çoklu Dil Sistemi", en: "Dynamic Tri-Lingual Support" },
      subtext: { tr: "TR / EN / NL Eşzamanlı Parite", en: "TR / EN / NL Real-Time Parity" },
      icon: Cpu,
      color: "purple",
    },
  ],
  architectureSteps: [
    {
      step: "01",
      title: { tr: "Modüler SaaS Çekirdeği & RBAC İzin Matrisi", en: "Modular SaaS Core & Granular RBAC Matrix" },
      desc: {
        tr: "Rol ve yetki matrisiyle izole edilen kullanıcı oturumları; yönetici, muhasebe, usta ve kasiyer için güvenli veri erişim duvarı sağlar.",
        en: "Session isolation and fine-grained permissions protect every route, securing sensitive actions across admins, cashiers, and technicians.",
      },
      badge: { tr: "Yetkilendirme", en: "Security & RBAC" },
    },
    {
      step: "02",
      title: { tr: "Hızlı POS & Kamera Barkod Tarama Motoru", en: "High-Speed POS & Camera Barcode Scanner" },
      desc: {
        tr: "ZXing web kamera entegrasyonu ve optik barkod okuyucu desteği ile donanım bağımsız anlık sepet ve stok düşümü.",
        en: "Hardware-free barcode recognition using camera feeds, instant cart calculations, and atomic inventory reduction.",
      },
      badge: { tr: "Satış & POS", en: "POS Engine" },
    },
    {
      step: "03",
      title: { tr: "Servis & Tamirhane İş Emri Durum Makinesi", en: "Repair & Service Work Order State Machine" },
      desc: {
        tr: "Müşteri cihaz/varlık kaydı, yedek parça maliyetleri ve aşamalı iş emri durum geçişleriyle tamir süreçlerinin takibi.",
        en: "Customer asset registry, spare parts costing, and deterministic state transitions tracking the entire repair lifecycle.",
      },
      badge: { tr: "Servis Operasyonu", en: "Work Orders" },
    },
    {
      step: "04",
      title: { tr: "Akıllı Randevu & CalDAV/ICS Mobil Takvim", en: "Smart Calendar & CalDAV/ICS Mobile Sync" },
      desc: {
        tr: "İnteraktif randevu ajandası ve saha personelinin cep telefonundaki Apple/Google takvimine canlı akan ICS aboneliği.",
        en: "Interactive appointment grid and real-time ICS subscription feeds streaming directly to field staff's mobile calendars.",
      },
      badge: { tr: "Planlama", en: "Calendar Sync" },
    },
    {
      step: "05",
      title: { tr: "ETag & Redis Destekli Müşteri Online Kataloğu", en: "ETag & Redis-Backed Customer Online Catalogue" },
      desc: {
        tr: "Müşterilerin şifresiz eriştiği dijital vitrin; ETag ve Redis önbellekleme sayesinde 304 Not Modified dönerek ana DB yükünü sıfırlar.",
        en: "Public-facing digital storefront leveraging ETag conditional headers and Redis caching to return 304 Not Modified responses with zero DB load.",
      },
      badge: { tr: "Önbellek & Vitrin", en: "Public Delivery" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "5 Farklı Dağınık Yazılımı Tek Bir SaaS Ekosisteminde Birleştirme",
        en: "Unifying 5 Fragmented Tools into One Enterprise SaaS Ecosystem",
      },
      subtitle: {
        tr: "Operasyonel Körlüğü Bitiren All-in-One ERP & CRM Mimarisi",
        en: "Eliminating Data Silos via a Unified Progressive Cloud Panel",
      },
      problem: {
        tr: "İşletmeler ve servis merkezleri; stok için ayrı Excel tabloları, randevu için kağıt ajanda, satış için eski tip hantal POS ve müşteri takibi için bağımsız yazılımlar kullanarak devasa bir veri karmaşası, müşteri kaybı ve operasyonel verimsizlik yaşıyordu.",
        en: "Businesses struggled with severe operational blind spots and lost revenue by juggling disjointed tools: Excel sheets for stock, paper agendas for appointments, outdated POS terminals, and isolated CRM software.",
      },
      solution: {
        tr: "Tüm operasyonel iş akışlarını (POS, CRM, Stok, Servis İş Emirleri, Kasa/Nakit Akışı, Randevular ve Personel) tek bir çatı altında toplayan, Progressive Enhancement mimarisiyle sıfır bekleme süresi sunan modüler bir ERP SaaS platformu inşa edildi.",
        en: "Engineered a unified, progressive server-rendered ERP SaaS platform consolidating POS, CRM, multi-variant inventory, repair work orders, cashflow, and appointments into a single cohesive cockpit.",
      },
      impact: {
        tr: "İşletmelerin operasyonel işlem süreleri %65 kısaldı, çift kayıt ve veri kaybı riski sıfırlandı ve tüm ekip tek bir platformdan anlık senkronize çalışır hale geldi.",
        en: "Reduced business administrative overhead by 65%, eliminated duplicate entry errors, and empowered cross-functional teams with real-time operational synchronization.",
      },
    },
    {
      title: {
        tr: "Donanım Bağımsız Web Kamera Barkod Tarama & Kesintisiz POS Terminali",
        en: "Hardware-Free Camera Barcode Scanning & Instant POS Checkout",
      },
      subtitle: {
        tr: "Pahalı El Terminallerini Tarihe Karıştıran Tarayıcı İçi Görüntü İşleme",
        en: "Browser-Based ZXing Optical Recognition Slashing Hardware Costs",
      },
      problem: {
        tr: "Geleneksel POS ve stok sistemleri pahalı el terminalleri ve özel donanım sürücüleri gerektirir. Donanım arızalandığında veya personelin yanında olmadığında satış ve stok sayımı tamamen kilitlenir.",
        en: "Traditional inventory systems rely on expensive handheld hardware scanners and custom driver setups. Any hardware failure halts sales operations and stock counts.",
      },
      solution: {
        tr: "Tarayıcı üzerinde çalışan ZXing optik barkod motoru entegre edildi. Herhangi bir akıllı telefon veya dizüstü kamerası üzerinden anlık EAN-13/Code-128 barkod taraması, otomatik sepet hesaplaması ve anlık stok düşümü sağlandı.",
        en: "Integrated in-browser ZXing optical decoding allowing any standard smartphone or webcam to scan barcodes instantly with zero driver configuration, executing atomic inventory deductions.",
      },
      impact: {
        tr: "İşletmeler binlerce dolarlık donanım maliyetinden kurtuldu; herhangi bir telefon veya tablet 2 saniyede tam donanımlı bir POS terminaline dönüştü.",
        en: "Eliminated thousands of dollars in hardware scanner investments, turning any tablet or mobile device into a high-speed POS terminal.",
      },
    },
    {
      title: {
        tr: "ETag & Redis Destekli Sıfır Yüklü Herkese Açık Online Katalog",
        en: "Zero-Database-Load Public Catalogue via ETag & Redis Caching",
      },
      subtitle: {
        tr: "Binlerce Müşteri Ziyaretinde Ana Veritabanını Koruyan Akıllı Önbellek",
        en: "Conditional 304 Not Modified Caching Absorbing High Traffic Spikes",
      },
      problem: {
        tr: "Müşterilerin işletmenin ürün ve hizmetlerini incelediği herkese açık online katalog yüksek trafik aldığında, ana ERP veritabanı yorulur ve yönetim panelinde çalışan personelin işlemleri yavaşlar.",
        en: "Public customer catalogues experiencing sudden traffic surges frequently bottleneck primary ERP databases, degrading internal staff operational speed.",
      },
      solution: {
        tr: "Katalog verisi için içerik özetine (payload hash) dayalı ETag ve Redis önbellek katmanı inşa edildi. Değişiklik olmayan tüm isteklerde sunucu veritabanına hiç dokunmadan HTTP 304 (Not Modified) dönecek şekilde optimize edildi.",
        en: "Designed a payload hash-based ETag and Redis caching architecture. Unaltered requests return instant HTTP 304 Not Modified responses without touching the underlying MySQL database.",
      },
      impact: {
        tr: "Kamuya açık katalog isteklerinde yanıt süresi <30 ms seviyesine indirildi ve veritabanı okuma yükü %90 oranında hafifletildi.",
        en: "Achieved sub-30ms public catalog response latency and absorbed over 90% of redundant database read queries.",
      },
    },
  ],
};

export const FETHIYESPOR_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "%100 Otonom",
      label: { tr: "Canlı Lig & Fikstür Senkronu", en: "Autonomous League & Fixture Sync" },
      subtext: { tr: "Mackolik & Transfermarkt Otomasyonu", en: "Mackolik & Transfermarkt Automated Scraper" },
      icon: RefreshCw,
      color: "red",
    },
    {
      value: "0 Bağımlılık",
      label: { tr: "Özel PHP MVC Mimarisi", en: "Custom Lightweight PHP MVC Core" },
      subtext: { tr: "WordPress/WooCommerce Hantallığı Sıfır", en: "Zero Bloated CMS or Plugin Vulnerability" },
      icon: ShieldCheck,
      color: "emerald",
    },
    {
      value: "3D Secure",
      label: { tr: "İyzico FanShop Entegrasyonu", en: "İyzico FanShop Gateway" },
      subtext: { tr: "Varyantlı Sepet & DomPDF E-Makbuz", en: "Multi-Variant Cart & Server-Side PDF Receipts" },
      icon: Zap,
      color: "blue",
    },
    {
      value: "2 Dil (AI)",
      label: { tr: "Otonom DeepL Basın Hattı", en: "Autonomous DeepL Press Pipeline" },
      subtext: { tr: "Sıfır Çevirmen Eforuyla Global Haber", en: "Zero-Latency Bilingual News Publishing" },
      icon: Cpu,
      color: "purple",
    },
    {
      value: "<40 ms",
      label: { tr: "Sunucu Yanıt Süresi (TTFB)", en: "Server Response Latency (TTFB)" },
      subtext: { tr: "Saf PDO & Optimize MySQL Sorguları", en: "Lean PDO Queries & Native WebKit Optimization" },
      icon: Layers,
      color: "amber",
    },
  ],
  architectureSteps: [
    {
      step: "01",
      title: { tr: "Otonom Veri Toplama (Mackolik & Transfermarkt)", en: "Autonomous Sports Ingestion" },
      desc: {
        tr: "Arka plan zamanlayıcısı lig maçları, anlık puan durumu ve rakip kadro değerlerini harici platformlardan otonom olarak çeker.",
        en: "Background scheduler extracts league standings, fixture schedules, and squad market values from sports platforms autonomously.",
      },
      badge: { tr: "Veri Girişi", en: "Ingestion" },
    },
    {
      step: "02",
      title: { tr: "Logo & Veri Mutabakat Motoru", en: "Team Logo & Fixture Reconciliation" },
      desc: {
        tr: "Farklı kaynaklardaki takım isimleri yerel veritabanıyla eşleştirilir, rakip kulüp logoları otomatik optimize edilip yerel depoda önbelleğe alınır.",
        en: "Team names across disparate sources are normalized and mapped; competitor club crests are downloaded, optimized, and cached locally.",
      },
      badge: { tr: "Normalizasyon", en: "Reconciliation" },
    },
    {
      step: "03",
      title: { tr: "Özel PHP MVC & RBAC Güvenlik Çekirdeği", en: "Custom PHP MVC & Granular RBAC" },
      desc: {
        tr: "Ağır hazır CMS'lerden arındırılmış saf MVC çekirdeği; dinamik form oluşturucu, çöp kutusu revizyonları ve tam denetim loglaması sağlar.",
        en: "Lean MVC framework free of CMS bloat; provides dynamic form builders, trash/revision safety, and exhaustive admin audit logs.",
      },
      badge: { tr: "Çekirdek Motor", en: "Core Framework" },
    },
    {
      step: "04",
      title: { tr: "Resmi FanShop & İyzico Ödeme Geçidi", en: "Official FanShop & İyzico Gateway" },
      desc: {
        tr: "Beden ve renk varyantları, stok rezervasyonu, kupon motoru ve 3D Secure İyzico tahsilatıyla kulübe doğrudan dijital gelir sağlar.",
        en: "Manages jersey variants, atomic inventory holds, promo coupons, and 3D Secure payment flows generating direct club revenue.",
      },
      badge: { tr: "E-Ticaret & Kasa", en: "Checkout" },
    },
    {
      step: "05",
      title: { tr: "DeepL AI Basın Çevirisi & WebKit Zırhlı Arayüz", en: "DeepL AI Translation & WebKit UI" },
      desc: {
        tr: "Haberler DeepL AI kuyruğuyla anında İngilizceye çevrilir; mobil arayüz iOS Safari auto-zoom ve scroll kilitlerine karşı zırhlanmış olarak sunulur.",
        en: "Club news is dispatched to DeepL AI translation jobs; the mobile interface enforces strict WebKit input and scroll-lock protection.",
      },
      badge: { tr: "Canlı Sunum & AI", en: "Delivery" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "Manuel Maç Girişine Son: Mackolik & Transfermarkt Otonom Veri Motoru",
        en: "Eliminating Manual Score Entry: Autonomous Mackolik & Transfermarkt Sync",
      },
      subtitle: {
        tr: "Her Hafta Sonu Editörlerin Saatlerini Alan Veri Girişini Sıfıra İndirme",
        en: "Automating Weekend Fixture & Table Updates with Zero Human Intervention",
      },
      problem: {
        tr: "Her lig maçı sonrasında puan tablosunu, gol averajlarını ve bir sonraki haftanın fikstürünü elle girmek saatler sürüyor, rakip takım logolarının boyut ve format farkları arayüzde bozulmalara yol açıyordu.",
        en: "Manually updating match results, goal differentials, and upcoming fixtures after every matchday consumed hours of editorial time, while inconsistent competitor club crest formats broke UI layouts.",
      },
      solution: {
        tr: "MackolikStandingsStore ve TeamLogoReconciliationService mimarisi kuruldu. Maç bittiği anda veriler arka planda otonom olarak çekildi, takım isimleri akıllı algoritmalarla eşleştirildi ve rakip logoları yerel WebP formatında optimize edilerek önbelleklendi.",
        en: "Architected MackolikStandingsStore and TeamLogoReconciliationService. Post-match data is scraped autonomously, club names are reconciled deterministically, and competitor crests are converted to optimized WebP in local storage.",
      },
      impact: {
        tr: "Lig maçları bittiği anda puan durumu sıfır saniyede güncellendi; kulüp editörlerinin haftalık 6 saatlik rutin veri ameleliği tamamen ortadan kaldırıldı.",
        en: "League standings update instantaneously with 100% autonomy; eliminated 6+ hours of weekly manual data entry for club administrators.",
      },
    },
    {
      title: {
        tr: "WordPress Hantallığı Olmadan Sıfır Bağımlılıklı İyzico FanShop",
        en: "Zero-Bloat E-Commerce: Native İyzico FanShop Without WordPress",
      },
      subtitle: {
        tr: "Kulübe Aylık Eklenti Maliyeti Çıkarmayan Özel Sipariş & Ödeme Motoru",
        en: "Eliminating Recurring Third-Party Platform Subscriptions and Plugin Vulnerabilities",
      },
      problem: {
        tr: "Kulübün lisanslı forma ve ürün satışı için WooCommerce veya Shopify gibi harici platformlar kurmak hem yüksek aylık abonelikler gerektiriyor hem de güvenlik saldırı yüzeyini devasa boyutlara taşıyordu.",
        en: "Deploying WooCommerce or SaaS e-commerce engines introduced recurring cloud costs, fragmented customer databases, and critical third-party plugin security vulnerabilities.",
      },
      solution: {
        tr: "Doğrudan MVC çekirdeğine entegre çalışan CartService, CheckoutService ve resmi iyzico/iyzipay-php katmanı geliştirildi. Dinamik beden/varyant stok kontrolü, kupon motoru ve DomPDF ile otomatik sipariş makbuzu üretimi tek merkezde birleştirildi.",
        en: "Engineered a native CartService, CheckoutService, and official iyzico/iyzipay-php integration directly into the MVC core. Combined atomic stock verification, promo coupons, and automated DomPDF receipt generation.",
      },
      impact: {
        tr: "Ekstra sunucu ve lisans maliyeti sıfırlandı; taraftarların mobil cihazlarından 60 saniyede güvenli sipariş verebildiği kesintisiz bir gelir kapısı açıldı.",
        en: "Zero recurring plugin costs; unlocked a secure, high-conversion revenue channel enabling supporters to order merchandise in under 60 seconds.",
      },
    },
    {
      title: {
        tr: "DeepL Yapay Zekâsı ile Sıfır Eforlu İki Dilli Basın Portalı",
        en: "Zero-Friction Bilingual Press Hub via Autonomous DeepL AI Jobs",
      },
      subtitle: {
        tr: "Türkçe Girilen Haberleri Arka Planda Saniyeler İçinde Global Yayına Hazırlama",
        en: "Translating Domestic Football News into Publication-Ready English Instantly",
      },
      problem: {
        tr: "Kulüp haberlerinin, transfer gelişmelerinin ve resmi duyuruların yabancı taraftarlar ve uluslararası basın için İngilizceye çevrilmesi ya saatler süren manuel çevirmen süreci gerektiriyor ya da tamamen aksıyordu.",
        en: "Translating transfer announcements, injury updates, and official club statements for international press and tourists created translation delays and recurring agency expenses.",
      },
      solution: {
        tr: "ContentTranslationJobService ve DeepLTranslationService altyapısı kuruldu. Editör Türkçe haberi kaydettiği anda arka plan kuyruğu devreye girerek futbol terminolojisine uygun bağlamsal İngilizce çeviriyi otomatik üretti ve yayın taslağına bağladı.",
        en: "Built ContentTranslationJobService powered by DeepLTranslationService. As soon as an article is drafted in Turkish, background queues generate soccer-contextual English translations automatically.",
      },
      impact: {
        tr: "Yerelleştirme süresi saatlerden 3 saniyeye indi; kulübün uluslararası görünürlüğü ve turist taraftarlarla bağı sıfır ek bütçeyle sağlandı.",
        en: "Slashed localization turnaround from hours to 3 seconds; enhanced global club reach and tourist fan engagement with zero ongoing translation overhead.",
      },
    },
    {
      title: {
        tr: "iOS Safari WebKit Zırhı & Kaynak Hijyeni Standartları",
        en: "iOS Safari WebKit Hardening & Source Hygiene Enforcement",
      },
      subtitle: {
        tr: "Mobilde Form Auto-Zoom ve Modal Scroll Kilitlenmelerini Kökten Çözme",
        en: "Eliminating Viewport Auto-Zoom and Modal Scroll Bleed Across Mobile Browsers",
      },
      problem: {
        tr: "Taraftarların kulüp başvuruları ve bilet rezervasyonlarında mobil Safari kullanırken inputlara tıklandığında ekranın kontrolsüz büyümesi (auto-zoom) ve modal pencerelerde arka planın kayması ciddi terk oranlarına (drop-off) neden oluyordu.",
        en: "Mobile Safari users encountering automatic viewport zoom on input focus and modal background scroll bleeding suffered frustrating form abandonment during memberships and ticket bookings.",
      },
      solution: {
        tr: "16px katı font-size kuralı, dinamik fixed-position modal scroll-lock denetleyicisi ve derleme aşamasında çalışan Python tabanlı kaynak hijyeni denetim araçları mimariye entegre edildi.",
        en: "Implemented strict 16px input font minimums, body fixed-position modal scroll locking, and automated Python source-hygiene verification preventing CSS/JS regressions before deployment.",
      },
      impact: {
        tr: "Mobilde yerel uygulama akıcılığında çalışan form ve ödeme deneyimi; form terk oranlarında %40 düşüş sağlandı.",
        en: "Delivered a native-app-smooth mobile experience across iOS and Android, dropping form abandonment by 40%.",
      },
    },
  ],
};

export const FIYAT_TAKIP_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "4,395+",
      label: { tr: "İşlenen E-Ticaret Kategorisi", en: "E-Commerce Categories Indexed" },
      subtext: { tr: "3,978 aktif URL kuyruğuyla tam katalog kapsamı", en: "Full catalog coverage across 3,978 URL queues" },
      icon: Layers,
      color: "red",
    },
    {
      value: "365 Gün",
      label: { tr: "HTML5 Canvas Zaman Serisi", en: "HTML5 Canvas Time-Series" },
      subtext: { tr: "DOM’da olmayan grafik verisinin piksel okuması", en: "Pixel-level extraction of non-DOM canvas charts" },
      icon: TrendingUp,
      color: "emerald",
    },
    {
      value: "2-Pass",
      label: { tr: "Coarse-to-Fine Tarama", en: "Coarse-to-Fine Sweep" },
      subtext: { tr: "Önce sınır tespiti, sonra 1px hassas okuma", en: "Boundary lock first, then 1px precision sweep" },
      icon: Gauge,
      color: "blue",
    },
    {
      value: "10x Lock",
      label: { tr: "Stabilite & Tekilleştirme", en: "Stability & Deduplication" },
      subtext: { tr: "Sıfır gürültülü net fiyat kırılım noktaları", en: "Noise-free net price-change points only" },
      icon: ShieldCheck,
      color: "amber",
    },
    {
      value: "Bot + MV3",
      label: { tr: "Çift Çalışma Modu", en: "Dual Execution Mode" },
      subtext: { tr: "Playwright toplu bot + Chrome/Edge uzantısı", en: "Playwright batch bot + Chrome/Edge extension" },
      icon: Zap,
      color: "purple",
    },
  ],
  architectureSteps: [
    {
      step: "01",
      title: { tr: "Otonom Kategori Haritalama (Urlbot.mjs)", en: "Autonomous Category Mapping (Urlbot.mjs)" },
      desc: {
        tr: "Playwright Chromium ile katalog ağacı taranır; ürün detay linkleri ayıklanıp 3.978+ temiz kategori URL’si klasör adlarıyla urls.txt kuyruğuna yazılır.",
        en: "Playwright Chromium maps the catalog tree, filtering out individual product links and persisting 3,978+ clean category URLs with sanitized folder names into urls.txt.",
      },
      badge: { tr: "Keşif", en: "Discovery" },
    },
    {
      step: "02",
      title: { tr: "Sonsuz Scroll & Çoklu Sayfa Varyantları", en: "Infinite Scroll & Pagination Variants" },
      desc: {
        tr: "akakce_bot.mjs dinamik yüklenen listeleri autoScroll ile sonuna kadar açar ve ,2.html, ,3.html sayfalama varyantlarını otomatik üreterek ürünleri sıraya alır.",
        en: "akakce_bot.mjs exhausts lazy-loaded product lists via autoScroll and dynamically builds ,2.html, ,3.html pagination variants to queue every product.",
      },
      badge: { tr: "Katalog Hattı", en: "Crawl Pipeline" },
    },
    {
      step: "03",
      title: { tr: "HTML5 Canvas Coarse-to-Fine Piksel Taraması", en: "HTML5 Canvas Coarse-to-Fine Pixel Sweep" },
      desc: {
        tr: "365 günlük grafik sekmesi (data-len=\"365\") etkinleştirilir; canvas#PG_C üzerinde önce kaba adımla sınırlar (firstValidX/lastValidX), ardından 1px mousemove ile tüm noktalar okunur.",
        en: "Activates the 365-day chart tab (data-len=\"365\"), probes canvas#PG_C bounds coarsely (firstValidX/lastValidX), and sweeps pixel-by-pixel with synthetic mousemove events.",
      },
      badge: { tr: "Canvas Engine", en: "Canvas Engine" },
    },
    {
      step: "04",
      title: { tr: "Türkçe Fiyat Normalizasyonu & Stabilite Kilidi", en: "Turkish Price Normalization & Stability Lock" },
      desc: {
        tr: "Ham tooltip metinleri (9.199,00 TL) sayısal float (9199.00) ve yıl/ay/gün sütunlarına ayrılır; Chrome MV3 uzantısında 10 ardışık piksel kararlılık kuralıyla gürültü elenir.",
        en: "Raw tooltip strings (9.199,00 TL) are parsed into numeric floats (9199.00) and year/month/day columns; Chrome MV3 enforces a 10-pixel stability lock to eliminate flicker.",
      },
      badge: { tr: "Normalizasyon", en: "Sanitization" },
    },
    {
      step: "05",
      title: { tr: "Mükerrersiz CSV & BI/ERP Zaman Serisi Teslimi", en: "Deduplicated CSV & BI/ERP Time-Series Export" },
      desc: {
        tr: "Yalnızca gerçek fiyat kırılım noktaları (date|priceNumber) saklanır; kategori bazlı klasörlenmiş UTF-8 CSV dosyaları doğrudan ERP, repricing veya BI araçlarına aktarılır.",
        en: "Only true price-change events (date|priceNumber) are retained, exporting category-organized UTF-8 CSV time-series ready for ERP, repricing, or BI systems.",
      },
      badge: { tr: "Teslimat", en: "Delivery" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "DOM’da Bulunmayan HTML5 Canvas Grafik Verisini Kırmadan Okuma",
        en: "Extracting Historical Price Series Locked Inside HTML5 Canvas",
      },
      subtitle: {
        tr: "CANVAS MÜHENDİSLİĞİ · COARSE-TO-FINE MOUSE SWEEP",
        en: "CANVAS ENGINEERING · COARSE-TO-FINE MOUSE SWEEP",
      },
      problem: {
        tr: "Fiyat karşılaştırma platformları 1 yıllık geçmiş fiyat verisini düz HTML tablosu veya açık JSON yerine doğrudan HTML5 <canvas> elemanı içine çiziyor; klasik HTTP scraper’lar bu veriyi hiç göremiyordu.",
        en: "Price comparison platforms render 365-day historical price series directly inside HTML5 <canvas> elements rather than plain DOM tables, leaving traditional HTTP scrapers completely blind.",
      },
      solution: {
        tr: "Canvas üzerine sentetik MouseEvent('mousemove') akışı gönderen iki aşamalı bir tarayıcı geliştirildi: Kaba tarama boş kenar piksellerini hızla atlayıp aktif grafiği (firstValidX → lastValidX) kilitler, ince tarama ise aktif aralığı 1px adımlarla okuyup canlı tooltip DOM’undan tarih ve fiyatı ayrıştırır.",
        en: "Engineered a two-pass synthetic MouseEvent('mousemove') scanner: the coarse pass skips empty canvas padding to lock onto active data bounds (firstValidX → lastValidX), and the fine pass sweeps 1px-by-1px while reading live tooltip DOM nodes.",
      },
      impact: {
        tr: "Normalde erişilemeyen 365 günlük fiyat trendleri sıfır kayıpla makine-okunur sayısal zaman serilerine dönüştürüldü; tarama süresi boş alanların elenmesiyle dramatik biçimde kısaldı.",
        en: "Unlocked previously inaccessible 365-day price curves into machine-readable numeric time-series while slashing per-product scan time by skipping dead margins.",
      },
    },
    {
      title: {
        tr: "Binlerce Piksellik Ham Okumadan Sıfır Gürültülü Fiyat Kırılımı Üretme",
        en: "Compressing Thousands of Pixel Reads Into Clean Price-Change Events",
      },
      subtitle: {
        tr: "VERİ HİJYENİ · 10-ADIM STABİLİTE & DEDUPLICATION",
        en: "DATA HYGIENE · 10-STEP STABILITY & DEDUPLICATION",
      },
      problem: {
        tr: "Bir grafik üzerinde 1.000+ piksel tarandığında aynı tarih ve fiyat onlarca kez tekrarlanıyor, geçiş piksellerinde ise anlık boş veya yarım tooltip okumaları veri setini kirletiyordu.",
        en: "Sweeping 1,000+ pixels across a chart repeats identical date/price tuples dozens of times and occasionally captures half-rendered transition tooltips that corrupt analytics.",
      },
      solution: {
        tr: "Chrome MV3 uzantısında aynı (tarih + fiyat) değerinin en az 10 ardışık pikselde sabit kalmasını zorunlu kılan uniqueStable kuralı, toplu botta ise date|priceNumber anahtarlı tekilleştirme ve Türkçe ondalık normalizasyonu uygulandı.",
        en: "Implemented a 10-pixel consecutive stability lock (uniqueStable) in the Chrome MV3 extension alongside date|priceNumber deduplication and strict Turkish decimal normalization in the batch bot.",
      },
      impact: {
        tr: "Ürün başına binlerce ham piksel okuması 30–60 satırlık tertemiz, sıfır mükerrer ve doğrudan Excel/SQL/BI’a beslenebilir fiyat kırılım tablosuna indirgendi.",
        en: "Reduced thousands of noisy pixel samples per product into 30–60 crystal-clear, zero-duplicate price-change rows ready for Excel, SQL, or BI ingestion.",
      },
    },
    {
      title: {
        tr: "4.395+ Kategoride Çift Modlu Operasyon: Toplu Bot + Anlık Uzantı",
        en: "Dual-Mode Operation Across 4,395+ Categories: Batch Bot + Live Extension",
      },
      subtitle: {
        tr: "OPERASYONEL ESNEKLİK · NODE.JS PLAYWRIGHT & CHROME MV3",
        en: "OPERATIONAL FLEXIBILITY · NODE.JS PLAYWRIGHT & CHROME MV3",
      },
      problem: {
        tr: "E-ticaret ekipleri bazen gecelik binlerce kategoriyi otomatik taramak isterken, bazen de rakibin tek bir yeni ürününü toplantı sırasında 10 saniyede analiz edip Excel’e indirmek istiyordu.",
        en: "E-commerce teams needed unattended overnight batch crawling across thousands of categories as well as instant 10-second ad-hoc price history exports during pricing meetings.",
      },
      solution: {
        tr: "Aynı Canvas çözümleme mantığı hem Node.js + Playwright tabanlı otonom toplu bota (Urlbot.mjs + akakce_bot.mjs) hem de sunucu gerektirmeyen Manifest V3 Chrome/Edge eklentisine (content.js + popup.js) paketlendi.",
        en: "Packaged the identical Canvas extraction core into both an unattended Node.js + Playwright batch pipeline (Urlbot.mjs + akakce_bot.mjs) and a zero-server Manifest V3 Chrome/Edge extension.",
      },
      impact: {
        tr: "4.395+ kategori klasöründe doğrulanmış yüksek ölçekli toplu üretim ve analistler için sıfır kurulumlu tek tık tarayıcı aracı tek mimaride birleşti.",
        en: "Delivered verified large-scale batch extraction across 4,395+ category folders alongside a zero-setup one-click browser tool for pricing analysts.",
      },
    },
  ],
};

export const B2B_ISTIHBARAT_ENGINEERING_DATA: EngineeringCaseStudyData = {
  metrics: [
    {
      value: "9 Araç",
      label: { tr: "Deterministik AI Agent Katmanı", en: "Deterministic AI Agent Tools" },
      subtext: { tr: "Durum makineli FastAPI orkestrasyonu", en: "State-machine FastAPI orchestration" },
      icon: Cpu,
      color: "red",
    },
    {
      value: "0–100",
      label: { tr: "5-Sinyalli Varlık Doğrulama", en: "5-Signal Entity Verification" },
      subtext: { tr: "≥80 HIGH · Kanıta dayalı güven skoru", en: "≥80 HIGH · Explainable provenance score" },
      icon: ShieldCheck,
      color: "emerald",
    },
    {
      value: "4-Tier",
      label: { tr: "Kredi Koruyan Şelale Motoru", en: "Credit-Saving Waterfall Engine" },
      subtext: { tr: "SQLite + Site/KVKK + DNS/MX + API", en: "SQLite + Site/KVKK + DNS/MX + API" },
      icon: Database,
      color: "blue",
    },
    {
      value: "NFKC",
      label: { tr: "Unicode Biyografi Çözücü", en: "Unicode Bio Decoder" },
      subtext: { tr: "Süslü/gizli fontları ASCII’ye normalizasyon", en: "Decodes obfuscated fonts to clean ASCII" },
      icon: Sparkles,
      color: "purple",
    },
    {
      value: "9 Suite",
      label: { tr: "Otomatik Pytest Kapsamı", en: "Automated Pytest Coverage" },
      subtext: { tr: "E.164 telefon, state machine, SSRF & Excel", en: "E.164 phone, state machine, SSRF & Excel" },
      icon: Zap,
      color: "amber",
    },
  ],
  architectureSteps: [
    {
      step: "01",
      title: { tr: "Çok Kanallı Keşif (Pazaryeri + TikTok + KOBİ)", en: "Multi-Channel Discovery (Marketplace + TikTok + SMB)" },
      desc: {
        tr: "Source Adapter katmanı pazaryerlerinden yalnızca kurumsal satıcı kimliklerini keşfeder; paralel Playwright worker’ları HTTP/SOCKS5 proxy rotasyonuyla niş TikTok iş profillerini tarar.",
        en: "Source Adapters discover merchant entities cleanly from marketplaces while parallel Playwright workers with HTTP/SOCKS5 proxy rotation scan niche business profiles on TikTok.",
      },
      badge: { tr: "Keşif Katmanı", en: "Discovery" },
    },
    {
      step: "02",
      title: { tr: "Kredi Koruyan Şelale (Waterfall) Zenginleştirme", en: "Credit-Saving Waterfall Enrichment" },
      desc: {
        tr: "Önce yerel SQLite önbelleği (intel.db) ve SSRF-güvenli resmi site /iletisim + KVKK + KEP/MERSİS tarayıcısı çalışır; gereksiz üçüncü taraf API kredisi tüketilmez.",
        en: "Queries local SQLite cache (intel.db) and SSRF-safe official /contact + KVKK + KEP/MERSIS crawlers first, eliminating redundant paid API credit burn.",
      },
      badge: { tr: "Waterfall", en: "Waterfall" },
    },
    {
      step: "03",
      title: { tr: "Canlı DNS / MX / SPF / DMARC & KOBİ Radarı", en: "Live DNS / MX / SPF / DMARC & SMB Tech Radar" },
      desc: {
        tr: "Kurumsal alan adlarının e-posta altyapısı (Microsoft 365, Google Workspace, Proofpoint, Trend Micro) ve CMS/satış açıkları (WooCommerce, Ticimax, ikas, PDF katalog, SSL) denetlenir.",
        en: "Audits corporate mail security (Microsoft 365, Google Workspace, Proofpoint, Trend Micro) alongside CMS and digital sales gaps (WooCommerce, Ticimax, ikas, PDF catalogs, SSL).",
      },
      badge: { tr: "Altyapı Denetimi", en: "Infra Audit" },
    },
    {
      step: "04",
      title: { tr: "5-Sinyalli Varlık Doğrulama, E.164 & NFKC", en: "5-Signal Entity Verification, E.164 & NFKC" },
      desc: {
        tr: "Marka (+35), geri link (+30), kategori (+15), şehir (+10) ve A.Ş./Ltd. unvan (+10) sinyalleriyle 0–100 güven skoru hesaplanır; telefonlar E.164’e, süslü biyografi mailleri NFKC ile ASCII’ye çevrilir.",
        en: "Computes 0–100 confidence scores across Brand (+35), Backlink (+30), Category (+15), City (+10), and Legal Suffix (+10); normalizes phones to E.164 and obfuscated emails via Unicode NFKC.",
      },
      badge: { tr: "Doğrulama", en: "Verification" },
    },
    {
      step: "05",
      title: { tr: "Tekilleştirilmiş PostgreSQL/SQLite & OpenPyXL Teslimi", en: "Deduplicated PostgreSQL/SQLite & OpenPyXL Export" },
      desc: {
        tr: "Bileşik anahtarlar ve UNIQUE(email) kısıtıyla sıfır mükerrer sağlanır; verified_public ile aday kalıplar ayrılarak otomatik filtreli, donuk başlıklı profesyonel .xlsx raporları üretilir.",
        en: "Composite keys and UNIQUE(email) constraints ensure zero duplicates; verified_public records are strictly separated from pattern candidates and exported to styled .xlsx spreadsheets.",
      },
      badge: { tr: "CRM Çıktısı", en: "CRM Export" },
    },
  ],
  warStories: [
    {
      title: {
        tr: "Gizlilik-Öncelikli Pazaryeri Mimarisi & 5-Sinyalli Varlık Eşleştirme",
        en: "Privacy-First Marketplace Architecture & 5-Signal Entity Resolution",
      },
      subtitle: {
        tr: "SELLER INTELLIGENCE AGENT · DETERMINISTIC SCORING",
        en: "SELLER INTELLIGENCE AGENT · DETERMINISTIC SCORING",
      },
      problem: {
        tr: "Pazaryerleri satıcı telefonlarını ve kurumsal e-postalarını kamuya açık sayfalarda yayınlamaz; gelişigüzel arama yapan botlar ise benzer isimli yanlış firmaları eşleştirerek hatalı B2B listeleri üretir.",
        en: "Marketplaces never expose corporate phones or emails on public store pages, while naive search scripts mismatch similarly named companies and poison B2B outreach lists.",
      },
      solution: {
        tr: "Pazaryeri yalnızca Source Adapter olarak ayrıştırıldı; resmi kurumsal sitelerden SSRF-güvenli toplanan veriler 5 ağırlıklı sinyalle (Marka 35, Mağaza Geri Linki 30, Kategori 15, Şehir 10, A.Ş./Ltd. Unvan 10) puanlandı ve yalnız ≥80 HIGH kayıtlar kanıt URL’siyle onaylandı.",
        en: "Decoupled the marketplace strictly as a Source Adapter, enriched leads solely via SSRF-safe public corporate pages, and scored every match across 5 deterministic signals (Brand 35, Backlink 30, Category 15, City 10, Legal Suffix 10) accepting only ≥80 HIGH provenance matches.",
      },
      impact: {
        tr: "Sıfır kişisel veri ihlali, %100 kanıtlanabilir kurumsal kaynak izi (evidence_type + source_url) ve 9 otomatik pytest paketiyle doğrulanmış üretim kalitesi.",
        en: "Zero private-data violations, 100% auditable provenance trails (evidence_type + source_url), and production reliability backed by 9 automated pytest suites.",
      },
    },
    {
      title: {
        tr: "Şelale (Waterfall) Önbellek & Canlı DNS/MX Denetimiyle API Maliyetini Sıfırlama",
        en: "Slashing API Spend via Waterfall Caching & Live DNS/MX Auditing",
      },
      subtitle: {
        tr: "B2B İSTİHBARAT MOTORU · WATERFALL & ZERO-HALLUCINATION",
        en: "B2B INTELLIGENCE ENGINE · WATERFALL & ZERO-HALLUCINATION",
      },
      problem: {
        tr: "Doğrudan Hunter.io veya Apollo.io gibi ücretli API’lere yüklenmek her taramada yüksek kredi yakıyor; dahası doğrulanmamış tahmin maillerine gönderim yapmak domain itibarını (bounce rate) bozuyordu.",
        en: "Calling paid enrichment APIs like Hunter.io or Apollo.io on every target burns credits rapidly, while sending outreach to unverified guessed emails damages sender domain reputation.",
      },
      solution: {
        tr: "Önce yerel SQLite önbelleği (intel.db), resmi site KVKK/künye/KEP/MERSİS taraması ve canlı DNS/MX/SPF/DMARC denetimini (Microsoft 365, Google Workspace, Proofpoint, Trend Micro) koşturan 4 katmanlı şelale motoru kuruldu; verified_public ile pattern_candidates kesin olarak ayrıldı.",
        en: "Architected a 4-tier waterfall checking local SQLite cache (intel.db), official KVKK/KEP/MERSIS site crawls, and live DNS/MX/SPF/DMARC audits before falling back to paid APIs, enforcing a hard separation between verified_public and pattern_candidates.",
      },
      impact: {
        tr: "Aynı domain/kişi için tekrar kredi harcaması sıfırlandı; canlı MX/SPF doğrulamasıyla yüksek teslimat oranlı ve halüsinasyonsuz B2B veri setleri üretildi.",
        en: "Eliminated repeat credit burn across domains and produced zero-hallucination, high-deliverability B2B datasets enriched with mail-security intelligence.",
      },
    },
    {
      title: {
        tr: "Unicode NFKC İle Gizlenmiş TikTok Biyografi E-Postalarını Çözme",
        en: "Decoding Obfuscated TikTok Business Bios via Unicode NFKC",
      },
      subtitle: {
        tr: "NİŞ KEŞİF MOTORU · PLAYWRIGHT WORKERS & SOCKS5 PROXY",
        en: "NICHE DISCOVERY ENGINE · PLAYWRIGHT WORKERS & SOCKS5 PROXY",
      },
      problem: {
        tr: "Sosyal medya içerik üreticileri ve niş markalar işbirliği e-postalarını standart regex’lerden kaçmak veya estetik görünüm için tam genişlikli/süslü Unicode karakterler (ｇｍａｉｌ.ｃｏｍ) ve görünmez zero-width boşluklarla yazıyordu.",
        en: "Niche brands and creators frequently format business collaboration emails using full-width/fancy Unicode fonts (ｇｍａｉｌ.ｃｏｍ) and invisible zero-width characters that evade standard regex extractors.",
      },
      solution: {
        tr: "extractor.py içinde zero-width karakter temizliği + Unicode NFKC normalizasyonu + dosya uzantısı filtresi (.png/.mp4 eleme) kuruldu; paralel Playwright worker’ları, HTTP/SOCKS5 proxy rotasyonu ve SQLite UNIQUE(email) tablosuyla hem Web Dashboard hem CLI olarak paketlendi.",
        en: "Built a sanitizer in extractor.py combining zero-width stripping, Unicode NFKC normalization, and media-extension filtering, paired with parallel Playwright workers, HTTP/SOCKS5 proxy rotation, and SQLite UNIQUE(email) deduplication across Web Dashboard and CLI.",
      },
      impact: {
        tr: "Klasik botların kaçırdığı gizlenmiş niş marka iletişimleri tek seferde yakalandı; çoklu taramalarda sıfır mükerrer kayıtla temiz CSV/Excel çıktısı elde edildi.",
        en: "Captured obfuscated niche brand contacts missed by standard scrapers while guaranteeing zero duplicate records across multi-session runs.",
      },
    },
    {
      title: {
        tr: "Çökme Toleranslı İş Durum Makinesi & 9 Tipli AI Agent Araç Arayüzü",
        en: "Crash-Resilient Job State Machine & 9-Tool AI Agent Interface",
      },
      subtitle: {
        tr: "OTONOM ORKESTRASYON · FASTAPI + SQLALCHEMY 2 + DOCKER",
        en: "AUTONOMOUS ORCHESTRATION · FASTAPI + SQLALCHEMY 2 + DOCKER",
      },
      problem: {
        tr: "Uzun süren yüzlerce satıcılık taramalarda ağ kopması veya rate-limit yaşandığında tek parça script’ler baştan başlıyor, harcanan zaman ve veriler kayboluyordu.",
        en: "Long-running scrapes across hundreds of merchants lost all progress whenever network hiccups or rate limits hit monolithic scripts.",
      },
      solution: {
        tr: "PENDING → DISCOVERING → ENRICHING → VERIFYING → EXPORTING → COMPLETED aşamalı idempotent durum makinesi ve AI ajanlarının pause_job/resume_job/export_job çağırabildiği 9 deterministik FastAPI aracı geliştirildi.",
        en: "Implemented an idempotent job state machine (PENDING → DISCOVERING → ENRICHING → VERIFYING → EXPORTING → COMPLETED) exposed through 9 typed FastAPI agent tools supporting safe pause_job, resume_job, and export_job.",
      },
      impact: {
        tr: "Yarıda kesilen işler tek satır veri veya emek kaybetmeden kaldığı satıcıdan devam edebiliyor; Docker ile tek komutta üretim ortamına alınıyor.",
        en: "Interrupted jobs resume cleanly from the exact pending seller with zero duplicated rows and deploy to production in one Docker Compose command.",
      },
    },
  ],
};

interface Props {
  data: EngineeringCaseStudyData;
  locale?: Locale;
}

export function ProjectEngineeringCaseStudy({ data, locale = "tr" }: Props) {
  const isEn = locale === "en";

  return (
    <section className="space-y-12 sm:space-y-20 my-10 sm:my-16">
      {/* 1. Bento Metrics Flex Bar */}
      <div>
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red dark:bg-rose-500/10 dark:text-rose-400">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-jakarta text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground break-words">
              {isEn ? "Engineering Flex & Production Metrics" : "Mühendislik Başarısı & Üretim Metrikleri"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5 break-words">
              {isEn
                ? "Empirical benchmark numbers achieved in high-concurrency production."
                : "Canlı üretim ortamında kanıtlanmış somut performans ve ölçek rakamları."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {data.metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border/70 bg-card/40 p-4 sm:p-5 backdrop-blur-xs transition-all duration-300 hover:border-brand-red/40 hover:bg-card/70 hover:shadow-[0_0_25px_rgba(220,38,38,0.08)] ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red dark:bg-rose-500/10 dark:text-rose-400 group-hover:scale-110 transition-transform">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    METRIC #{idx + 1}
                  </span>
                </div>

                <div className="mt-3.5 sm:mt-5">
                  <div className="font-jakarta text-2xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground group-hover:text-brand-red transition-colors break-words leading-tight">
                    {m.value}
                  </div>
                  <h3 className="mt-1 font-semibold text-xs sm:text-sm text-foreground/90 leading-snug break-words">
                    {isEn ? m.label.en : m.label.tr}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs text-muted-foreground leading-relaxed break-words">
                    {isEn ? m.subtext.en : m.subtext.tr}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 2. Real-World Benchmark Proof & Hardware Profile (If Available) */}
      {data.benchmark && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl sm:rounded-3xl border border-brand-red/30 bg-gradient-to-b from-brand-red/[0.05] via-card/70 to-card/40 p-4 sm:p-6 md:p-10 backdrop-blur-md relative overflow-hidden shadow-xl dark:shadow-[0_0_50px_rgba(220,38,38,0.07)]"
        >
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-red/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 sm:space-y-8">
            {/* Benchmark Section Header */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/30 bg-brand-red/10 px-3 py-1 text-[11px] sm:text-xs font-bold text-brand-red dark:text-rose-400 uppercase tracking-widest mb-2 sm:mb-3">
                <Gauge className="w-3.5 h-3.5" />
                {isEn ? data.benchmark.badge.en : data.benchmark.badge.tr}
              </div>
              <h2 className="font-jakarta text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight break-words">
                {isEn ? data.benchmark.title.en : data.benchmark.title.tr}
              </h2>
              <p className="mt-2 text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl break-words">
                {isEn ? data.benchmark.context.en : data.benchmark.context.tr}
              </p>
            </div>

            {/* Terminal Proof Window */}
            <div className="rounded-xl sm:rounded-2xl border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 md:p-6 font-mono text-xs text-zinc-300 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-500/80" />
                  <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-500/80" />
                  <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-1 sm:ml-2 text-[10px] sm:text-[11px] text-zinc-400 font-sans font-medium">bash — node:sqlite</span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-emerald-400 tracking-wider uppercase font-semibold">Live Empirical Profiling</span>
              </div>
              <div className="space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs overflow-x-auto">
                {data.benchmark.terminalCommands.map((cmd, i) => (
                  <div key={i} className="flex items-start gap-2 whitespace-nowrap">
                    <span className="text-brand-red select-none font-bold">$</span>
                    <span className="text-zinc-200">{cmd}</span>
                  </div>
                ))}
                <div className="pt-2 text-zinc-400 border-t border-zinc-900/80">
                  <div className="text-emerald-400 font-bold">{data.benchmark.terminalOutputHeader}</div>
                  <div className="text-zinc-400 font-medium break-words">{isEn ? data.benchmark.datasetInfo.en : data.benchmark.datasetInfo.tr}</div>
                </div>
              </div>
            </div>

            {/* Benchmark Comparison Table */}
            <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-border/80 bg-card/70 backdrop-blur-sm -mx-1 sm:mx-0">
              <div className="sm:hidden flex items-center justify-end px-3 pt-2 text-[10px] font-mono text-muted-foreground">
                <span>← {isEn ? "Swipe to compare" : "Tablonun devamı için kaydırın"} →</span>
              </div>
              <table className="w-full text-left text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-border/70 bg-muted/50 font-jakarta text-foreground">
                    <th className="p-2.5 sm:p-4 md:p-5 font-bold whitespace-nowrap">{isEn ? "Metric" : "Metrik"}</th>
                    <th className="p-2.5 sm:p-4 md:p-5 font-bold text-rose-500 dark:text-rose-400 whitespace-nowrap">
                      {isEn ? "🐢 Legacy (JSON Parse + Array.filter())" : "🐢 Eski Yöntem (JSON Parse + Array.filter())"}
                    </th>
                    <th className="p-2.5 sm:p-4 md:p-5 font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      {isEn ? "🚀 Optimized (Indexed SQLite B-Tree)" : "🚀 Yeni Yöntem (İndeksli SQLite B-Tree)"}
                    </th>
                    <th className="p-2.5 sm:p-4 md:p-5 font-bold text-brand-red dark:text-rose-400 whitespace-nowrap">
                      {isEn ? "Difference / Empirical Gain" : "Fark / Kazanç"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {data.benchmark.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-muted/20 transition-colors">
                      <td className="p-2.5 sm:p-4 md:p-5 font-semibold text-foreground whitespace-nowrap">
                        {isEn ? row.metric.en : row.metric.tr}
                      </td>
                      <td className="p-2.5 sm:p-4 md:p-5 text-muted-foreground font-mono whitespace-nowrap">
                        {isEn ? row.legacy.en : row.legacy.tr}
                      </td>
                      <td className="p-2.5 sm:p-4 md:p-5 font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/[0.04] whitespace-nowrap">
                        {isEn ? row.optimized.en : row.optimized.tr}
                      </td>
                      <td className="p-2.5 sm:p-4 md:p-5 font-semibold whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand-red/30 bg-brand-red/10 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-bold text-brand-red dark:text-rose-400">
                          <TrendingUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          {isEn ? row.gain.en : row.gain.tr}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Deep Insight Takeaways */}
            <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
              <h3 className="font-jakarta text-base sm:text-lg md:text-xl font-bold text-foreground flex items-center gap-2 break-words">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-brand-red" />
                {isEn ? data.benchmark.takeawaysTitle.en : data.benchmark.takeawaysTitle.tr}
              </h3>
              <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2">
                {data.benchmark.takeaways.map((takeaway, tIdx) => (
                  <div
                    key={tIdx}
                    className="rounded-xl sm:rounded-2xl border border-border/80 bg-card/50 p-4 sm:p-6 backdrop-blur-xs hover:border-brand-red/30 transition-all space-y-2 sm:space-y-2.5"
                  >
                    <span className="font-mono text-[10px] sm:text-[11px] font-bold text-brand-red dark:text-rose-400 uppercase tracking-widest block">
                      {isEn ? takeaway.badge.en : takeaway.badge.tr}
                    </span>
                    <h4 className="font-jakarta font-bold text-foreground text-sm sm:text-base break-words">
                      {isEn ? takeaway.title.en : takeaway.title.tr}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed break-words">
                      {isEn ? takeaway.desc.en : takeaway.desc.tr}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 3. Interactive Architecture Flow */}
      <div>
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red dark:bg-rose-500/10 dark:text-rose-400">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-jakarta text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground break-words">
              {isEn ? "End-to-End System Architecture Flow" : "Uçtan Uca Sistem Mimarisi & Veri Hattı"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5 break-words">
              {isEn
                ? "From raw target DOMs to sub-50ms reactive delivery."
                : "Ham hedef kaynaklardan milisaniyelik reaktif sunuma kadar veri yolculuğu."}
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 relative">
          {data.architectureSteps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative rounded-2xl sm:rounded-3xl border border-border/70 bg-card/40 p-4 sm:p-5 lg:p-6 backdrop-blur-xs hover:border-brand-red/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                  <span className="font-mono text-xs font-bold text-brand-red dark:text-rose-400 shrink-0">
                    STEP {step.step}
                  </span>
                  <span className="rounded-full bg-foreground/5 px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground border border-border/50 truncate max-w-[130px]">
                    {isEn ? step.badge.en : step.badge.tr}
                  </span>
                </div>
                <h3 className="font-jakarta text-sm sm:text-base font-bold text-foreground break-words leading-snug">
                  {isEn ? step.title.en : step.title.tr}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground break-words">
                  {isEn ? step.desc.en : step.desc.tr}
                </p>
              </div>

              {idx < data.architectureSteps.length - 1 && (
                <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-border/80 bg-background shadow-md text-muted-foreground">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 4. Deep Engineering War Stories & Challenge Breakdowns */}
      <div>
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red dark:bg-rose-500/10 dark:text-rose-400">
            <Server className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-jakarta text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground break-words">
              {isEn ? "Deep Engineering Case Studies" : "Derinlemesine Mühendislik Vaka Analizleri"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5 break-words">
              {isEn
                ? "How architectural challenges were solved with algorithmic precision."
                : "Kritik mühendislik problemlerinin algoritma ve mimari düzeyde çözümü."}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2">
          {data.warStories.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl sm:rounded-3xl border border-border/70 bg-card/40 p-4 sm:p-6 md:p-8 backdrop-blur-xs transition-all hover:border-brand-red/30 hover:bg-card/60 flex flex-col justify-between space-y-4 sm:space-y-6"
            >
              <div>
                <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-red dark:text-rose-400 block break-words">
                  {isEn ? story.subtitle.en : story.subtitle.tr}
                </span>
                <h3 className="mt-1.5 sm:mt-2 font-jakarta text-base sm:text-xl font-bold text-foreground break-words leading-snug">
                  {isEn ? story.title.en : story.title.tr}
                </h3>

                <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-xs sm:text-sm">
                  <div className="rounded-xl sm:rounded-2xl bg-destructive/10 p-3.5 sm:p-4 border border-destructive/20 [overflow-wrap:anywhere]">
                    <p className="text-[11px] sm:text-xs font-bold text-destructive uppercase tracking-wider mb-1">
                      {isEn ? "The Critical Challenge" : "Kritik Problem & Zorluk"}
                    </p>
                    <p className="text-muted-foreground leading-relaxed break-words">
                      {isEn ? story.problem.en : story.problem.tr}
                    </p>
                  </div>

                  <div className="rounded-xl sm:rounded-2xl bg-brand-red/5 p-3.5 sm:p-4 border border-brand-red/20 [overflow-wrap:anywhere]">
                    <p className="text-[11px] sm:text-xs font-bold text-brand-red dark:text-rose-400 uppercase tracking-wider mb-1">
                      {isEn ? "Implemented Solution" : "Uygulanan Mimari Çözüm"}
                    </p>
                    <p className="text-muted-foreground leading-relaxed break-words">
                      {isEn ? story.solution.en : story.solution.tr}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl sm:rounded-2xl bg-emerald-500/10 p-3.5 sm:p-4 border border-emerald-500/20 [overflow-wrap:anywhere]">
                <p className="text-[11px] sm:text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
                  {isEn ? "Verified Engineering Impact" : "Doğrulanmış Mühendislik Başarısı"}
                </p>
                <p className="text-xs sm:text-sm text-foreground font-medium leading-relaxed break-words">
                  {isEn ? story.impact.en : story.impact.tr}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
