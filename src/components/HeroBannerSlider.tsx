"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Pause,
  Play,
  SearchCheck,
  ShoppingBag,
} from "lucide-react";
import { TechLogoBadge } from "./BrandIcons";
import { HeroBackdrop3D } from "./HeroBackdrop3D";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

interface HeroBannerSlide {
  id: string;
  tabLabel: string;
  tabIcon: "web" | "store" | "seo";
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  accentGlow: string;
  visual: {
    siteLabel: string;
    domainLabel: string;
    image: string;
    imageAlt: string;
    projectHref: string;
    projectTitle: string;
    techStack: string[];
  };
}

const SLIDE_INTERVAL_MS = 6500;

const HERO_SLIDES: HeroBannerSlide[] = [
  {
    id: "custom-web",
    tabLabel: "Custom Websites",
    tabIcon: "web",
    eyebrow: `Hyvion Technologies — ${SITE_CONFIG.tagline}`,
    headlinePrimary: "Websites & Online Stores",
    headlineAccent: "Built to Load Fast and Sell",
    description:
      "We design and code custom websites, online stores, Shopify and WordPress sites, and handle technical SEO so your business gets real inquiries.",
    primaryCta: { label: "Start Your Project", href: "/pricing" },
    secondaryCta: { label: "Get a Quote", href: "/contact#project-inquiry" },
    accentGlow:
      "radial-gradient(ellipse 60% 50% at 85% 0%, rgba(22, 139, 255, 0.16), transparent 65%)",
    visual: {
      siteLabel: "Live Client Website",
      domainLabel: "asgharengineeringworks.com",
      image: "/portfolio/asghar-engineering-works.jpg",
      imageAlt: "Asghar Engineering Works precision manufacturing website built by Hyvion Technologies",
      projectHref: "/portfolio/asghar-engineering-works",
      projectTitle: "Asghar Engineering Works — Industrial Web",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
    },
  },
  {
    id: "ecommerce-stores",
    tabLabel: "Online Stores",
    tabIcon: "store",
    eyebrow: "E-commerce · Shopify · Custom Stores",
    headlinePrimary: "Online Stores Ready for",
    headlineAccent: "COD, Local Payments & Scale",
    description:
      "Custom-coded storefronts with per-size inventory control or clean Shopify 2.0 themes connected to WhatsApp orders, JazzCash, Easypaisa, and Stripe.",
    primaryCta: {
      label: "Explore E-commerce",
      href: "/services/ecommerce-development",
    },
    secondaryCta: {
      label: "See Rang e Rosh",
      href: "/portfolio/rang-e-rosh-ecommerce",
    },
    accentGlow:
      "radial-gradient(ellipse 60% 50% at 80% 10%, rgba(0, 217, 255, 0.14), transparent 65%)",
    visual: {
      siteLabel: "Live Client Store",
      domainLabel: "rangerosh.com",
      image: "/portfolio/rang-e-rosh/01_home.jpg",
      imageAlt: "Rang e Rosh custom online clothing storefront built by Hyvion Technologies",
      projectHref: "/portfolio/rang-e-rosh-ecommerce",
      projectTitle: "Rang e Rosh — Storefront & Admin Panel",
      techStack: ["React", "Node.js", "Cloudflare", "Meta Ads"],
    },
  },
  {
    id: "seo-pricing",
    tabLabel: "Pricing & SEO",
    tabIcon: "seo",
    eyebrow: "Technical SEO · WordPress · Transparent Pricing",
    headlinePrimary: "Clear PKR & USD Pricing",
    headlineAccent: "With SEO Built From Day One",
    description:
      "Clean page structure, Search Console setup, fast mobile loading, and transparent starting packages from PKR 25,000 ($90) with weekly staging links.",
    primaryCta: { label: "Compare Packages", href: "/pricing" },
    secondaryCta: { label: "View Recent Work", href: "/portfolio" },
    accentGlow:
      "radial-gradient(ellipse 60% 50% at 20% 0%, rgba(22, 139, 255, 0.16), transparent 65%)",
    visual: {
      siteLabel: "Live Corporate Build",
      domainLabel: "earthlink-psi.vercel.app",
      image: "/portfolio/earthlink-broadband.jpg",
      imageAlt: "Earthlink Broadband enterprise telecom website built by Hyvion Technologies",
      projectHref: "/portfolio/earthlink-broadband",
      projectTitle: "Earthlink Broadband — Enterprise Fiber",
      techStack: ["Next.js", "Google Search Console", "GA4"],
    },
  },
];

function SlideTabIcon({ kind }: { kind: HeroBannerSlide["tabIcon"] }) {
  if (kind === "store") return <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  if (kind === "seo") return <SearchCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  return <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
}

export function HeroBannerSlider() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];
  const autoPlayActive =
    !isPaused && !isHovered && !isFocused && !prefersReducedMotion;

  useEffect(() => {
    if (!autoPlayActive) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [autoPlayActive, slideCount]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Hyvion Technologies featured banners"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#06162D] pt-28 pb-14 sm:pt-36 sm:pb-20 text-white"
      style={{
        backgroundImage: `${activeSlide.accentGlow}, linear-gradient(180deg, #06162D 0%, #081C38 100%)`,
      }}
    >
      <HeroBackdrop3D activeSlideIndex={activeIndex} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Hero Slide Content */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:min-h-[470px]"
          >
            {/* Left Copy Column */}
            <div className="lg:col-span-6 min-w-0 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8EDBFF]">
                {activeSlide.eyebrow}
              </p>

              <h1 className="text-[clamp(2.15rem,3.3vw+0.6rem,3.65rem)] font-semibold tracking-tight text-white leading-[1.08] break-words">
                {activeSlide.headlinePrimary}{" "}
                <span className="text-[#8EDBFF]">
                  {activeSlide.headlineAccent}
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#E6F7FF]/85">
                {activeSlide.description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href={activeSlide.primaryCta.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F6FE0] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#00D9FF] hover:text-[#06162D] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  {activeSlide.primaryCta.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href={activeSlide.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/35 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8EDBFF] hover:bg-white/5 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  {activeSlide.secondaryCta.label}
                </Link>
              </div>
            </div>

            {/* Right Real Client Project Banner Frame */}
            <div className="lg:col-span-6 min-w-0 [perspective:1200px]">
              <div className="relative mx-auto w-full max-w-[580px] overflow-hidden rounded-2xl border border-[#8EDBFF]/25 bg-[#081C38]/95 shadow-[0_28px_70px_-24px_rgba(0,217,255,0.22)] transition-transform duration-500 ease-out hover:[transform:rotateY(-2deg)_rotateX(1.5deg)_translateY(-4px)]">
                {/* Clean browser window bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[#8EDBFF]/12 px-4 py-2.5 text-xs text-[#8EDBFF]/80">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    </span>
                    <span className="ml-1 font-medium text-white/90">
                      {activeSlide.visual.siteLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#00D9FF] truncate">
                    {activeSlide.visual.domainLabel}
                  </span>
                </div>

                {/* Live website screenshot */}
                <Link
                  href={activeSlide.visual.projectHref}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#06162D]"
                >
                  <Image
                    src={activeSlide.visual.image}
                    alt={activeSlide.visual.imageAlt}
                    fill
                    priority={activeIndex === 0}
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06162D]/90 via-[#06162D]/35 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-3">
                    <span className="truncate rounded-md bg-[#06162D]/85 border border-[#8EDBFF]/20 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                      {activeSlide.visual.projectTitle}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#168BFF] px-2.5 py-1.5 text-[11px] font-semibold text-white shrink-0 group-hover:bg-[#00D9FF] group-hover:text-[#06162D] transition-colors">
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>

                {/* Real Tech Brand Logo Badges */}
                <div className="flex flex-wrap items-center gap-2 border-t border-[#8EDBFF]/12 bg-[#06162D]/85 px-4 py-3">
                  {activeSlide.visual.techStack.map((tech) => (
                    <TechLogoBadge key={tech} name={tech} tone="dark" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Slider Navigation Bar */}
        <div className="mt-10 sm:mt-12 border-t border-[#8EDBFF]/15 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Slide selector tabs with icons + live progress underline */}
          <div
            role="tablist"
            aria-label="Choose hero banner slide"
            className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-3"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "relative overflow-hidden rounded-lg border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]",
                    isActive
                      ? "border-[#00D9FF]/45 bg-[#0B2242]/90 text-white"
                      : "border-[#8EDBFF]/15 bg-[#06162D]/50 text-[#8EDBFF]/75 hover:border-[#8EDBFF]/35 hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className={isActive ? "text-[#00D9FF]" : "text-[#8EDBFF]/70"}>
                      <SlideTabIcon kind={slide.tabIcon} />
                    </span>
                    <span className="text-xs font-medium truncate">
                      {slide.tabLabel}
                    </span>
                  </span>

                  {/* Active slide progress line */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8EDBFF]/20"
                    >
                      {autoPlayActive ? (
                        <motion.span
                          key={`${slide.id}-progress`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: SLIDE_INTERVAL_MS / 1000,
                            ease: "linear",
                          }}
                          className="block h-full w-full origin-left bg-[#00D9FF]"
                        />
                      ) : (
                        <span className="block h-full w-full bg-[#00D9FF]" />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Prev / Next + Pause/Play Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-2">
            <span className="font-mono text-xs text-[#8EDBFF]/70 mr-2">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(slideCount).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={
                isPaused ? "Resume banner auto-rotation" : "Pause banner auto-rotation"
              }
              aria-pressed={isPaused}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EDBFF]/20 bg-[#0B2242]/75 text-[#8EDBFF] transition-colors hover:border-[#00D9FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous hero banner"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EDBFF]/20 bg-[#0B2242]/75 text-white transition-colors hover:border-[#00D9FF] hover:bg-[#168BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next hero banner"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EDBFF]/20 bg-[#0B2242]/75 text-white transition-colors hover:border-[#00D9FF] hover:bg-[#168BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
