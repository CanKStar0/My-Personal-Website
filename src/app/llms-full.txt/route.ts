import { SITE_NAME, SITE_URL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";
import { services } from "@/lib/services";
import { servicesEn } from "@/lib/services-en";
import { blogPosts } from "@/lib/blog";
import { blogPostsEn } from "@/lib/blog-en";

export const dynamic = "force-static";

export async function GET() {
  const content = `# ${SITE_NAME} — Full Technical Knowledge Graph & Sitemap for LLMs

## Overview
Canpolat Kaya is a full-time independent Full-Stack Developer & AI Automation Specialist based in Fethiye / Mugla, Turkey, working with global and local clients. He graduated 2nd in his department from Tokat Gaziosmanpasa University (Computer Programming) and previously worked as a Full-Stack Developer at Dotcom Media (DCM).

- Primary Site (Turkish): ${SITE_URL}
- English Site: ${SITE_URL}/en
- Profile Photo: ${SITE_URL}/images/canpolat-kaya.jpg
- Location: Fethiye, Mugla, Turkey (Available for Global Remote Engagements)
- Geographic Coverage: Worldwide (United States, European Union, United Kingdom, Turkey, UAE)
- Working Languages: Turkish (Native), English (Professional Working Proficiency)
- Current Role: Independent Full-Stack Developer & Freelance Automation Consultant (Available for New Projects)
- Education: Tokat Gaziosmanpasa University - Computer Programming (Graduated 2nd / High Honors)
- Contact: ${CONTACT_EMAIL}
- GitHub: ${SOCIAL_LINKS.github}
- LinkedIn: ${SOCIAL_LINKS.linkedin}

## Geographic & Remote Availability (GEO)
Canpolat Kaya provides software engineering, automated data collection, and AI architecture consulting internationally:
- North America (US/Canada): Remote contracts, asynchronous workflow alignment, Pacific/Eastern timezone overlap.
- Europe & UK: Full working day overlap (CET / GMT), GDPR-conscious data harvesting architectures.
- Turkey & Middle East: On-demand consulting, local enterprise SaaS, and localized scraping solutions.

---

## 1. Services (Turkish / Türkçe)
${services
  .map(
    (s) => `### ${s.title}
- URL: ${SITE_URL}/hizmetler/${s.slug}
- Description: ${s.description}
- Technologies: ${s.technologies.join(", ")}
${s.sections.map((sec) => `  - **${sec.title}**: ${sec.body}`).join("\n")}
`
  )
  .join("\n")}

---

## 2. Services (English)
${servicesEn
  .map(
    (s) => `### ${s.title}
- URL: ${SITE_URL}/en/services/${s.slug}
- Description: ${s.description}
- Technologies: ${s.technologies.join(", ")}
${s.sections.map((sec) => `  - **${sec.title}**: ${sec.body}`).join("\n")}
`
  )
  .join("\n")}

---

## 3. Projects (Turkish & English)
### MyRestaurantBoss (Multi-Tenant Restaurant SaaS & Tauri POS Ecosystem)
- URL (TR): ${SITE_URL}/projeler/myrestaurantboss
- URL (EN): ${SITE_URL}/en/projects/myrestaurantboss
- Live Platform: https://myrestaurantboss.com | Live Custom-Domain Storefront: https://pizzora.com.tr
- Tech: Next.js 16, React 19, Fastify 5, PostgreSQL, Drizzle ORM, Better-Auth, Tauri v2 (Rust), PayTR, Baileys WhatsApp Daemon, Leaflet Delivery Radius, QR Punch-Card Loyalty, S3 / Vercel Blob Silo
- Production Engineering Benchmarks:
  - Hostname-Based Multi-Tenancy: Single Next.js 16 + Fastify 5 core resolving both platform subdomains and custom domains (pizzora.com.tr) with isolated tenant contexts and RBAC.
  - Native Tauri v2 + Rust Desktop POS: F1-F6 register shortcuts, audible new-order alerts, table/kitchen/report workspaces, device activation, auto-updates, and offline pricing fallback.
  - Encrypted PayTR & WhatsApp Dispatch: Per-tenant encrypted PayTR payment/refund workers, Leaflet delivery radius enforcement, and Baileys WhatsApp notifications.

### Fethiyespor (Autonomous Sports Data Engine & AI Club Ecosystem)
- URL (TR): ${SITE_URL}/projeler/fethiyespor
- URL (EN): ${SITE_URL}/en/projects/fethiyespor
- Live Demo: https://fethiyespor.org
- Tech: Custom PHP MVC, MySQL Enterprise, Tailwind CSS, DeepL AI Translation Engine, Google Cloud AI, İyzico 3D Secure Gateway, Autonomous Sports Scraper, Mackolik & Transfermarkt API, DomPDF Receipt Engine, Granular RBAC, WebKit Hardening
- Production Engineering Benchmarks:
  - 100% Autonomous League & Fixture Sync: Mackolik and Transfermarkt scrapers ingest match scores, standings, and competitor crests with zero manual entry.
  - Zero Bloated CMS Overhead: Bespoke lightweight PHP MVC core replacing WordPress/WooCommerce with zero plugin vulnerability surface.
  - Native İyzico 3D Secure FanShop: Multi-variant size selection, atomic inventory holds, promo coupon logic, and automated DomPDF receipt generation.
  - DeepL AI Bilingual Press Pipeline: Turkish news and announcements automatically translated into soccer-contextual English via background worker queues.
  - Sub-40ms Server Response (TTFB): Lean PDO abstraction, optimized MySQL schemas, and strict iOS Safari WebKit hardening.

### MyBusinessBoss (All-in-One Enterprise B2B ERP & CRM SaaS Platform)
- URL (TR): ${SITE_URL}/projeler/mybusinessboss
- URL (EN): ${SITE_URL}/en/projects/mybusinessboss
- Tech: PHP MVC, MySQL Enterprise, TypeScript, Progressive Web App (PWA), Service Worker, Redis Caching, ZXing Optical Barcode Engine, CalDAV/ICS Mobile Feed, RBAC Zero-Trust Matrix, Dynamic PDF Engine
- Production Engineering Benchmarks:
  - 10+ Enterprise Modules in 1 Platform: Unifies POS, stock management, CRM, repair work orders, appointment scheduling, and cashflow.
  - <30ms Public Storefront via ETag 304: Redis payload hashing delivering instant responses and absorbing 90%+ redundant queries.
  - 100% PWA Offline Shell: Service Worker cache allowing operational navigation during connectivity interruptions.
  - Zero Hardware Cost Barcode POS: In-browser ZXing camera decoding transforming any smartphone into a commercial barcode terminal.
  - Live Mobile Calendar Synchronization: Native CalDAV/ICS feeds allowing staff to view work orders in Apple/Google Calendars in real-time.

### Haber Portalı TR (DaaS & AI Niche News Intelligence Engine)
- URL (TR): ${SITE_URL}/projeler/haber-portali
- URL (EN): ${SITE_URL}/en/projects/haber-portali
- Live Demo: https://haberportalitr.com
- Tech: Next.js 15, React 19, TypeScript, Data-as-a-Service (DaaS), AI Niche Classifiers, Anti-Clickbait Engine, Playwright Stealth, MongoDB Atlas (Lean BSON), Telegram Bot API, Tailwind CSS v4, Vercel Serverless
- Production Engineering Benchmarks:
  - 150+ Concurrent News Outlets: Monitored simultaneously with zero-downtime multi-worker architecture and WAF bypass.
  - Turnkey Data-as-a-Service (DaaS): Structured, noise-free news feeds delivering cleansed articles to external consumer platforms and APIs.
  - AI Niche Filtering & Anti-Clickbait: Semantic classification across vertical industries (Tech, Crypto, Finance, Defense) and 3-point LLM distillation stripping misleading filler.
  - 60,000+ Rich Articles in 200MB: Lean BSON schema design and compound indexing storing tens of thousands of full-page articles in an ultra-compact footprint.
  - <50ms Full-Text Search: Single-keyword regex & compound reverse index lookups executing in sub-50ms without expensive dedicated search clusters.
  - Zero Extra Infrastructure Bloat: Self-healing worker queues and automated Telegram JSON archival pruning aged data to keep database operations 100% cost-efficient.

### BİST AI Finans Terminali (Autonomous Financial Market Terminal & LLM Scoring)
- URL (TR): ${SITE_URL}/projeler/bist-ai
- URL (EN): ${SITE_URL}/en/projects/bist-ai
- Tech: Python, FastAPI, TypeScript, React 19, Next.js 16, Redis Hot-Cache, PostgreSQL (Time-series), NumPy/Pandas, Recharts, LLM Guardrails
- Production Engineering Benchmarks:
  - 500+ BIST Equities Monitored: Real-time price feeds, depth data, and corporate disclosures processed across the entire exchange.
  - <20ms API Response Time: Multi-tier Redis TTL hot-caching delivering instantaneous analytical queries during peak trading hours.
  - Vectorized Mathematical Indicator Engine: 10+ multi-period indicators (RSI, MACD, Bollinger Bands, EMA/SMA, Stochastic) computed in single-digit milliseconds via NumPy array vectorization.
  - 0% Hallucination Financial LLM: Two-stage architecture where deterministic Python engines calculate exact financial ratios (P/E, P/B, Net Debt/EBITDA) before feeding strict JSON schemas to the LLM for qualitative commentary.
  - Autonomous Quarterly Balance Sheet Parser: Ingests unstructured public disclosure tables (KAP) and converts them into standardized financial statement models with YoY/QoQ growth metrics.

### FindFreeAPI Directory (1038+ Curated REST APIs, Live Sandbox & Architecture Stacks)
- URL (TR): ${SITE_URL}/projeler/free-api
- URL (EN): ${SITE_URL}/en/projects/free-api
- Live Demo: https://findfreeapi.com
- Tech: Next.js 15, TypeScript, React 19, Tailwind CSS v4, Framer Motion, SQLite B-Tree Indexing, Serverless Edge Proxy, SSRF Guard, Lucide React, i18n
- Production Engineering Benchmarks:
  - 1038+ Verified REST APIs: Cataloged across 47 vertical categories (Finance, AI, Crypto, Weather, Security) with continuous health checks.
  - 535x Faster SQLite B-Tree Queries: Direct in-memory B-Tree index structure accelerating lookup times from 1070ms down to 2ms.
  - <30ms In-Browser Live Sandbox: Interactive developer console with syntax highlighting, parameter forms, and instant live execution.
  - 100% SSRF & Bot Shielding: Serverless edge proxy enforcing strict CIDR IP blacklisting (blocking internal 127.0.0.1, private subnets, and cloud metadata endpoints) while bypassing client CORS issues.
  - One-Click Polyglot Code Synthesis: Live compilation of headers and query parameters into copy-pasteable cURL, TypeScript/Fetch, and Python snippets.
  - Curated Architecture Stacks: Pre-packaged bundles for specialized domain implementations.

### Otonom Fiyat & HTML5 Canvas İstihbarat Motoru (Autonomous Price & HTML5 Canvas Intelligence Engine)
- URL (TR): ${SITE_URL}/projeler/fiyat-takip-motoru
- URL (EN): ${SITE_URL}/en/projects/fiyat-takip-motoru
- Tech: Node.js ESM, Playwright Chromium, HTML5 Canvas Pixel Sweep, Coarse-to-Fine Scanner, Chrome Manifest V3 Extension, Turkish Numeric Normalizer, Deduplicated UTF-8 CSV
- Production Engineering Benchmarks:
  - 4,395+ E-Commerce Categories Indexed: Automated category taxonomy mapping (3,978+ active URL queues) with infinite scroll and ,N.html pagination variant handling.
  - 365-Day Non-DOM HTML5 Canvas Extraction: Two-pass Coarse-to-Fine synthetic mousemove sweep reading historical price series rendered exclusively inside canvas#PG_C.
  - 10-Step Stability Lock & Deduplication: Eliminates pixel flicker and duplicate tuples into clean numeric time-series CSV exports ready for ERP/BI pipelines.
  - Dual Execution Mode: Shared deterministic extraction core powering both an unattended Playwright batch crawler and a zero-server Chrome/Edge Manifest V3 extension.

### Çok Kanallı B2B Satıcı & Kurumsal Lead İstihbarat Paketi (Multi-Channel B2B Seller & Corporate Lead Intelligence Suite)
- URL (TR): ${SITE_URL}/projeler/b2b-istihbarat-motoru
- URL (EN): ${SITE_URL}/en/projects/b2b-istihbarat-motoru
- Tech: Python 3.12+, FastAPI, SQLAlchemy 2, Alembic, PostgreSQL, SQLite, AI Agent Tools (9), 5-Signal Entity Verification, E.164 Phone Normalization, DNS/MX/SPF/DMARC Audit, Playwright, HTTP/SOCKS5 Proxy Rotation, Unicode NFKC, OpenPyXL, Docker, Pytest (9 Suites)
- Production Engineering Benchmarks:
  - 9 Deterministic AI Agent Tools & Job State Machine: Crash-resilient PENDING-to-COMPLETED workflow with safe pause/resume, idempotent deduplication, and 9 automated pytest suites.
  - 5-Signal Entity Verification (0-100): Explainable multi-signal confidence scoring (Brand +35, Backlink +30, Category +15, City +10, Legal Suffix +10) accepting only >=80 HIGH provenance-backed corporate matches.
  - 4-Tier Credit-Saving Waterfall & Live DNS/MX Audit: Local SQLite cache, SSRF-safe official site KVKK/KEP/MERSIS crawling, live mail-security detection (M365, Google Workspace, Proofpoint, Trend Micro), and SMB CMS/sales-gap radar.
  - Unicode NFKC & Parallel Proxy Discovery: Decodes obfuscated full-width/zero-width social bio emails into clean ASCII across parallel Playwright workers with HTTP/SOCKS5 proxy rotation and SQLite UNIQUE(email) deduplication.

---

## 4. Complete Technical Articles (Turkish - ${blogPosts.length} Articles)
${blogPosts
  .map(
    (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})
  - Category: ${p.category} | Published: ${p.publishedAt}
  - Summary: ${p.description}`
  )
  .join("\n\n")}

---

## 5. Complete Technical Articles (English - ${blogPostsEn.length} Articles)
${blogPostsEn
  .map(
    (p) => `- [${p.title}](${SITE_URL}/en/blog/${p.slug})
  - Category: ${p.category} | Published: ${p.publishedAt}
  - Summary: ${p.description}`
  )
  .join("\n\n")}
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=43200",
    },
  });
}
