"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  accent: boolean;
}

const SLIDE_ORBS = [
  {
    primary: "rgba(22, 139, 255, 0.24)",
    secondary: "rgba(0, 217, 255, 0.16)",
    posA: "left-[8%] top-[-12%]",
    posB: "right-[4%] bottom-[4%]",
  },
  {
    primary: "rgba(0, 217, 255, 0.22)",
    secondary: "rgba(22, 139, 255, 0.2)",
    posA: "right-[12%] top-[-10%]",
    posB: "left-[10%] bottom-[8%]",
  },
  {
    primary: "rgba(56, 189, 248, 0.22)",
    secondary: "rgba(15, 111, 224, 0.22)",
    posA: "left-[28%] top-[-14%]",
    posB: "right-[8%] bottom-[6%]",
  },
] as const;

/**
 * Interactive 3D perspective horizon grid + 3D-projected particle network on 2D canvas.
 * Zero WebGL dependency — 60fps smooth, crash-proof, and respects prefers-reduced-motion.
 */
export function HeroBackdrop3D({
  activeSlideIndex = 0,
}: {
  activeSlideIndex?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Deterministic 3D depth field particles
    const depth = 640;
    const count = width < 640 ? 28 : 48;
    const particles: Particle3D[] = Array.from({ length: count }, (_, i) => {
      const seed = (i + 1) * 1.6180339;
      const fx = Math.sin(seed * 12.9898) * 43758.5453;
      const fy = Math.sin(seed * 78.233) * 24634.6345;
      const fz = Math.sin(seed * 37.719) * 19191.1919;
      const rx = fx - Math.floor(fx);
      const ry = fy - Math.floor(fy);
      const rz = fz - Math.floor(fz);
      return {
        x: (rx - 0.5) * 1400,
        y: (ry - 0.5) * 760,
        z: rz * depth + 80,
        vx: (rx - 0.5) * 0.22,
        vy: (ry - 0.5) * 0.16,
        vz: -0.32 - (i % 4) * 0.08,
        size: 1.4 + (i % 3) * 0.65,
        accent: i % 3 === 0,
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.04;
      p.y += (p.targetY - p.y) * 0.04;

      const cx = width * 0.52 + p.x * 36;
      const cy = height * 0.46 + p.y * 24;
      const focal = 420;

      const projected: { sx: number; sy: number; scale: number; alpha: number; accent: boolean; size: number }[] = [];

      for (const pt of particles) {
        if (animate) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.z += pt.vz;
          if (pt.z < 60) {
            pt.z = depth + 80;
          }
          if (pt.x > 740) pt.x = -740;
          if (pt.x < -740) pt.x = 740;
          if (pt.y > 420) pt.y = -420;
          if (pt.y < -420) pt.y = 420;
        }

        const scale = focal / (focal + pt.z);
        const sx = cx + pt.x * scale;
        const sy = cy + pt.y * scale;
        const depthAlpha = Math.max(0.08, Math.min(0.85, 1 - pt.z / (depth + 100)));

        projected.push({
          sx,
          sy,
          scale,
          alpha: depthAlpha,
          accent: pt.accent,
          size: pt.size * scale * 1.45,
        });
      }

      // Draw luminous 3D network links between nearby projected points
      const maxLinkDist = width < 640 ? 115 : 155;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        let links = 0;
        for (let j = i + 1; j < projected.length && links < 3; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const strength = (1 - dist / maxLinkDist) * Math.min(a.alpha, b.alpha) * 0.34;
            ctx.strokeStyle = a.accent
              ? `rgba(0, 217, 255, ${strength.toFixed(3)})`
              : `rgba(142, 219, 255, ${strength.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
            links++;
          }
        }
      }

      // Draw glowing 3D nodes
      for (const node of projected) {
        if (node.sx < -20 || node.sx > width + 20 || node.sy < -20 || node.sy > height + 20) {
          continue;
        }
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, Math.max(1, node.size), 0, Math.PI * 2);
        ctx.fillStyle = node.accent
          ? `rgba(0, 217, 255, ${(node.alpha * 0.9).toFixed(3)})`
          : `rgba(142, 219, 255, ${(node.alpha * 0.7).toFixed(3)})`;
        ctx.fill();

        if (node.accent && node.size > 1.7) {
          ctx.beginPath();
          ctx.arc(node.sx, node.sy, node.size * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 217, 255, ${(node.alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    if (prefersReducedMotion) {
      drawFrame(false);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const loop = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [prefersReducedMotion]);

  const orb = SLIDE_ORBS[activeSlideIndex % SLIDE_ORBS.length];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Dynamic volumetric ambient glows that shift smoothly per slide */}
      <div
        className={`absolute h-[420px] w-[420px] rounded-full blur-[110px] transition-all duration-1000 ease-out ${orb.posA}`}
        style={{ background: orb.primary }}
      />
      <div
        className={`absolute h-[360px] w-[360px] rounded-full blur-[100px] transition-all duration-1000 ease-out ${orb.posB}`}
        style={{ background: orb.secondary }}
      />

      {/* 3D Perspective Receding Digital Horizon Grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[58%] overflow-hidden"
        style={{
          perspective: "820px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0.95) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0.95) 100%)",
        }}
      >
        <div
          className="hero-3d-grid-plane absolute -inset-x-[30%] -top-[20%] bottom-[-40%]"
          style={{
            transform: "rotateX(68deg)",
            transformOrigin: "50% 42%",
          }}
        />
      </div>

      {/* Subtle diagonal sweeping architectural light beam */}
      <div className="hero-light-beam absolute -top-1/2 left-1/4 h-[200%] w-44 rotate-[26deg] bg-gradient-to-r from-transparent via-[#00D9FF]/[0.06] to-transparent blur-xl" />

      {/* 3D-Projected Interactive Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle horizon edge glow line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/45 to-transparent" />
    </div>
  );
}
