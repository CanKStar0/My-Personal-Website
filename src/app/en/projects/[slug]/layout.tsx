import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const projects: Record<string, { title: string; description: string; image: string; category: string }> = {
  "myrestaurantboss": {
    title: "MyRestaurantBoss - Multi-Tenant Restaurant SaaS & Tauri POS Ecosystem",
    description: "Hostname-based multi-tenant restaurant SaaS platform (myrestaurantboss.com), custom-domain storefront (pizzora.com.tr), PayTR/WhatsApp automation, and Tauri v2 desktop POS software.",
    image: "/images/myrestaurantboss-cover-en.png",
    category: "BusinessApplication",
  },
  "fethiyespor": {
    title: "Fethiyespor - Autonomous Sports Data Engine & AI Club Platform",
    description: "Enterprise sports ecosystem featuring autonomous Mackolik/Transfermarkt sync, DeepL AI translation jobs, and an official İyzico FanShop.",
    image: "/images/fethiyespor-cover-en.png",
    category: "SportsApplication",
  },
  "mybusinessboss": {
    title: "MyBusinessBoss - All-in-One Enterprise B2B ERP & CRM SaaS Platform",
    description: "A high-performance cloud ERP & CRM SaaS platform unifying POS, multi-variant inventory, camera barcode scanner, repair work orders, smart calendar, and cashflow.",
    image: "/images/mybusinessboss-cover-en.png",
    category: "BusinessApplication",
  },
  "free-api": {
    title: "FindFreeAPI Directory - 1000+ Public REST APIs & Live Sandbox",
    description: "A global developer directory featuring 1038+ curated public REST APIs across 47 categories, live terminal sandbox playground, and edge anti-scraping shield.",
    image: "/images/freeapi-cover-en.png",
    category: "DeveloperApplication",
  },
  "haber-portali": {
    title: "Haber Portali TR - DaaS & AI Niche-Filtered News Intelligence Engine",
    description: "An autonomous news aggregation platform delivering AI niche filtering, 3-point bullet summaries, and scalable Data-as-a-Service (DaaS) streams.",
    image: "/images/haber-cover-v2-en.png",
    category: "WebApplication",
  },
  "bist-ai": {
    title: "BIST AI - Financial Data Analytics System",
    description: "A Borsa Istanbul analytics system combining validation, caching, backend, and data-processing layers.",
    image: "/images/bist-ai-cover-en.png",
    category: "FinanceApplication",
  },
  "fiyat-takip-motoru": {
    title: "Autonomous Price & HTML5 Canvas Intelligence Engine - Playwright Bot + Chrome MV3",
    description: "Playwright batch bot and Chrome Manifest V3 extension decoding 365-day HTML5 Canvas price charts across 4,395+ e-commerce categories via Coarse-to-Fine pixel sweeping.",
    image: "/images/fiyat-takip-motoru-cover-en.png",
    category: "BusinessApplication",
  },
  "b2b-istihbarat-motoru": {
    title: "Multi-Channel B2B Seller & Corporate Lead Intelligence Suite",
    description: "Marketplace Seller Intelligence Agent with 9 deterministic AI tools, 5-signal entity verification (0-100), credit-saving DNS/MX waterfall enrichment, and a Unicode NFKC TikTok niche discovery panel.",
    image: "/images/b2b-istihbarat-motoru-cover-en.png",
    category: "BusinessApplication",
  },
};

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return Object.keys(projects).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const project = projects[slug]; if (!project) return {};
  return createMetadata({ title: project.title, description: project.description, path: `/en/projects/${slug}`, image: project.image, type: "article", locale: "en" });
}

export default async function EnglishProjectLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params; const project = projects[slug]; if (!project) return children;
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        headline: project.title,
        description: project.description,
        url: `${SITE_URL}/en/projects/${slug}`,
        image: `${SITE_URL}${project.image}`,
        genre: project.category,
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
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Canpolat Kaya Tech & Automation",
          url: SITE_URL,
        },
        inLanguage: "en",
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/en/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_URL}/en/projects/${slug}` },
        ],
      }} />
      {children}
    </>
  );
}
