import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, Clock, HelpCircle, Info, Lightbulb, AlertTriangle, Bookmark, CheckCircle2, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CodeBlock } from "@/components/code-block";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { ReadingProgress } from "@/components/reading-progress";
import { TableOfContents } from "@/components/table-of-contents";
import { slugify } from "@/lib/slug";
import { BlogContextualCTA } from "@/components/blog-contextual-cta";
import { ShareButtons } from "@/components/share-buttons";
import { RelatedPosts } from "@/components/related-posts";
import { formatBlogDate } from "@/lib/date";
import { blogPostBySlug } from "@/lib/blog";
import { blogPostEnBySlug, blogPostsEn } from "@/lib/blog-en";
import { createMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TrackedLink } from "@/components/tracked-link";

type Props = { params: Promise<{ slug: string }> };

function buildEnglishArticleKeywords(post: (typeof blogPostsEn)[number]): string[] {
  if (post.keywords && post.keywords.length > 0) return post.keywords;
  const slugWords = post.slug
    .split("-")
    .filter((word) => word.length > 2 && !/^(and|for|the|how|with|guide|what|2025|2026)$/.test(word));
  return Array.from(new Set([post.category, ...slugWords.slice(0, 6)]));
}

function estimateEnglishWordCount(post: (typeof blogPostsEn)[number]): number {
  const textParts = [
    post.title,
    post.description,
    post.directAnswer ?? "",
    ...(post.keyTakeaways ?? []),
    ...post.sections.flatMap((sec) => [sec.title, ...sec.paragraphs, ...(sec.items ?? [])]),
    ...(post.faqs ?? []).flatMap((f) => [f.question, f.answer]),
  ];
  return textParts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

export function generateStaticParams() {
  return blogPostsEn.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostEnBySlug[slug];
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/en/blog/${slug}`,
    type: "article",
    locale: "en",
    image: `/en/blog/${slug}/opengraph-image`,
  });
}

export default async function EnglishBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPostEnBySlug[slug];
  if (!post) {
    if (blogPostBySlug[slug]) {
      permanentRedirect(`/blog/${slug}`);
    }
    notFound();
  }

  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": ["BlogPosting", "TechArticle"],
      headline: post.title,
      description: post.description,
      abstract: post.directAnswer || post.description,
      image: [`${SITE_URL}/en/blog/${post.slug}/opengraph-image`],
      datePublished: post.publishedAt,
      dateModified: post.modifiedAt,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${SITE_URL}/en/blog/${post.slug}`,
      },
      inLanguage: "en",
      articleSection: post.category,
      wordCount: estimateEnglishWordCount(post),
      keywords: buildEnglishArticleKeywords(post),
      about: [{ "@type": "Thing", name: post.category }],
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/images/canpolat-kaya.jpg`,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Canpolat Kaya Tech & Automation",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/canpolat-kaya.jpg`,
        },
      },
      ...(post.sourcesCited && post.sourcesCited.length > 0
        ? {
            citation: post.sourcesCited.map((s) => ({
              "@type": "CreativeWork",
              name: s.name,
              url: s.url,
            })),
          }
        : {}),
    },
  ];

  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  const isHowTo = /guide|how|setup|step|tutorial/i.test(post.title) || /guide|tutorial/i.test(post.category);
  if (isHowTo && post.sections && post.sections.length > 1) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: post.title,
      description: post.description,
      step: post.sections.map((sec, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: sec.title,
        text: sec.paragraphs.join(" ") || sec.title,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <JsonLd data={schemas} />
      <Navbar />
      <main className="flex-1 bg-background px-4 sm:px-6 pb-20 pt-12 md:px-12 md:pt-20">
        <article className="mx-auto max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Blog", href: "/en/blog" },
              { label: post.title, href: `/en/blog/${post.slug}` },
            ]}
          />
          <header className="border-b border-border/60 pb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red dark:text-rose-400">
              {post.category}
            </p>
            <h1 className="mt-5 font-jakarta text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl md:leading-[1.15]">{post.title}</h1>
            <p className="mt-6 max-w-3xl text-lg font-light leading-8 text-muted-foreground">{post.description}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
              <div className="flex flex-wrap items-center gap-3">
                <time dateTime={post.publishedAt} className="font-medium text-foreground/80">
                  {formatBlogDate(post.publishedAt, "en")}
                </time>
                {post.modifiedAt && post.modifiedAt !== post.publishedAt && (
                  <>
                    <span aria-hidden="true">•</span>
                    <span className="text-xs text-brand-red dark:text-rose-400">
                      Updated: {formatBlogDate(post.modifiedAt, "en")}
                    </span>
                  </>
                )}
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {post.readingTime}
                </span>
              </div>
              <ShareButtons
                title={post.title}
                url={`${SITE_URL}/en/blog/${post.slug}`}
                locale="en"
              />
            </div>
          </header>

          {/* GEO / RAG BLUF Direct Answer Box */}
          {post.directAnswer && (
            <section
              aria-label="Direct Solution & Summary"
              className="my-10 rounded-3xl border border-brand-red/30 bg-brand-red/[0.03] p-6 md:p-8 backdrop-blur-xs dark:border-red-900/40 dark:bg-red-950/20"
            >
              <div className="flex items-center gap-2 text-brand-red dark:text-rose-400">
                <Bookmark className="h-5 w-5" />
                <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Summary & Direct Solution (TL;DR)</h2>
              </div>
              <p className="mt-3.5 text-base font-medium leading-relaxed text-foreground md:text-lg">
                {post.directAnswer}
              </p>
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <div className="mt-6 border-t border-brand-red/15 pt-5 dark:border-red-900/30">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Key Technical Takeaways:</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-foreground/90">
                    {post.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red dark:text-rose-400" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Sticky & Interactive Table of Contents */}
          <TableOfContents sections={post.sections} title="Table of Contents" />

          <div className="space-y-12 py-12">
            {post.sections.map((section) => (
              <section key={section.title} id={`sec-${slugify(section.title)}`}>
                <h2 className="scroll-mt-24 font-jakarta text-2xl font-bold text-foreground md:text-3xl">
                  {section.title}
                </h2>

                {section.callout && (
                  <div className="my-5 flex gap-3.5 rounded-2xl border border-brand-red/20 bg-brand-red/[0.03] p-4 text-sm text-foreground/90 dark:border-red-900/40 dark:bg-red-950/20">
                    {section.callout.type === "tip" && (
                      <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                    )}
                    {section.callout.type === "warning" && (
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    )}
                    {(!section.callout.type || section.callout.type === "info") && (
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    )}
                    <div>
                      {section.callout.title && (
                        <p className="font-semibold text-foreground">{section.callout.title}</p>
                      )}
                      <p className="mt-0.5 text-muted-foreground">{section.callout.text}</p>
                    </div>
                  </div>
                )}

                <div className="mt-4 space-y-4 text-base font-light leading-8 text-muted-foreground">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.codeSnippet && (
                  <CodeBlock
                    code={section.codeSnippet.code}
                    language={section.codeSnippet.language}
                    filename={section.codeSnippet.filename}
                  />
                )}

                {section.comparisonTable && (
                  <div className="my-6 overflow-x-auto rounded-2xl border border-border/70 bg-card/40">
                    <table className="w-full border-collapse text-left text-sm">
                      {section.comparisonTable.caption && (
                        <caption className="border-b border-border/60 bg-muted/30 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {section.comparisonTable.caption}
                        </caption>
                      )}
                      <thead>
                        <tr className="border-b border-border/60 bg-muted/40 text-foreground">
                          {section.comparisonTable.headers.map((header) => (
                            <th key={header} scope="col" className="px-4 py-3 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/50 text-muted-foreground">
                        {section.comparisonTable.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-muted/20">
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 align-top ${cellIdx === 0 ? "font-medium text-foreground" : ""}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.items && (
                  <ul className="mt-5 space-y-2.5 border-l-2 border-brand-red/40 pl-5 text-muted-foreground">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Contextual In-Article Service CTA */}
          <BlogContextualCTA category={post.category} locale="en" />

          {/* Frequently Asked Questions (FAQ) */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="my-12 rounded-3xl border border-border/80 bg-card/40 p-6 md:p-8">
              <div className="flex items-center gap-2 text-brand-red dark:text-rose-400">
                <HelpCircle className="h-5 w-5" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Frequently Asked Questions</h3>
              </div>
              <div className="mt-6 space-y-6">
                {post.faqs.map((faq) => (
                  <div key={faq.question} className="border-b border-border/40 pb-5 last:border-0 last:pb-0">
                    <h4 className="font-jakarta text-lg font-bold text-foreground">{faq.question}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Authoritative Sources & Documentation */}
          {post.sourcesCited && post.sourcesCited.length > 0 && (
            <div className="my-10 rounded-3xl border border-border/80 bg-card/30 p-6 md:p-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <ExternalLink className="h-4 w-4 text-brand-red dark:text-rose-400" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">Verified Documentation & Sources</h3>
              </div>
              <ul className="mt-4 divide-y divide-border/40 text-sm">
                {post.sourcesCited.map((source, idx) => (
                  <li key={idx} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <span className="font-medium text-foreground">{source.name}</span>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline dark:text-rose-400"
                    >
                      Official Docs <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <aside className="rounded-3xl border border-brand-red/20 bg-brand-red/[0.04] p-7 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red dark:text-rose-400">
              Implementation support
            </p>
            <h2 className="mt-3 font-jakarta text-2xl font-bold text-foreground">
              Turn this topic into a working production system.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              If you need a battle-tested architecture and enterprise-grade implementation rather than a tutorial, explore the related service and technical cases.
            </p>
            <TrackedLink
              eventName="blog_to_service_click"
              eventParams={{ article: post.slug }}
              href={post.serviceHref}
              className="mt-6 inline-flex items-center gap-2 font-semibold text-foreground hover:text-brand-red"
            >
              {post.serviceAnchor} <ArrowRight className="h-4 w-4" />
            </TrackedLink>
          </aside>

          {/* Related Technical Articles & Prev/Next Navigation (Topic Cluster) */}
          <RelatedPosts
            currentSlug={post.slug}
            currentCategory={post.category}
            allPosts={blogPostsEn}
            locale="en"
          />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
