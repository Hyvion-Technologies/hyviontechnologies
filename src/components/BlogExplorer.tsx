"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, Sparkles } from "lucide-react";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/data/blog";
import { cn } from "@/lib/utils";

export function BlogExplorer() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const featuredArticle = BLOG_ARTICLES.find((a) => a.featured) || BLOG_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat = category === "All" || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="space-y-14">
      {/* Featured Article */}
      {category === "All" && !query.trim() && (
        <article className="group relative overflow-hidden rounded-[2rem] bg-[#06162D] p-7 sm:p-10 text-white border border-[#00D9FF]/25 shadow-[0_24px_70px_-20px_rgba(6,22,45,0.45)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-60" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#168BFF]/30 blur-3xl"
          />
          <div className="relative grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-3.5 py-1 text-xs font-semibold text-[#06162D]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Featured Insight
                </span>
                <span className="rounded-full border border-[#8EDBFF]/30 bg-[#0B2242] px-3 py-1 text-xs text-[#8EDBFF]">
                  {featuredArticle.category}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="hover:text-[#00D9FF] transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h2>
              <p className="text-base leading-relaxed text-[#8EDBFF]/85 max-w-2xl">
                {featuredArticle.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-5 text-xs text-[#8EDBFF]/75 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#00D9FF]" />
                  {featuredArticle.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#00D9FF]" />
                  {featuredArticle.readTime}
                </span>
                <span>{featuredArticle.author}</span>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#06162D] transition hover:bg-[#8EDBFF]"
              >
                Read Featured Article
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Search & Category Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-[#06162D] text-white"
                    : "bg-[#E6F7FF] text-[#06162D]/80 hover:bg-[#8EDBFF]/50"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#168BFF]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, topics, tags..."
            aria-label="Search blog articles"
            className="w-full rounded-full border border-[#168BFF]/25 bg-[#F3FBFF] py-2.5 pl-11 pr-4 text-sm text-[#06162D] placeholder:text-[#06162D]/50 focus:border-[#168BFF] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="rounded-3xl border border-[#168BFF]/20 bg-[#F3FBFF] p-12 text-center">
          <p className="text-lg font-semibold text-[#06162D]">No matching articles found.</p>
          <p className="mt-2 text-sm text-[#06162D]/70">
            Try clearing your search filter or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between rounded-3xl border border-[#168BFF]/15 bg-white p-6 shadow-sm glow-border-hover"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-[#E6F7FF] px-3 py-1 font-semibold text-[#168BFF]">
                    {article.category}
                  </span>
                  <span className="text-[#06162D]/60">{article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-[#06162D] group-hover:text-[#168BFF] transition-colors leading-snug">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="text-sm leading-relaxed text-[#06162D]/75">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6F7FF] flex items-center justify-between">
                <span className="text-xs text-[#06162D]/60">{article.publishedAt}</span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
