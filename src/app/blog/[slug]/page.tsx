import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";
import { CTASection } from "@/components/CTASection";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: `${article.title} | ${SITE_CONFIG.name}`,
      description: article.excerpt,
      url: `${SITE_CONFIG.url}/blog/${article.slug}`,
      publishedTime: article.publishedAt,
    },
    twitter: {
      title: `${article.title} | ${SITE_CONFIG.name}`,
      description: article.excerpt,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_CONFIG.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${SITE_CONFIG.url}/blog/${article.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article>
        {/* Header */}
        <header className="relative overflow-hidden bg-navy-mesh pt-32 pb-16 sm:pt-40 sm:pb-24 text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8EDBFF] hover:text-[#00D9FF] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog &amp; Insights
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-[#168BFF]/25 border border-[#00D9FF]/35 px-3.5 py-1 font-semibold text-[#00D9FF]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#8EDBFF]">
                <Calendar className="h-3.5 w-3.5 text-[#00D9FF]" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#8EDBFF]">
                <Clock className="h-3.5 w-3.5 text-[#00D9FF]" />
                {article.readTime}
              </span>
            </div>
            <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl leading-[1.12]">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              {article.excerpt}
            </p>
            <p className="text-xs font-medium text-[#8EDBFF]/75">
              By {article.author}
            </p>
          </div>
        </header>

        {/* Body */}
        <div className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#06162D]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-8 text-[#06162D]/80"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 rounded-2xl border border-[#168BFF]/15 bg-[#F3FBFF] p-6 text-sm sm:text-base text-[#06162D]/85">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#168BFF]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-8 border-t border-[#E6F7FF]">
              <Tag className="h-4 w-4 text-[#168BFF]" />
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#E6F7FF] px-3 py-1 text-xs font-medium text-[#06162D]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-[#F3FBFF] py-16 sm:py-20 border-t border-[#8EDBFF]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#06162D] mb-8">
            Related Articles
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group rounded-3xl border border-[#168BFF]/15 bg-white p-6 glow-border-hover flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <span className="rounded-full bg-[#E6F7FF] px-3 py-1 text-xs font-semibold text-[#168BFF]">
                    {rel.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#06162D] group-hover:text-[#168BFF] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-[#06162D]/75 line-clamp-3">{rel.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF]">
                  Read Article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
