import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Layers, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { blogPosts } from "@/lib/blog";
import { createMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const POSTS_PER_PAGE = 30;

const PILLAR_GUIDES = [
  {
    href: "/blog/uretken-motor-optimizasyonu-geo-rehberi",
    badge: "GEO & AI SEO",
    title: "GEO SEO Rehberi: ChatGPT & AI Overviews Görünürlüğü",
  },
  {
    href: "/blog/web-scraping-nedir",
    badge: "Web Scraping",
    title: "Web Scraping Nedir? Mimari, Araçlar ve Veri Hatları",
  },
  {
    href: "/blog/next-js-nedir",
    badge: "Next.js 16",
    title: "Next.js Nedir? App Router, SSR, SEO ve React Farkları",
  },
  {
    href: "/blog/ozel-yazilim-mi-hazir-saas-mi-maliyet-karsilastirmasi",
    badge: "Özel Yazılım",
    title: "Özel Yazılım mı Hazır SaaS mı? Maliyet & ROI Karşılaştırması",
  },
] as const;

type Props = {
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page, category, q } = await searchParams;
  const hasFilter = Boolean(category?.trim() || q?.trim() || (page && page !== "1"));

  if (hasFilter) {
    const label = category?.trim() || (q?.trim() ? `"${q.trim()}"` : `Sayfa ${page}`);
    return {
      title: { absolute: `Blog — ${label} | ${SITE_NAME}` },
      description:
        "Özel yazılım geliştirme, GEO SEO, web scraping, yapay zekâ otomasyonu ve Next.js mimarisi üzerine teknik rehberler.",
      alternates: {
        canonical: `${SITE_URL}/blog`,
      },
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return createMetadata({
    title: "Yazılım ve Otomasyon Blogu",
    description:
      "Özel yazılım geliştirme, GEO SEO, web scraping, yapay zekâ otomasyonu, API ve Next.js mimarisi üzerine uygulamaya dönük teknik rehberler.",
    path: "/blog",
  });
}

export default async function BlogPage({ searchParams }: Props) {
  const { page: pageParam, category: categoryParam, q: queryParam } = await searchParams;
  const activeCategory = categoryParam?.trim() || "";
  const searchQuery = queryParam?.trim() || "";

  const categories = Array.from(new Set(blogPosts.map((post) => post.category))).slice(0, 10);

  const filteredPosts = blogPosts.filter((post) => {
    if (activeCategory && post.category !== activeCategory) return false;
    if (searchQuery) {
      const needle = searchQuery.toLocaleLowerCase("tr-TR");
      const haystack = `${post.title} ${post.description} ${post.category}`.toLocaleLowerCase("tr-TR");
      return haystack.includes(needle);
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const parsedPage = Number.parseInt(pageParam ?? "1", 10);
  const currentPage = Number.isNaN(parsedPage) ? 1 : Math.min(Math.max(parsedPage, 1), totalPages);
  const visiblePosts = filteredPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  const buildPageHref = (pageNumber: number, category = activeCategory, q = searchQuery) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (q) params.set("q", q);
    if (pageNumber > 1) params.set("page", String(pageNumber));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background px-4 sm:px-6 pb-20 pt-12 md:px-12 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Blog", href: "/blog" }]} />
          <header className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red dark:text-rose-400">Bilgi merkezi</p>
            <h1 className="mt-4 sm:mt-5 font-jakarta text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Teknik kararları anlaşılır ve uygulanabilir hale getiren notlar.
            </h1>
            <p className="mt-5 sm:mt-7 max-w-3xl text-base font-light leading-7 sm:leading-8 text-muted-foreground md:text-lg">
              Özel yazılım geliştirme, GEO SEO, web scraping, yapay zekâ ajanları ve Next.js üretim mimarisi üzerine saha deneyimine dayalı rehberler.
            </p>
          </header>

          {/* Featured Pillar Guides Hub */}
          {!activeCategory && !searchQuery && currentPage === 1 && (
            <section aria-labelledby="pillars-heading" className="mt-10 rounded-3xl border border-brand-red/20 bg-brand-red/[0.03] p-6 sm:p-8 dark:border-red-900/40 dark:bg-red-950/15">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-red dark:text-rose-400">
                  <Sparkles className="h-4 w-4" />
                  <h2 id="pillars-heading">Öne Çıkan Temel Rehberler (Pillar Hub)</h2>
                </div>
                <Link
                  href="/hizmetler/ozel-yazilim-gelistirme"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-brand-red"
                >
                  Özel Yazılım Hizmetleri <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PILLAR_GUIDES.map((pillar) => (
                  <Link
                    key={pillar.href}
                    href={pillar.href}
                    className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-background/80 p-4 transition-colors hover:border-brand-red/50"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red dark:text-rose-400">
                        {pillar.badge}
                      </span>
                      <p className="mt-2 font-jakarta text-sm font-bold leading-snug text-foreground group-hover:text-brand-red">
                        {pillar.title}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                      Rehberi Oku <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Category Filters & Search */}
          <section aria-label="Kategori filtreleri" className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/blog"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  !activeCategory
                    ? "border-brand-red bg-brand-red text-white"
                    : "border-border/70 bg-card/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                <Layers className="h-3.5 w-3.5" /> Tümü ({blogPosts.length})
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={buildPageHref(1, cat, "")}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeCategory === cat
                      ? "border-brand-red bg-brand-red text-white"
                      : "border-border/70 bg-card/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </div>
            <form action="/blog" method="get" className="flex items-center gap-2">
              {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
              <input
                type="search"
                name="q"
                defaultValue={searchQuery}
                placeholder="Yazılarda ara (GEO, scraping, Next.js)..."
                aria-label="Blog yazılarında ara"
                className="w-full rounded-full border border-border/70 bg-card/50 px-4 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-brand-red focus:outline-none md:w-64"
              />
              <button
                type="submit"
                className="rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition-opacity hover:opacity-90"
              >
                Ara
              </button>
            </form>
          </section>

          <section aria-labelledby="articles-heading" className="mt-10 grid gap-6 md:grid-cols-3">
            <h2 id="articles-heading" className="sr-only">
              {activeCategory ? `${activeCategory} yazıları` : "Son yazılar"}
            </h2>
            {visiblePosts.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-border/70 bg-card/40 p-10 text-center">
                <p className="text-base font-semibold text-foreground">Aramanızla eşleşen yazı bulunamadı.</p>
                <Link href="/blog" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red">
                  Tüm yazıları gör <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              visiblePosts.map((post) => (
                <article key={post.slug} className="flex h-full flex-col rounded-3xl border border-border/70 bg-card/40 p-5 sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red dark:text-rose-400">{post.category}</p>
                  <h3 className="mt-4 font-jakarta text-xl font-bold leading-tight text-foreground">
                    <Link href={`/blog/${post.slug}`} className="hover:text-brand-red">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">{post.description}</p>
                  <div className="mt-7 flex items-center justify-between border-t border-border/50 pt-5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTime}
                    </span>
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-brand-red">
                      Oku <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))
            )}
          </section>

          {/* Crawl-Friendly Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Blog sayfalaması" className="mt-14 flex flex-wrap items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={buildPageHref(currentPage - 1)}
                  className="rounded-full border border-border/70 px-4 py-2 text-xs font-semibold text-foreground hover:border-brand-red"
                >
                  ← Önceki
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNumber) => (
                <Link
                  key={pageNumber}
                  href={buildPageHref(pageNumber)}
                  aria-current={pageNumber === currentPage ? "page" : undefined}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    pageNumber === currentPage
                      ? "border-brand-red bg-brand-red text-white"
                      : "border-border/70 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {pageNumber}
                </Link>
              ))}
              {currentPage < totalPages && (
                <Link
                  href={buildPageHref(currentPage + 1)}
                  className="rounded-full border border-border/70 px-4 py-2 text-xs font-semibold text-foreground hover:border-brand-red"
                >
                  Sonraki →
                </Link>
              )}
            </nav>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
