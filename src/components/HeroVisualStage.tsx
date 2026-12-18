"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ClientErrorBoundary } from "./ClientErrorBoundary";
import { useWebGLSupport } from "@/lib/useClientPreferences";

const HeroGlobe3D = dynamic(() => import("./HeroGlobe3D"), {
  ssr: false,
  loading: () => <GlobeStaticFallback />,
});

export function GlobeStaticFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center p-6"
      aria-label="Global digital engineering network illustration"
      role="img"
    >
      <svg
        viewBox="0 0 320 320"
        className="h-64 w-64 sm:h-72 sm:w-72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="hyvionGlobeCore" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#168BFF" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#0B2A52" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#06162D" stopOpacity="0.96" />
          </radialGradient>
        </defs>
        {/* Orbital rings */}
        <ellipse
          cx="160"
          cy="160"
          rx="138"
          ry="48"
          transform="rotate(-22 160 160)"
          stroke="#00D9FF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="148"
          ry="58"
          transform="rotate(28 160 160)"
          stroke="#8EDBFF"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        {/* Core sphere */}
        <circle
          cx="160"
          cy="160"
          r="98"
          fill="url(#hyvionGlobeCore)"
          stroke="#168BFF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Latitude and longitude wireframes */}
        <ellipse cx="160" cy="160" rx="98" ry="34" stroke="#8EDBFF" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="160" cy="160" rx="98" ry="68" stroke="#8EDBFF" strokeOpacity="0.16" strokeWidth="1" />
        <ellipse cx="160" cy="160" rx="38" ry="98" stroke="#8EDBFF" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="160" cy="160" rx="72" ry="98" stroke="#8EDBFF" strokeOpacity="0.16" strokeWidth="1" />
        <line x1="62" y1="160" x2="258" y2="160" stroke="#8EDBFF" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="160" y1="62" x2="160" y2="258" stroke="#8EDBFF" strokeOpacity="0.18" strokeWidth="1" />
        {/* Connected network nodes */}
        <g stroke="#00D9FF" strokeOpacity="0.48" strokeWidth="1">
          <line x1="112" y1="120" x2="178" y2="102" />
          <line x1="178" y1="102" x2="216" y2="148" />
          <line x1="112" y1="120" x2="145" y2="176" />
          <line x1="145" y1="176" x2="216" y2="148" />
          <line x1="145" y1="176" x2="188" y2="216" />
          <line x1="112" y1="120" x2="96" y2="182" />
          <line x1="96" y1="182" x2="145" y2="176" />
        </g>
        {[
          [112, 120, 4],
          [178, 102, 4.5],
          [216, 148, 4],
          [145, 176, 5],
          [188, 216, 3.5],
          [96, 182, 3.5],
          [256, 118, 3],
          [66, 198, 3],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill={i % 2 === 0 ? "#00D9FF" : "#8EDBFF"}
          />
        ))}
      </svg>
    </div>
  );
}

export function HeroVisualStage() {
  const prefersReducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const show3D = webglSupported && !contextLost && !prefersReducedMotion;

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      {/* Clean architectural frame around the interactive 3D globe */}
      <div className="relative overflow-hidden rounded-2xl border border-[#8EDBFF]/15 bg-[#081C38]/90 transition-colors duration-300 hover:border-[#00D9FF]/35">
        {/* Subtle top technical bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[#8EDBFF]/12 px-4 py-2.5 text-[11px] font-mono text-[#8EDBFF]/75">
          <span>HYVION · WEB &amp; COMMERCE</span>
          <span className="inline-flex items-center gap-1.5 text-[#00D9FF] shrink-0">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-[#00D9FF] ${
                prefersReducedMotion ? "" : "animate-pulse"
              }`}
            />
            LAHORE · REMOTE
          </span>
        </div>

        {/* Interactive 3D Globe Canvas with WebGL detection & Error Boundary */}
        <div className="relative h-[300px] sm:h-[370px] lg:h-[410px] w-full">
          {show3D ? (
            <ClientErrorBoundary name="HeroGlobe3D" fallback={<GlobeStaticFallback />}>
              <HeroGlobe3D onContextLost={() => setContextLost(true)} />
            </ClientErrorBoundary>
          ) : (
            <GlobeStaticFallback />
          )}
        </div>

        {/* Clean grounded capability strip */}
        <div className="grid grid-cols-3 divide-x divide-[#8EDBFF]/12 border-t border-[#8EDBFF]/12 bg-[#06162D]/80 text-left">
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/70">
              Web &amp; Apps
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">Next.js &amp; React</p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/70">
              E-commerce
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">Custom &amp; Shopify</p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/70">
              Growth
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">SEO &amp; Marketing</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
