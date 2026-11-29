import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PROJECTS_METADATA: Record<string, { title: string; description: string; image: string; category: string }> = {
  "myrestaurantboss": {
    title: "MyRestaurantBoss - Multi-Tenant Restoran SaaS & Tauri POS Ekosistemi",
    description: "Hostname tabanlı multi-tenant restoran SaaS platformu (myrestaurantboss.com), özel domain vitrini (pizzora.com.tr), PayTR/WhatsApp otomasyonu ve Tauri v2 masaüstü kasa (POS) yazılımı.",
    image: "/images/myrestaurantboss-cover.png",
    category: "BusinessApplication",
  },
  "fethiyespor": {
    title: "Fethiyespor - Otonom Veri Motorlu & AI Destekli Kulüp Ekosistemi",
    description: "Mackolik ve Transfermarkt otonom veri senkronizasyonu, DeepL AI çeviri hattı ve İyzico entegreli resmi FanShop içeren kurumsal dijital platform.",
    image: "/images/fethiyespor-cover.png",
    category: "SportsApplication",
  },
  "mybusinessboss": {
    title: "MyBusinessBoss - All-in-One Kurumsal B2B ERP & CRM SaaS Platformu",
    description: "POS terminali, stok yönetimi, kamera barkod okuyucu, tamirhane servis iş emirleri, akıllı randevu ve nakit akışını tek çatı altında toplayan bulut ERP SaaS sistemi.",
    image: "/images/mybusinessboss-cover.png",
    category: "BusinessApplication",
  },
  "free-api": {
    title: "FindFreeAPI Directory - 1000+ Açık REST API & Canlı Sandbox Platformu",
    description: "1038+ doğrulanmış ücretsiz REST API, 47 dikey kategori, canlı terminal sandbox konsolu ve askeri düzeyde anti-scraping koruması sunan küresel geliştirici platformu.",
    image: "/images/freeapi-cover.png",
    category: "DeveloperApplication",
  },
  "haber-portali": {
    title: "Haber Portalı TR - DaaS & AI Niş Filtreleme Destekli Haber Motoru",
    description: "150+ kaynaktan otonom veri toplayan, yapay zekâ destekli niş filtreleme ve 3 maddelik özet sunan yüksek performanslı Data-as-a-Service (DaaS) platformu.",
    image: "/images/haber-cover-v2.png",
    category: "WebApplication",
  },
  "bist-ai": {
    title: "BIST AI - Finansal Veri Analiz Sistemi",
    description: "Finansal verileri doğrulama, önbellekleme ve analiz katmanlarıyla işleyen Borsa İstanbul analiz sistemi.",
    image: "/images/bist-ai-cover.png",
    category: "FinanceApplication",
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_METADATA[slug];

  if (!project) {
    return {
      title: "Proje Bulunamadı",
      description: "Aradığınız proje bulunamadı.",
    };
  }

  return createMetadata({ title: project.title, description: project.description, path: `/projeler/${slug}`, image: project.image, type: "article" });
}

export function generateStaticParams() {
  return Object.keys(PROJECTS_METADATA).map((slug) => ({ slug }));
}

export default async function ProjectLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS_METADATA[slug];
  if (!project) return children;

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": ["SoftwareApplication", "WebApplication"],
        name: project.title,
        description: project.description,
        url: `${SITE_URL}/projeler/${slug}`,
        image: `${SITE_URL}${project.image}`,
        applicationCategory: project.category,
        operatingSystem: "All / Web Browser",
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
        inLanguage: "tr-TR",
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projeler", item: `${SITE_URL}/projeler` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_URL}/projeler/${slug}` },
        ],
      }} />
      {children}
    </>
  );
}
