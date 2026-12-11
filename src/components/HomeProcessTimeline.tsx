"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROCESS_STEPS } from "@/data/site";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export function HomeProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <div className="space-y-8">
      {/* Interactive Horizontal Step Rail */}
      <div className="relative">
        {/* Glowing horizontal track (desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-8 right-8 top-7 h-[2px] bg-[#8EDBFF]/20"
        >
          <div
            style={{ width: `${(activeIndex / (PROCESS_STEPS.length - 1)) * 100}%` }}
            className="h-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] transition-all duration-500 shadow-[0_0_14px_#00D9FF]"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group relative flex flex-col items-start lg:items-center text-left lg:text-center rounded-2xl p-4 transition-all duration-300 border",
                  isActive
                    ? "border-[#00D9FF] bg-[#0B2242] shadow-[0_14px_38px_-14px_rgba(0,217,255,0.45)]"
                    : "border-[#8EDBFF]/15 bg-[#0B2242]/45 hover:border-[#8EDBFF]/40 hover:bg-[#0B2242]/75"
                )}
              >
                <span
                  className={cn(
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-bold transition-all",
                    isActive
                      ? "bg-gradient-to-br from-[#168BFF] to-[#00D9FF] text-[#06162D] shadow-[0_0_20px_rgba(0,217,255,0.7)]"
                      : isPast
                        ? "bg-[#168BFF]/30 text-[#00D9FF] border border-[#00D9FF]/50"
                        : "bg-[#06162D] text-[#8EDBFF] border border-[#8EDBFF]/30"
                  )}
                >
                  {step.number}
                </span>
                <span
                  className={cn(
                    "mt-3 font-display text-base font-semibold transition-colors",
                    isActive ? "text-white" : "text-[#8EDBFF]/85 group-hover:text-white"
                  )}
                >
                  {step.title}
                </span>
                <span className="mt-1 text-xs text-[#8EDBFF]/65 line-clamp-2 lg:hidden">
                  {step.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded Active Stage Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.number}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="grid gap-6 rounded-3xl border border-[#00D9FF]/25 bg-gradient-to-br from-[#0B2242]/95 to-[#06162D] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-2">
            <span className="font-mono text-4xl sm:text-5xl font-bold text-gradient-brand">
              {activeStep.number}
            </span>
          </div>
          <div className="lg:col-span-6">
            <h3 className="text-2xl font-bold text-white">
              {activeStep.number} — {activeStep.title}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-[#8EDBFF]/85">
              {activeStep.description}
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#8EDBFF]/20 bg-[#06162D]/85 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
                Stage Deliverable
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-medium text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                {activeStep.deliverable}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
