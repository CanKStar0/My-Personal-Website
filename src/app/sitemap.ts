import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { blogPostsEn } from "@/lib/blog-en";
import { services } from "@/lib/services";
import { servicesEn } from "@/lib/services-en";
import { SITE_CONTENT_UPDATED_AT, SITE_URL } from "@/lib/site";
import { alternatePathFor, getLocalizedPath } from "@/lib/i18n";
import { PROJECTS_SEO } from "@/lib/projects-seo";

function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : new URL(path, SITE_URL).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          tr: absoluteUrl("/"),
          en: absoluteUrl("/en"),
          "x-default": absoluteUrl("/"),
        },
      },
    },
    {
      url: absoluteUrl("/en"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          tr: absoluteUrl("/"),
          en: absoluteUrl("/en"),
          "x-default": absoluteUrl("/"),
        },
      },
    },
    {
      url: absoluteUrl("/hakkimda"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          tr: absoluteUrl("/hakkimda"),
          en: absoluteUrl("/en/about"),
          "x-default": absoluteUrl("/hakkimda"),
        },
      },
    },
    {
      url: absoluteUrl("/en/about"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          tr: absoluteUrl("/hakkimda"),
          en: absoluteUrl("/en/about"),
          "x-default": absoluteUrl("/hakkimda"),
        },
      },
    },
    {
      url: absoluteUrl("/hizmetler"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          tr: absoluteUrl("/hizmetler"),
          en: absoluteUrl("/en/services"),
          "x-default": absoluteUrl("/hizmetler"),
        },
      },
    },
    {
      url: absoluteUrl("/en/services"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          tr: absoluteUrl("/hizmetler"),
          en: absoluteUrl("/en/services"),
          "x-default": absoluteUrl("/hizmetler"),
        },
      },
    },
    {
      url: absoluteUrl("/projeler"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          tr: absoluteUrl("/projeler"),
          en: absoluteUrl("/en/projects"),
          "x-default": absoluteUrl("/projeler"),
        },
      },
    },
    {
      url: absoluteUrl("/en/projects"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          tr: absoluteUrl("/projeler"),
          en: absoluteUrl("/en/projects"),
          "x-default": absoluteUrl("/projeler"),
        },
      },
    },
    {
      url: absoluteUrl("/demolar"),
      lastModified: "2026-12-25",
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          tr: absoluteUrl("/demolar"),
          en: absoluteUrl("/en/demos"),
          "x-default": absoluteUrl("/demolar"),
        },
      },
    },
    {
      url: absoluteUrl("/en/demos"),
      lastModified: "2026-12-25",
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          tr: absoluteUrl("/demolar"),
          en: absoluteUrl("/en/demos"),
          "x-default": absoluteUrl("/demolar"),
        },
      },
    },
    {
      url: absoluteUrl("/demo/oto-filtre"),
      lastModified: "2026-12-25",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/blog"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          tr: absoluteUrl("/blog"),
          en: absoluteUrl("/en/blog"),
          "x-default": absoluteUrl("/blog"),
        },
      },
    },
    {
      url: absoluteUrl("/en/blog"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          tr: absoluteUrl("/blog"),
          en: absoluteUrl("/en/blog"),
          "x-default": absoluteUrl("/blog"),
        },
      },
    },
    {
      url: absoluteUrl("/iletisim"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          tr: absoluteUrl("/iletisim"),
          en: absoluteUrl("/en/contact"),
          "x-default": absoluteUrl("/iletisim"),
        },
      },
    },
    {
      url: absoluteUrl("/en/contact"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          tr: absoluteUrl("/iletisim"),
          en: absoluteUrl("/en/contact"),
          "x-default": absoluteUrl("/iletisim"),
        },
      },
    },
    {
      url: absoluteUrl("/gizlilik"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          tr: absoluteUrl("/gizlilik"),
          en: absoluteUrl("/en/privacy"),
          "x-default": absoluteUrl("/gizlilik"),
        },
      },
    },
    {
      url: absoluteUrl("/en/privacy"),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          tr: absoluteUrl("/gizlilik"),
          en: absoluteUrl("/en/privacy"),
          "x-default": absoluteUrl("/gizlilik"),
        },
      },
    },
  ];

  // Project items (auto-generated from SSOT src/lib/projects-seo.ts)
  const projectRoutes: MetadataRoute.Sitemap = PROJECTS_SEO.flatMap((project) => {
    const trUrl = absoluteUrl(`/projeler/${project.slug}`);
    const enUrl = absoluteUrl(`/en/projects/${project.slug}`);
    const alternates = {
      languages: {
        tr: trUrl,
        en: enUrl,
        "x-default": trUrl,
      },
    };
    return [
      {
        url: trUrl,
        lastModified: SITE_CONTENT_UPDATED_AT,
        changeFrequency: project.sitemapChangeFreq,
        priority: project.sitemapPriority,
        alternates,
      },
      {
        url: enUrl,
        lastModified: SITE_CONTENT_UPDATED_AT,
        changeFrequency: project.sitemapChangeFreq,
        priority: project.sitemapPriority,
        alternates,
      },
    ];
  });

  // Service items (TR & EN with reciprocal alternates)
  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => {
    const trPath = `/hizmetler/${s.slug}`;
    const enPath = getLocalizedPath(trPath, "en");
    return {
      url: absoluteUrl(trPath),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: {
        languages: {
          tr: absoluteUrl(trPath),
          en: absoluteUrl(enPath),
          "x-default": absoluteUrl(trPath),
        },
      },
    };
  });

  const serviceEnRoutes: MetadataRoute.Sitemap = servicesEn.map((s) => {
    const enPath = getLocalizedPath(`/hizmetler/${s.slug}`, "en");
    const trPath = `/hizmetler/${s.slug}`;
    return {
      url: absoluteUrl(enPath),
      lastModified: SITE_CONTENT_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: {
        languages: {
          tr: absoluteUrl(trPath),
          en: absoluteUrl(enPath),
          "x-default": absoluteUrl(trPath),
        },
      },
    };
  });

  // Turkish Blog Articles (with reciprocal alternates only when EN exists)
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const trPath = `/blog/${post.slug}`;
    const enPath = alternatePathFor(trPath);
    return {
      url: absoluteUrl(trPath),
      lastModified: post.modifiedAt || SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.75,
      ...(enPath
        ? {
            alternates: {
              languages: {
                tr: absoluteUrl(trPath),
                en: absoluteUrl(enPath),
                "x-default": absoluteUrl(trPath),
              },
            },
          }
        : {}),
    };
  });

  // English Blog Articles (with reciprocal alternates only when TR exists)
  const blogEnRoutes: MetadataRoute.Sitemap = blogPostsEn.map((post) => {
    const enPath = `/en/blog/${post.slug}`;
    const trPath = alternatePathFor(enPath);
    return {
      url: absoluteUrl(enPath),
      lastModified: post.modifiedAt || SITE_CONTENT_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.75,
      ...(trPath
        ? {
            alternates: {
              languages: {
                tr: absoluteUrl(trPath),
                en: absoluteUrl(enPath),
                "x-default": absoluteUrl(trPath),
              },
            },
          }
        : {}),
    };
  });

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...serviceRoutes,
    ...serviceEnRoutes,
    ...blogRoutes,
    ...blogEnRoutes,
  ];
}
