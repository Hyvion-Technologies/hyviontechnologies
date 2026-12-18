"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Globe2 } from "lucide-react";

const HeroGlobe3D = dynamic(() => import("./HeroGlobe3D"), {
  ssr: false,
  loading: () => <GlobeStaticFallback />,
});

function GlobeStaticFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-60 w-60 sm:h-72 sm:w-72 rounded-full border border-[#8EDBFF]/25 bg-[#081C38]">
        <div className="absolute inset-5 rounded-full border border-[#8EDBFF]/15" />
        <div className="absolute inset-12 rounded-full border border-[#168BFF]/25" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Globe2 className="h-20 w-20 text-[#8EDBFF]/40 stroke-[1]" />
        </div>
      </div>
    </div>
  );
}

export function HeroVisualStage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      {/* Clean architectural frame around the interactive 3D globe */}
      <div className="relative overflow-hidden rounded-2xl border border-[#8EDBFF]/15 bg-[#081C38]/90 transition-colors duration-300 hover:border-[#00D9FF]/35">
        {/* Subtle top technical bar */}
        <div className="flex items-center justify-between border-b border-[#8EDBFF]/12 px-4 py-2.5 text-[11px] font-mono text-[#8EDBFF]/70">
          <span>HYVION / DIGITAL ENGINEERING</span>
          <span className="inline-flex items-center gap-1.5 text-[#00D9FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] animate-pulse" />
            GLOBAL DELIVERY
          </span>
        </div>

        {/* Interactive 3D Globe Canvas */}
        <div className="relative h-[320px] sm:h-[380px] lg:h-[420px] w-full">
          {prefersReducedMotion ? <GlobeStaticFallback /> : <HeroGlobe3D />}
        </div>

        {/* Clean grounded capability strip */}
        <div className="grid grid-cols-3 divide-x divide-[#8EDBFF]/12 border-t border-[#8EDBFF]/12 bg-[#06162D]/80 text-left">
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/60">
              Web &amp; Apps
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">Next.js &amp; React</p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/60">
              E-commerce
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">Custom &amp; Shopify</p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/60">
              Growth
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">SEO &amp; Marketing</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
