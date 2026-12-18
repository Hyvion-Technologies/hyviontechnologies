"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/site";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function HomeProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <div className="space-y-8">
      {/* Clean horizontal step selector with animated active indicator */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-[#8EDBFF]/15 rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#8EDBFF]/15 bg-[#081C38]">
        {PROCESS_STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative flex flex-col items-start text-left p-4 sm:p-5 transition-colors",
                isActive ? "bg-[#168BFF]/14" : "hover:bg-white/[0.03]"
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs font-semibold transition-colors",
                  isActive ? "text-[#00D9FF]" : "text-[#8EDBFF]/55"
                )}
              >
                {step.number}
              </span>
              <span
                className={cn(
                  "mt-2 font-display text-base font-semibold transition-colors",
                  isActive ? "text-white" : "text-[#8EDBFF]/80"
                )}
              >
                {step.title}
              </span>
              {isActive && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "process-active-underline"}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00D9FF]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Animated Stage Detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.number}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-6 rounded-xl border border-[#8EDBFF]/18 bg-[#081C38] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-2">
            <span className="font-mono text-4xl font-semibold text-[#8EDBFF]">
              {activeStep.number}
            </span>
          </div>
          <div className="lg:col-span-6">
            <h3 className="text-xl sm:text-2xl font-semibold text-white">
              {activeStep.number} — {activeStep.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#8EDBFF]/85">
              {activeStep.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-[#8EDBFF]/15 lg:pl-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EDBFF]/65">
              Key Deliverable
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-white">
              <Check className="h-4 w-4 shrink-0 text-[#00D9FF]" />
              {activeStep.deliverable}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
