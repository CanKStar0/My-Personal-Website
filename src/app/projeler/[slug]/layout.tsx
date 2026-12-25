import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/seo";
import {
  PROJECT_SEO_MAP,
  PROJECT_SLUGS,
  buildProjectDetailSchemas,
} from "@/lib/projects-seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_SEO_MAP[slug];

  if (!project) {
    return {
      title: "Proje Bulunamadı",
      description: "Aradığınız proje bulunamadı.",
    };
  }

  return createMetadata({
    title: project.seoTitle.tr,
    description: project.seoDescription.tr,
    path: `/projeler/${slug}`,
    image: project.image.tr,
    type: "article",
    keywords: project.keywords.tr,
  });
}

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const schemas = buildProjectDetailSchemas(slug, "tr");
  if (schemas.length === 0) return children;

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
