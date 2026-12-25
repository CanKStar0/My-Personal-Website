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

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_SEO_MAP[slug];
  if (!project) return {};

  return createMetadata({
    title: project.seoTitle.en,
    description: project.seoDescription.en,
    path: `/en/projects/${slug}`,
    image: project.image.en,
    type: "article",
    locale: "en",
    keywords: project.keywords.en,
  });
}

export default async function EnglishProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const schemas = buildProjectDetailSchemas(slug, "en");
  if (schemas.length === 0) return children;

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
