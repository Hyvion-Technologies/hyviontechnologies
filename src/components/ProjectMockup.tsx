import type { PortfolioProject } from "@/data/portfolio";
import { TechLogoBadge } from "./BrandIcons";
import { cn } from "@/lib/utils";
import { Check, Layers } from "lucide-react";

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
        "relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#06162D] border border-[#8EDBFF]/20 p-5 sm:p-6 flex flex-col justify-between text-white",
        className
      )}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[#8EDBFF]/15 pb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#8EDBFF]">
          <Layers className="h-3.5 w-3.5 text-[#00D9FF] shrink-0" />
          <span className="truncate">{project.category}</span>
        </div>
        {project.isDemo && (
          <span className="rounded-md border border-[#8EDBFF]/25 bg-[#0B2242] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#8EDBFF] shrink-0">
            {project.demoLabel || "Demo Concept"}
          </span>
        )}
      </div>

      {/* Real Architecture Objectives & Stack Logos */}
      <div className="my-auto space-y-4 py-3">
        <ul className="space-y-2 text-xs sm:text-[13px] text-[#E6F7FF]/90">
          {project.objectives.slice(0, 3).map((obj) => (
            <li key={obj} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
              <span className="line-clamp-1">{obj}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <TechLogoBadge key={tech} name={tech} tone="dark" />
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#8EDBFF]/12 pt-3 text-[11px] font-mono text-[#8EDBFF]/80">
        <span className="truncate">{project.client}</span>
        <span className="text-[#00D9FF] shrink-0">{project.timeline}</span>
      </div>
    </div>
  );
}
