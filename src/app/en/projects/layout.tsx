import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import { buildProjectsCollectionSchemas } from "@/lib/projects-seo";

export const metadata: Metadata = createMetadata({
  title: "Software Projects, Bots & Engineering Case Studies",
  description:
    "Explore production multi-tenant SaaS platforms, autonomous web scraping bots, B2B lead intelligence suites, and AI automation architectures with real benchmarks.",
  path: "/en/projects",
  locale: "en",
  keywords: [
    "software engineering portfolio",
    "web scraping bot projects",
    "b2b lead enrichment suite",
    "competitor price tracking bot",
    "multi-tenant saas architecture",
    "nextjs fastapi case studies",
  ],
});

export default function EnglishProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={buildProjectsCollectionSchemas("en")} />
      {children}
    </>
  );
}
