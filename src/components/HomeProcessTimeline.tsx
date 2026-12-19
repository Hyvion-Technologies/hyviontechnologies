"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { PROCESS_STEPS } from "@/data/site";
import { cn } from "@/lib/utils";

export function HomeProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = PROCESS_STEPS[activeIndex];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % PROCESS_STEPS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mobile Accordion (< md) */}
      <div className="space-y-2.5 md:hidden">
        {PROCESS_STEPS.map((step, idx) => {
          const isOpen = idx === activeIndex;
          return (
            <div
              key={step.number}
              className={cn(
                "rounded-xl border transition-colors overflow-hidden",
                isOpen
                  ? "border-[#00D9FF]/45 bg-[#0B2242]"
                  : "border-[#8EDBFF]/15 bg-[#081C38]"
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveIndex(idx)}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#00D9FF]">
                    {step.number}
                  </span>
                  <span className="font-display text-base font-semibold text-white">
                    {step.title}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 text-[#8EDBFF] transition-transform",
                    isOpen && "rotate-180 text-[#00D9FF]"
                  )}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#8EDBFF]/12 px-4 py-4 space-y-3">
                  <p className="text-sm leading-relaxed text-[#8EDBFF]/90">
                    {step.description}
                  </p>
                  <div className="rounded-lg border border-[#8EDBFF]/15 bg-[#06162D]/70 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8EDBFF]/70">
                      Deliverable
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white">
                      <Check className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                      <span>{step.deliverable}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop / Tablet Interactive Tabs (md+) */}
      <div className="hidden md:block space-y-6">
        <div
          role="tablist"
          aria-label="Hyvion six-step delivery process"
          className="grid grid-cols-3 lg:grid-cols-6 border border-[#8EDBFF]/15 rounded-xl overflow-hidden divide-x divide-[#8EDBFF]/15 bg-[#081C38]"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.number}
                id={`process-tab-${step.number}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`process-panel-${step.number}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  "relative flex flex-col items-start text-left p-4 lg:p-5 transition-colors",
                  isActive ? "bg-[#168BFF]/20" : "hover:bg-white/[0.04]"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs font-semibold transition-colors",
                    isActive ? "text-[#00D9FF]" : "text-[#8EDBFF]/65"
                  )}
                >
                  {step.number}
                </span>
                <span
                  className={cn(
                    "mt-2 font-display text-base font-semibold transition-colors",
                    isActive ? "text-white" : "text-[#8EDBFF]/85"
                  )}
                >
                  {step.title}
                </span>
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "process-active-underline"
                    }
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00D9FF]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Panel — does NOT duplicate step title/number redundantly */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            id={`process-panel-${activeStep.number}`}
            role="tabpanel"
            aria-labelledby={`process-tab-${activeStep.number}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-8 rounded-xl border border-[#8EDBFF]/18 bg-[#081C38] p-6 sm:p-8 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
                Phase {activeStep.number} Focus
              </p>
              <p className="text-base leading-relaxed text-white/95">
                {activeStep.description}
              </p>
              <ul className="grid gap-2 sm:grid-cols-1 pt-1 text-sm text-[#8EDBFF]/85">
                {activeStep.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#8EDBFF]/15 lg:pl-8 flex flex-col justify-center h-full">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EDBFF]/70">
                Key Deliverable
              </p>
              <p className="mt-2.5 flex items-start gap-2.5 font-display text-lg font-semibold text-white">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[#00D9FF]" />
                <span>{activeStep.deliverable}</span>
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
