"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/data/portfolio";
import { ProjectMockup } from "./ProjectMockup";
import { cn } from "@/lib/utils";

export function HomePortfolioShowcase({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<PortfolioCategory>("All");

  const filtered =
    selected === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selected);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {PORTFOLIO_CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                active
                  ? "bg-[#06162D] text-white shadow-[0_10px_25px_-10px_rgba(6,22,45,0.6)]"
                  : "bg-[#E6F7FF] text-[#06162D]/80 hover:bg-[#8EDBFF]/45 hover:text-[#06162D]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="grid gap-8 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#168BFF]/15 bg-white p-4 sm:p-5 shadow-[0_12px_36px_-18px_rgba(6,22,45,0.16)] transition-all duration-300 hover:border-[#00D9FF]/60 hover:shadow-[0_24px_54px_-20px_rgba(22,139,255,0.28)]"
          >
            <div className="overflow-hidden rounded-2xl">
              <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                <ProjectMockup project={project} />
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between pt-5 px-1">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#E6F7FF] px-3 py-1 text-xs font-semibold text-[#168BFF]">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#06162D]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#06162D]/70">
                    {project.demoLabel}
                  </span>
                </div>
                <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#06162D] group-hover:text-[#168BFF] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#06162D]/75">
                  {project.shortDescription}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#E6F7FF] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#F3FBFF] px-2 py-1 text-[11px] font-medium text-[#06162D]/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors shrink-0 ml-3"
                >
                  View Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
