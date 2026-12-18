"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  getPublishableProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import { ProjectMockup } from "./ProjectMockup";
import { cn } from "@/lib/utils";

function ProjectCardVisual({ project }: { project: PortfolioProject }) {
  const prefersReducedMotion = useReducedMotion();
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const rawSlides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [{ src: project.image, caption: project.title }]
        : [];

  const slides = rawSlides.filter((s) => s.src && !failedSrcs[s.src]);

  const slideCount = slides.length;
  const safeIndex = slideCount > 0 ? activeSlide % slideCount : 0;

  useEffect(() => {
    if (slideCount <= 1 || isHovered || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 4500);
    return () => clearInterval(timer);
  }, [slideCount, isHovered, prefersReducedMotion]);

  if (slideCount === 0) {
    return (
      <div className="overflow-hidden border-b border-[#06162D]/10">
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <ProjectMockup project={project} className="rounded-none border-0" />
        </div>
      </div>
    );
  }

  const current = slides[safeIndex];

  const goPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % slideCount);
  };

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#06162D] border-b border-[#06162D]/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        key={current.src}
        src={current.src}
        alt={`${project.title} — ${current.caption}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        onError={() =>
          setFailedSrcs((prev) => ({ ...prev, [current.src]: true }))
        }
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {/* Top slide counter badge */}
      {slideCount > 1 && (
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-[#06162D]/80 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#E6F7FF] border border-[#8EDBFF]/25 backdrop-blur-md">
          {String(safeIndex + 1).padStart(2, "0")} / {String(slideCount).padStart(2, "0")}
        </span>
      )}

      {slideCount > 1 && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06162D]/85 via-[#06162D]/35 to-transparent"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous screenshot for ${project.title}`}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#06162D]/85 text-white border border-[#8EDBFF]/30 backdrop-blur-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all hover:bg-[#168BFF] hover:border-[#00D9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next screenshot for ${project.title}`}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#06162D]/85 text-white border border-[#8EDBFF]/30 backdrop-blur-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all hover:bg-[#168BFF] hover:border-[#00D9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3">
            <span className="truncate rounded-md bg-[#06162D]/80 px-2.5 py-1 font-mono text-[10px] text-[#E6F7FF] backdrop-blur-md">
              {current.caption}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {slides.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`View slide ${idx + 1} of ${slideCount}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveSlide(idx);
                  }}
                  className={cn(
                    "h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]",
                    idx === safeIndex
                      ? "w-5 bg-[#00D9FF]"
                      : "w-1.5 bg-white/55 hover:bg-white"
                  )}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function getProjectHref(project: PortfolioProject): {
  href: string;
  external: boolean;
  hostLabel?: string;
} {
  const raw = project.url?.trim() || "";
  if (raw) {
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      try {
        const host = new URL(raw).hostname.replace(/^www\./, "");
        return { href: raw, external: true, hostLabel: host };
      } catch {
        return { href: raw, external: true };
      }
    }
    if (raw.startsWith("/")) {
      return { href: raw, external: false };
    }
  }
  return { href: `/portfolio/${project.slug}`, external: false };
}

export function HomePortfolioShowcase({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<PortfolioCategory>("All");
  const prefersReducedMotion = useReducedMotion();

  const publishable = getPublishableProjects();
  const filtered = (
    selected === "All"
      ? publishable
      : publishable.filter((p) => p.category === selected)
  )
    .slice()
    .sort((a, b) => Number(a.isDemo) - Number(b.isDemo));

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
        {PORTFOLIO_CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(category)}
              className={cn(
                "relative rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]",
                active
                  ? "text-white"
                  : "bg-[#F3FBFF] text-[#06162D]/85 hover:bg-[#E6F7FF] hover:text-[#06162D]"
              )}
            >
              {active && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "portfolio-filter-active"}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-lg bg-[#06162D]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Elevated Project Cards Grid */}
      <motion.div layout={!prefersReducedMotion} className="grid gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => {
            const target = getProjectHref(project);
            return (
              <motion.article
                key={project.slug}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#06162D]/12 bg-white shadow-[0_8px_30px_-20px_rgba(6,22,45,0.22)] transition-all duration-300 hover:border-[#168BFF]/50 hover:-translate-y-1 hover:shadow-[0_24px_54px_-24px_rgba(6,22,45,0.28)]"
              >
                <ProjectCardVisual project={project} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#E6F7FF] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0B5FC7]">
                          {project.category}
                        </span>
                        {project.isDemo && (
                          <span className="rounded border border-[#06162D]/15 bg-[#F3FBFF] px-2 py-0.5 font-mono text-[10px] font-medium text-[#06162D]/65">
                            {project.demoLabel || "Demo Concept"}
                          </span>
                        )}
                      </div>
                      {!project.isDemo && target.hostLabel && (
                        <span className="font-mono text-[11px] text-[#06162D]/60 truncate max-w-[190px]">
                          {target.hostLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3.5 text-xl sm:text-[1.35rem] font-semibold text-[#06162D] group-hover:text-[#168BFF] transition-colors leading-snug">
                      <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                    </h3>

                    {project.result && (
                      <p className="mt-2.5 inline-flex items-center rounded-md bg-[#E6F7FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#0B5FC7]">
                        {project.result}
                      </p>
                    )}

                    <p className="mt-2.5 text-sm leading-relaxed text-[#06162D]/78">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#06162D]/10 bg-[#F3FBFF] px-2.5 py-1 text-[11px] font-medium text-[#06162D]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#06162D]/10 pt-4">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06162D] hover:text-[#168BFF] transition-colors"
                      >
                        View Case Study
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      {target.external && (
                        <a
                          href={target.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#06162D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#168BFF]"
                        >
                          Live Site
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
