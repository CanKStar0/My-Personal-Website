import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import { buildProjectsCollectionSchemas } from "@/lib/projects-seo";

export const metadata: Metadata = createMetadata({
  title: "Yazılım Projeleri, Botlar ve Mühendislik Vaka Analizleri",
  description:
    "Multi-tenant SaaS, ERP/POS, otonom web scraping botları, B2B istihbarat motorları ve yapay zekâ otomasyon projelerini gerçek metriklerle inceleyin.",
  path: "/projeler",
  keywords: [
    "yazılım portfolyo",
    "web scraping bot projeleri",
    "b2b lead otomasyonu",
    "rakip fiyat takip botu",
    "multi-tenant saas mimarisi",
    "nextjs fastapi projeleri",
  ],
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={buildProjectsCollectionSchemas("tr")} />
      {children}
    </>
  );
}
