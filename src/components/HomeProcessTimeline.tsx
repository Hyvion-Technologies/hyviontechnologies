"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "@/data/site";
import { cn } from "@/lib/utils";

export function HomeProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = PROCESS_STEPS[activeIndex];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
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
      {/* Interactive 6-step tab bar */}
      <div
        role="tablist"
        aria-label="Hyvion six-step delivery process"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-[#8EDBFF]/15 rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#8EDBFF]/15 bg-[#081C38]"
      >
        {PROCESS_STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.number}
              id={`process-tab-${step.number}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`process-panel-${step.number}`}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={cn(
                "relative flex flex-col items-start text-left p-4 sm:p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00D9FF]",
                isActive ? "bg-[#168BFF]/18" : "hover:bg-white/[0.04]"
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
                  "mt-1.5 font-display text-base font-semibold transition-colors",
                  isActive ? "text-white" : "text-[#8EDBFF]/85"
                )}
              >
                {step.title}
              </span>
              {isActive && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "process-active-underline"}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00D9FF]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Panel (avoids repeating the step title twice) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.number}
          id={`process-panel-${activeStep.number}`}
          role="tabpanel"
          aria-labelledby={`process-tab-${activeStep.number}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-6 rounded-xl border border-[#8EDBFF]/18 bg-[#081C38] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-2 flex items-baseline gap-3 lg:block">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
              Stage
            </span>
            <p className="font-mono text-3xl sm:text-4xl font-semibold text-[#8EDBFF] lg:mt-1">
              {activeStep.number}
            </p>
          </div>
          <div className="lg:col-span-6 space-y-2.5">
            <p className="text-sm sm:text-base leading-relaxed text-white/95">
              {activeStep.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-[#8EDBFF]/15 lg:pl-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EDBFF]/75">
              Key Deliverable
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm font-medium text-white">
              <Check className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
              <span>{activeStep.deliverable}</span>
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
