import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { alternatePathFor } from "@/lib/i18n";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  locale?: "tr" | "en";
  alternatePath?: string;
  keywords?: string[];
};

function formatSeoTitle(rawTitle: string): string {
  const withBrand = `${rawTitle} | ${SITE_NAME}`;
  if (withBrand.length <= 68) return withBrand;
  if (rawTitle.length <= 68) return rawTitle;
  const colonIdx = rawTitle.indexOf(":");
  if (colonIdx > 18 && colonIdx <= 52) {
    const shortLead = `${rawTitle.slice(0, colonIdx).trim()} | ${SITE_NAME}`;
    if (shortLead.length <= 68) return shortLead;
  }
  const trimmed = rawTitle.slice(0, 65).replace(/\s+\S*$/, "").trim();
  return trimmed.length >= 25 ? trimmed : rawTitle.slice(0, 65).trim();
}

export function createMetadata({
  title,
  description,
  path,
  image = "/opengraph-image.jpg",
  type = "website",
  locale = "tr",
  alternatePath,
  keywords,
}: MetadataInput): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const resolvedAlternatePath = alternatePath ?? alternatePathFor(path);
  const alternateUrl = resolvedAlternatePath ? new URL(resolvedAlternatePath, SITE_URL).toString() : undefined;
  const trUrl = locale === "tr" ? url : alternateUrl;
  const enUrl = locale === "en" ? url : alternateUrl;
  const seoTitle = formatSeoTitle(title);

  return {
    title: { absolute: seoTitle },
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
      ...(trUrl && enUrl ? { languages: { tr: trUrl, en: enUrl, "x-default": trUrl } } : {}),
    },
    openGraph: {
      title: seoTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === "en" ? "en_US" : "tr_TR",
      alternateLocale: [locale === "en" ? "tr_TR" : "en_US"],
      type,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: [image],
    },
  };
}
