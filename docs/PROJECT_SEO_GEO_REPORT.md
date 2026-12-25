# Proje Portfolyosu SEO + GEO Yükseltme & Otomasyon Raporu

**Tarih:** 2026-12-25  
**Kapsam:** Tüm 8 Portfolyo Projesi (`TR + EN` = 16 Detay Sayfası + 2 Liste Sayfası + `sitemap.xml` + `llms.txt` / `llms-full.txt`)  
**Mimari Prensip:** Single Source of Truth (SSOT) — Yeni eklenen her projenin SEO ve GEO altyapısının otomatik üretilmesi

---

## 1. Neden Merkezi SSOT Mimarisine Geçildi?

Önceki yapıda bir proje eklendiğinde SEO/GEO bilgileri 8 farklı dosyaya (`projeler/[slug]/layout.tsx`, `en/projects/[slug]/layout.tsx`, `projeler/layout.tsx`, `en/projects/layout.tsx`, `i18n.ts`, `sitemap.ts`, `llms.txt`, `llms-full.txt`) ayrı ayrı elle yazılmak zorundaydı. Bu durum:
- Yeni proje eklenirken `sitemap.xml`, `hreflang`, `llms.txt` veya `JSON-LD` alanlarının unutulma riskini doğuruyordu.
- Proje liste sayfalarında (`CollectionPage` / `ItemList`) ve detay sayfalarında (`FAQPage`, `featureList`, `keywords`) zengin şema eksikleri vardı.
- Proje detay sayfaları ile 120+ teknik blog yazısı arasında sistematik iç link (Topic Cluster) bağı yoktu.

### Yeni Otomatik Akış (`src/lib/projects-seo.ts`)

Artık **`src/lib/projects-seo.ts`** dosyası tüm projelerin SEO & GEO veri sözleşmesinin **tek gerçek kaynağıdır (SSOT)**. Yeni bir proje için `PROJECTS_SEO` dizisine tek bir kayıt eklendiğinde aşağıdaki 9 sistem **sıfır ek müdahale ile otomatik güncellenir**:

1. **`/projeler/[slug]` Metadata & JSON-LD** (`src/app/projeler/[slug]/layout.tsx`): `generateStaticParams`, `canonical`, çift yönlü `hreflang`, OpenGraph, Twitter, `keywords` + `SoftwareApplication` + `BreadcrumbList` + `FAQPage` JSON-LD.
2. **`/en/projects/[slug]` Metadata & JSON-LD** (`src/app/en/projects/[slug]/layout.tsx`): İngilizce tam parite.
3. **`/projeler` ve `/en/projects` Koleksiyon Şeması** (`src/app/projeler/layout.tsx`, `src/app/en/projects/layout.tsx`): `CollectionPage` + `ItemList` + `BreadcrumbList` JSON-LD.
4. **Çift Dilli Rota Eşleştirici** (`src/lib/i18n.ts`): `PROJECT_ROUTE_PAIRS` ile otomatik TR ↔ EN dil geçişi.
5. **Dinamik Sitemap** (`src/app/sitemap.ts`): Tüm projelerin TR ve EN URL'leri + karşılıklı `alternates.languages` (`tr`, `en`, `x-default`).
6. **AI Görünürlük Özeti** (`src/app/llms.txt/route.ts`): ChatGPT, Perplexity, Claude ve Gemini botları için güncel proje listesi.
7. **Tam AI Bilgi Grafiği** (`src/app/llms-full.txt/route.ts`): Her projenin teknik yığını, alıntılanabilir özet cümlesi (`citationFact`), üretim metrikleri ve Q&A çiftleri.
8. **Sayfa İçi GEO Hızlı Cevap Kutusu & Görünür SSS Akordeonu** (`src/app/projeler/[slug]/page.tsx`): Hero hemen altında *Kimler İçin / Çözülen Problem / Somut Sonuç / Kısa Özet (TL;DR)* bloğu + sayfa altında `FAQPage` şemasıyla birebir eşleşen `<FAQAccordion>`.
9. **SEO Topic Cluster İç Linkleme** (`src/app/projeler/[slug]/page.tsx`): Her proje altında doğrulanmış 3'er adet *İlgili Teknik Rehberler* blog bağlantısı (istemci JS paketini şişirmeden, sıfır bloat ile).

---

## 2. Tüm 8 Proje İçin Uygulanan SEO + GEO Envanteri

| # | Slug | Schema Kategorisi | Ana SEO Odağı (TR / EN) | SSS Sayısı | Bağlı Teknik Rehberler (Topic Cluster) |
|---|---|---|---|---|---|
| 1 | `myrestaurantboss` | `BusinessApplication` | Multi-Tenant Restoran SaaS & Tauri Rust POS | 3 TR + 3 EN | Komisyon azaltma, Komisyonsuz POS mimarisi, WhatsApp AI sipariş |
| 2 | `fethiyespor` | `SportsApplication` | Otonom Spor Veri Motoru & İyzico FanShop | 3 TR + 3 EN | Özel yazılım vs SaaS, Dayanıklı scraping, Sepet terk azaltma |
| 3 | `mybusinessboss` | `BusinessApplication` | Kurumsal B2B ERP, CRM, POS & Servis SaaS | 3 TR + 3 EN | KOBİ otomasyonu, Özel yazılım vs SaaS, Kurumsal API entegrasyonu |
| 4 | `b2b-istihbarat-motoru` | `BusinessApplication` | B2B Satıcı & Kurumsal Lead İstihbarat Paketi | 3 TR + 3 EN | Scraping hukuk/KVKK, Dayanıklı scraping, Residential proxy rotasyonu |
| 5 | `fiyat-takip-motoru` | `BusinessApplication` | Rakip Fiyat & HTML5 Canvas Scraping Motoru | 3 TR + 3 EN | Rakip fiyat takip rehberi, Playwright SPA/scroll, Toplu ürün çekme |
| 6 | `free-api` | `DeveloperApplication` | 1038+ Ücretsiz REST API & Canlı Sandbox | 3 TR + 3 EN | Next.js Edge Runtime, API Key & Vault güvenliği, Kurumsal API |
| 7 | `haber-portali` | `WebApplication` | DaaS & AI Niş Filtreli Otonom Haber Motoru | 3 TR + 3 EN | Playwright Stealth, Data pipeline mimarisi, GEO SEO rehberi |
| 8 | `bist-ai` | `FinanceApplication` | 500+ Hisse İçin Deterministik AI Finans Terminali | 3 TR + 3 EN | FastAPI/Redis rate limiting, Halüsinasyon tespiti, Pydantic v2 JSON |

**Toplam Yeni Yapılandırılmış Veri & İçerik Kazancı:**
- **16 adet** optimize edilmiş `SoftwareApplication` şeması (`featureList`, `keywords`, `applicationSubCategory`, `softwareRequirements`, `sameAs`)
- **48 adet** arama niyetli SSS (`24 TR + 24 EN`) — hem görünür akordeon hem `FAQPage` JSON-LD
- **16 adet** GEO Hızlı Cevap / Alıntı Özeti (`8 TR + 8 EN`)
- **48 adet** doğrulanmış proje → blog iç linki (`24 TR + 24 EN`)
- **2 adet** `CollectionPage` + `ItemList` şeması (`/projeler` & `/en/projects`)

---

## 3. Yeni Proje Eklerken Otomatik SEO + GEO Kontrol Listesi

Bundan sonra yeni bir proje eklerken [PROJECT_CASE_STUDY_PLAYBOOK.md](../PROJECT_CASE_STUDY_PLAYBOOK.md) SOP'sindeki 5 adımı uygulamak yeterlidir:

1. **`src/lib/projects-seo.ts`** → `PROJECTS_SEO` dizisine 1 yeni `ProjectSeoEntry` objesi ekle *(SEO, GEO, JSON-LD, sitemap, i18n, llms.txt, llms-full.txt, GEO özeti, SSS ve blog linkleri otomatik devreye girer)*.
2. **`src/lib/translations.ts`** → `translations.projects` içine `<slug>Title` ve `<slug>Desc` ekle.
3. **`src/components/projects-section.tsx`** → `projects` dizisine yeni kartı ve `categories` etiketlerini (`saas` / `bots` / `data`) ekle.
4. **`src/components/project-engineering-case-study.tsx`** → `<SLUG>_ENGINEERING_DATA` (5 metrik, 5 mimari adım, 3-4 savaş hikâyesi) ekle.
5. **`src/app/projeler/[slug]/page.tsx`** → `PROJECTS_DATA` içine özellik görselleri, case study ve ilgili hizmet linklerini ekle.
6. **Doğrulama:** `npx eslint` + `npm run build` (`Exit Code 0`).

---

## 4. Doğrulama & Kalite Kapıları

- **Core Web Vitals Koruması:** İlgili blog rehberleri için 9.000 satırlık `blog.ts`/`blog-en.ts` istemci bileşenine import edilmedi; yalnızca kullanılan 21 rehberlik hafif `BLOG_GUIDE_CATALOG` haritası kullanıldı.
- **Bidirectional Hreflang & Canonical:** Her 8 projenin TR ve EN sayfaları karşılıklı `tr`, `en` ve `x-default` alternatif etiketleriyle eşleştirildi.
- **Sıfır Hayalet SSS Kuralı:** `FAQPage` JSON-LD içine basılan her soru-cevap, Google yönergelerine %100 uyumlu olarak sayfa içinde `<FAQAccordion>` bileşeniyle görünür biçimde sunulur.
