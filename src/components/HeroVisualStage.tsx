"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ClientErrorBoundary } from "./ClientErrorBoundary";

const HeroGlobe3D = dynamic(() => import("./HeroGlobe3D"), {
  ssr: false,
  loading: () => <GlobeStaticFallback />,
});

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    const loseExt = (gl as WebGLRenderingContext).getExtension?.("WEBGL_lose_context");
    loseExt?.loseContext?.();
    return true;
  } catch {
    return false;
  }
}

export function GlobeStaticFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center p-6"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-64 w-64 sm:h-72 sm:w-72"
      >
        <defs>
          <radialGradient id="hyvionGlobeCore" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#168BFF" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#0B2242" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#06162D" stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* Orbital ellipses */}
        <ellipse
          cx="180"
          cy="180"
          rx="156"
          ry="58"
          transform="rotate(-24 180 180)"
          stroke="#00D9FF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="168"
          ry="72"
          transform="rotate(32 180 180)"
          stroke="#8EDBFF"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Core sphere */}
        <circle
          cx="180"
          cy="180"
          r="112"
          fill="url(#hyvionGlobeCore)"
          stroke="#8EDBFF"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />

        {/* Latitude & longitude arcs */}
        <ellipse
          cx="180"
          cy="180"
          rx="112"
          ry="38"
          stroke="#168BFF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="112"
          ry="76"
          stroke="#168BFF"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="42"
          ry="112"
          stroke="#168BFF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="82"
          ry="112"
          stroke="#168BFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Network connection arcs */}
        <path
          d="M118 142 L168 118 L224 148 L246 196 L194 234 L132 212 Z"
          stroke="#00D9FF"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M168 118 L194 234 M118 142 L224 148"
          stroke="#8EDBFF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Network nodes */}
        {[
          [118, 142],
          [168, 118],
          [224, 148],
          [246, 196],
          [194, 234],
          [132, 212],
          [178, 174],
          [318, 122],
          [56, 240],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="6" fill="#00D9FF" fillOpacity="0.18" />
            <circle cx={cx} cy={cy} r="2.8" fill="#8EDBFF" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HeroVisualStage() {
  const prefersReducedMotion = useReducedMotion();
  const [canRender3D, setCanRender3D] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCanRender3D(false);
      return;
    }
    const supported = detectWebGLSupport();
    setCanRender3D(supported);
  }, [prefersReducedMotion]);

  const handleContextError = useCallback(() => {
    setWebglFailed(true);
    setCanRender3D(false);
  }, []);

  const show3D = canRender3D && !webglFailed && !prefersReducedMotion;

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#8EDBFF]/15 bg-[#081C38]/90 transition-colors duration-300 hover:border-[#00D9FF]/35">
        <div className="flex items-center justify-between gap-3 border-b border-[#8EDBFF]/12 px-4 py-2.5 text-[11px] font-mono text-[#8EDBFF]/75">
          <span className="truncate">HYVION / DIGITAL ENGINEERING</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[#00D9FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
            GLOBAL DELIVERY
          </span>
        </div>

        <div className="relative h-[300px] sm:h-[360px] lg:h-[400px] w-full">
          {show3D ? (
            <ClientErrorBoundary
              label="HeroGlobe3D"
              fallback={<GlobeStaticFallback />}
            >
              <HeroGlobe3D onContextError={handleContextError} />
            </ClientErrorBoundary>
          ) : (
            <GlobeStaticFallback />
          )}
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#8EDBFF]/12 border-t border-[#8EDBFF]/12 bg-[#06162D]/80 text-left">
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/65">
              Web &amp; Apps
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">Next.js &amp; React</p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/65">
              E-commerce
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">Custom &amp; Shopify</p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EDBFF]/65">
              Growth
            </p>
            <p className="mt-0.5 text-xs font-medium text-white">SEO &amp; Marketing</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
