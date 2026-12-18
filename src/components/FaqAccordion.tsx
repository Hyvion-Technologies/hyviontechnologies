"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import type { ServiceFAQ } from "@/data/services";
import { cn } from "@/lib/utils";

export function FaqAccordion({ faqs }: { faqs: ServiceFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;

        return (
          <div
            key={faq.question}
            className={cn(
              "rounded-xl border border-[#06162D]/12 transition-colors overflow-hidden",
              isOpen ? "bg-white border-[#168BFF]/35" : "bg-[#F3FBFF]/65 hover:border-[#168BFF]/25"
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left font-display text-base sm:text-lg font-semibold text-[#06162D]"
              >
                <span className="flex items-center gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-[#168BFF]" />
                  <span>{faq.question}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "text-xl text-[#168BFF] transition-transform duration-250 shrink-0",
                    isOpen && "rotate-45"
                  )}
                >
                  +
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-6 pl-13 sm:pl-14 text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
