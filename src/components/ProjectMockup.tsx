import type { PortfolioProject } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Globe, Layers, ShoppingCart, Terminal } from "lucide-react";

export function ProjectMockup({
  project,
  className,
}: {
  project: PortfolioProject;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#06162D] border border-[#8EDBFF]/20 p-5 sm:p-6 flex flex-col justify-between",
        className
      )}
    >
      {/* Background mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#168BFF]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 left-8 h-40 w-40 rounded-full bg-[#00D9FF]/20 blur-3xl"
      />

      {/* Browser Chrome */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#8EDBFF]/15 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#8EDBFF]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#168BFF]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]" />
        </div>
        {project.isDemo && project.demoLabel && (
          <span className="rounded-full border border-[#00D9FF]/30 bg-[#0B2242]/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-[#8EDBFF]">
            {project.demoLabel}
          </span>
        )}
      </div>

      {/* Bespoke UI Wireframe Preview per theme */}
      <div className="relative z-10 my-auto py-4">
        {project.visualTheme === "saas-platform" && (
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#00D9FF]">
                <Terminal className="h-3 w-3 shrink-0" />
                <span>ENTERPRISE UI BLUEPRINT</span>
              </span>
              <div className="h-3 w-5/6 rounded-full bg-white/90" />
              <div className="h-2.5 w-2/3 rounded-full bg-[#8EDBFF]/60" />
              <div className="flex gap-2 pt-2">
                <div className="h-6 w-20 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF]" />
                <div className="h-6 w-16 rounded-full border border-[#8EDBFF]/40" />
              </div>
            </div>
            <div className="col-span-5 rounded-xl border border-[#00D9FF]/30 bg-[#0B2242]/80 p-3 flex flex-col justify-between">
              <div className="h-14 rounded-lg bg-gradient-to-br from-[#168BFF]/35 via-[#00D9FF]/20 to-transparent border border-[#8EDBFF]/20" />
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#8EDBFF]/50" />
            </div>
          </div>
        )}

        {project.visualTheme === "commerce-grid" && (
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/85 p-2.5"
              >
                <div className="mb-2 flex h-16 items-center justify-center rounded-lg bg-gradient-to-br from-[#168BFF]/30 to-[#00D9FF]/15">
                  <ShoppingCart className="h-5 w-5 text-[#8EDBFF]/80" />
                </div>
                <div className="h-2 w-4/5 rounded-full bg-white/80" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#00D9FF]/80" />
              </div>
            ))}
          </div>
        )}

        {project.visualTheme === "shopify-lookbook" && (
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-5 rounded-xl border border-[#00D9FF]/30 bg-gradient-to-b from-[#168BFF]/30 to-[#0B2242] p-3 flex flex-col justify-end h-28">
              <div className="h-2 w-3/4 rounded-full bg-white/90" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#00D9FF]" />
            </div>
            <div className="col-span-7 space-y-2">
              <div className="h-12 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/85 p-2.5 flex items-center justify-between gap-2">
                <div className="space-y-1.5 w-2/3">
                  <div className="h-2 w-3/4 rounded-full bg-[#8EDBFF]" />
                  <div className="h-1.5 w-1/2 rounded-full bg-white/40" />
                </div>
                <span className="h-6 w-6 rounded-lg bg-[#168BFF]/40 flex items-center justify-center shrink-0">
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
                </span>
              </div>
              <div className="h-14 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/85 p-2.5 flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-[#00D9FF]/25 shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-2 w-2/3 rounded-full bg-white/80" />
                  <div className="h-1.5 w-1/2 rounded-full bg-[#8EDBFF]/50" />
                </div>
              </div>
            </div>
          </div>
        )}

        {project.visualTheme === "editorial-wp" && (
          <div className="space-y-2.5 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/85 p-3.5">
            <div className="flex items-center gap-2 text-[10px] text-[#8EDBFF]">
              <Layers className="h-3.5 w-3.5 text-[#00D9FF] shrink-0" />
              <span>CMS &amp; ELEMENTOR SYSTEM</span>
            </div>
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-8 space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-white/85" />
                <div className="h-2 w-5/6 rounded-full bg-[#8EDBFF]/50" />
                <div className="h-2 w-2/3 rounded-full bg-[#8EDBFF]/30" />
              </div>
              <div className="col-span-4 h-16 rounded-lg bg-gradient-to-br from-[#168BFF]/35 to-[#00D9FF]/20 border border-[#00D9FF]/25" />
            </div>
          </div>
        )}

        {project.visualTheme === "analytics-hub" && (
          <div className="rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/85 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#8EDBFF]">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3 w-3 text-[#00D9FF] shrink-0" />
                <span>SEO &amp; GROWTH HUB</span>
              </span>
              <span className="font-mono text-[#00D9FF]">LIVE METRICS</span>
            </div>
            <div className="flex items-end gap-2 h-16">
              {[32, 48, 44, 62, 74, 68, 86, 94].map((v, i) => (
                <div
                  key={i}
                  style={{ height: `${v}%` }}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#168BFF] to-[#00D9FF]"
                />
              ))}
            </div>
          </div>
        )}

        {project.visualTheme === "b2b-portal" && (
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-4 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-2.5 space-y-2">
              <div className="h-2 w-3/4 rounded-full bg-[#00D9FF]" />
              <div className="h-1.5 w-full rounded-full bg-[#8EDBFF]/35" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#8EDBFF]/35" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#8EDBFF]/35" />
            </div>
            <div className="col-span-8 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-2.5 space-y-2">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between gap-2 rounded-lg bg-[#06162D]/80 px-2.5 py-2 border border-[#8EDBFF]/10"
                >
                  <div className="h-1.5 w-1/2 rounded-full bg-white/80" />
                  <span className="h-2 w-10 rounded-full bg-[#168BFF] shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Tag Strip — explicit gap to prevent run-together labels */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] text-[#8EDBFF]/85">
        <span className="rounded bg-white/5 px-2 py-0.5">{project.category}</span>
        <span className="font-mono text-[#00D9FF]">{project.technologies[0]}</span>
      </div>
    </div>
  );
}
