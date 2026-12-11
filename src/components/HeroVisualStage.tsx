"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { Code2, Globe2, Layers, ShoppingBag, Sparkles, TrendingUp } from "lucide-react";

const HeroGlobe3D = dynamic(() => import("./HeroGlobe3D"), {
  ssr: false,
  loading: () => <GlobeStaticFallback />,
});

function GlobeStaticFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full border border-[#00D9FF]/40 bg-gradient-to-br from-[#168BFF]/25 via-[#06162D] to-[#00D9FF]/15 shadow-[0_0_80px_rgba(0,217,255,0.28)]">
        <div className="absolute inset-4 rounded-full border border-[#8EDBFF]/25" />
        <div className="absolute inset-10 rounded-full border border-[#00D9FF]/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Globe2 className="h-24 w-24 text-[#8EDBFF]/50 stroke-[1]" />
        </div>
      </div>
    </div>
  );
}

export function HeroVisualStage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[380px] w-full max-w-[560px] items-center justify-center sm:h-[460px] lg:h-[520px]">
      {/* Ambient radial lighting strictly in brand colors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#168BFF]/30 via-[#00D9FF]/20 to-[#8EDBFF]/10 blur-3xl animate-pulse-ring"
      />

      {/* Interactive 3D Digital Globe */}
      <div className="relative z-10 h-full w-full">
        {prefersReducedMotion ? <GlobeStaticFallback /> : <HeroGlobe3D />}
      </div>

      {/* Floating UI Preview 1: Web Architecture Card */}
      <div className="glass-dark animate-float-slow pointer-events-none absolute left-0 top-6 z-20 hidden w-48 rounded-2xl p-3.5 shadow-[0_20px_50px_rgba(6,22,45,0.65)] sm:block">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8EDBFF]">
            <Code2 className="h-3.5 w-3.5 text-[#00D9FF]" />
            Web Platform
          </span>
          <span className="h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF]" />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <div className="h-8 rounded-lg bg-[#8EDBFF]/12 border border-[#8EDBFF]/15" />
            <div className="h-8 rounded-lg bg-[#168BFF]/20 border border-[#00D9FF]/25 col-span-2" />
          </div>
        </div>
      </div>

      {/* Floating UI Preview 2: Commerce & Storefront Node */}
      <div className="glass-dark animate-float-delayed pointer-events-none absolute right-0 top-14 z-20 hidden w-44 rounded-2xl p-3.5 shadow-[0_20px_50px_rgba(6,22,45,0.65)] sm:block">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#168BFF]/25 text-[#00D9FF]">
            <ShoppingBag className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">Commerce UI</p>
            <p className="text-[10px] text-[#8EDBFF]/80">Shopify &amp; Custom</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 flex-1 rounded-full bg-[#00D9FF]/70" />
          <span className="h-1.5 w-8 rounded-full bg-[#8EDBFF]/30" />
        </div>
      </div>

      {/* Floating UI Preview 3: SEO & Growth Pulse */}
      <div className="glass-dark animate-float-delayed pointer-events-none absolute bottom-8 left-2 z-20 hidden w-48 rounded-2xl p-3.5 shadow-[0_20px_50px_rgba(6,22,45,0.65)] md:block">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white">
            <TrendingUp className="h-3.5 w-3.5 text-[#00D9FF]" />
            SEO &amp; Growth
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#8EDBFF]" />
        </div>
        <div className="flex items-end gap-1.5 h-10 pt-1">
          {[35, 52, 46, 68, 82, 95].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#168BFF] to-[#00D9FF]/90"
            />
          ))}
        </div>
      </div>

      {/* Floating UI Preview 4: Modular Design System */}
      <div className="glass-dark animate-float-slow pointer-events-none absolute bottom-10 right-2 z-20 hidden w-44 rounded-2xl p-3 shadow-[0_20px_50px_rgba(6,22,45,0.65)] sm:block">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#00D9FF]/20 text-[#8EDBFF]">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">Modular Systems</p>
            <p className="text-[10px] text-[#8EDBFF]/80">Scalable Architecture</p>
          </div>
        </div>
      </div>
    </div>
  );
}
