import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Cpu,
  Layers,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { HeroVisualStage } from "@/components/HeroVisualStage";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { ServiceIconBadge, ServiceIllustration } from "@/components/ServiceVisual";
import { HomeProcessTimeline } from "@/components/HomeProcessTimeline";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { CTASection } from "@/components/CTASection";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, TESTIMONIAL_PLACEHOLDERS, WHY_CHOOSE_ITEMS } from "@/data/site";

export default function HomePage() {
  const [webDev, ecommerce, shopify, wordpress, seo, marketing] = SERVICES;

  return (
    <>
      {/* B. HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-mesh pt-28 pb-20 sm:pt-36 sm:pb-28 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#06162D] to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <Reveal y={16}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
                  <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
                  Hyvion Technologies — Innovate. Connect. Grow.
                </span>
              </Reveal>

              <Reveal delay={0.08} y={20}>
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.65rem] leading-[1.08]">
                  Transforming Ideas Into{" "}
                  <span className="text-gradient-light">Digital Experiences</span>
                </h1>
              </Reveal>

              <Reveal delay={0.16} y={20}>
                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
                  We build powerful digital solutions, modern websites and intelligent online experiences that help businesses innovate, grow and succeed.
                </p>
              </Reveal>

              <Reveal delay={0.24} y={20}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/services"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-7 py-4 text-sm font-semibold text-[#06162D] shadow-[0_0_32px_-6px_rgba(0,217,255,0.75)] transition-all hover:brightness-105"
                  >
                    Explore Our Services
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8EDBFF]/35 bg-[#0B2242]/60 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#00D9FF] hover:bg-[#168BFF]/20"
                  >
                    Let&apos;s Talk
                  </Link>
                </div>
              </Reveal>

              {/* Capability Focus Strip (no fabricated metrics) */}
              <Reveal delay={0.32} y={16}>
                <div className="grid grid-cols-3 gap-4 border-t border-[#8EDBFF]/15 pt-7 max-w-lg">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">Custom Web</p>
                    <p className="mt-0.5 text-xs text-[#8EDBFF]/70">Apps &amp; Platforms</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">Commerce</p>
                    <p className="mt-0.5 text-xs text-[#8EDBFF]/70">Shopify &amp; Stores</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">Growth</p>
                    <p className="mt-0.5 text-xs text-[#8EDBFF]/70">SEO &amp; Marketing</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right 3D Futuristic Digital Environment */}
            <div className="lg:col-span-6">
              <HeroVisualStage />
            </div>
          </div>
        </div>
      </section>

      {/* C. TRUST / INTRODUCTION SECTION */}
      <section className="relative overflow-hidden bg-ice-mesh py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Who We Are
              </p>
              <h2 className="text-3xl font-bold text-[#06162D] sm:text-4xl lg:text-5xl leading-[1.12]">
                Your Technology Partner for Digital Growth
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#06162D]/78">
                Hyvion Technologies helps ambitious businesses build, improve, and expand their digital presence through custom software engineering, modern web development, high-converting e-commerce, and data-informed digital marketing.
              </p>
              <p className="text-base leading-relaxed text-[#06162D]/70">
                Rather than handing off disconnected deliverables, we align design systems, engineering architecture, and search visibility so every part of your online presence works together seamlessly.
              </p>
              <div className="pt-2 space-y-5">
                <div className="flex items-center gap-4 rounded-2xl border border-[#168BFF]/20 bg-white/90 p-3.5 shadow-sm max-w-md">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-2 ring-[#00D9FF]/50">
                    <Image
                      src={SITE_CONFIG.founder.image}
                      alt={`${SITE_CONFIG.founder.name} — ${SITE_CONFIG.founder.role}`}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#06162D] truncate">
                      {SITE_CONFIG.founder.name}
                    </p>
                    <p className="text-xs font-semibold text-[#168BFF]">
                      {SITE_CONFIG.founder.role}, {SITE_CONFIG.name}
                    </p>
                  </div>
                </div>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
                >
                  Discover Our Story &amp; Leadership
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* Creative Visual Architecture Diagram instead of ordinary text cards */}
            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative rounded-[2rem] bg-[#06162D] p-6 sm:p-8 text-white shadow-[0_30px_80px_-24px_rgba(6,22,45,0.45)] overflow-hidden">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-60" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#00D9FF]/25 blur-3xl"
                />
                <div className="relative space-y-5">
                  <div className="flex items-center justify-between border-b border-[#8EDBFF]/15 pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
                      Hyvion Growth Ecosystem
                    </span>
                    <span className="rounded-full bg-[#168BFF]/20 px-3 py-1 text-[11px] font-medium text-[#8EDBFF]">
                      End-to-End Delivery
                    </span>
                  </div>

                  {/* Connected Layered Stack */}
                  <div className="space-y-3">
                    {[
                      {
                        icon: Compass,
                        title: "01. Brand & Experience Design",
                        detail: "Bespoke interfaces, responsive UX, and clear customer journeys.",
                      },
                      {
                        icon: Cpu,
                        title: "02. Custom Engineering & Commerce",
                        detail: "Next.js websites, Shopify 2.0 themes, WordPress & scalable web apps.",
                      },
                      {
                        icon: Zap,
                        title: "03. Search Visibility & Digital Marketing",
                        detail: "Technical SEO, organic authority, social presence & paid acquisition.",
                      },
                    ].map((layer) => (
                      <div
                        key={layer.title}
                        className="flex items-start gap-4 rounded-2xl border border-[#8EDBFF]/15 bg-[#0B2242]/80 p-4 transition-colors hover:border-[#00D9FF]/45"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#168BFF] to-[#00D9FF] text-[#06162D]">
                          <layer.icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-white">{layer.title}</h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#8EDBFF]/80">
                            {layer.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* D. SERVICES SECTION (Varied Bento/Editorial Layouts — NOT identical cards) */}
      <section className="relative bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Our Expertise
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#06162D] sm:text-4xl lg:text-5xl leading-[1.12]">
                Digital Solutions That Move Businesses Forward
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#06162D]/15 bg-[#F3FBFF] px-6 py-3 text-sm font-semibold text-[#06162D] transition hover:border-[#168BFF] hover:text-[#168BFF]"
              >
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* 1. Custom Website Development — Large Flagship Dark Card (7 cols) */}
            <Reveal className="lg:col-span-7">
              <div className="group h-full rounded-3xl bg-[#06162D] p-7 sm:p-8 text-white border border-[#8EDBFF]/20 glow-border-hover flex flex-col justify-between gap-6">
                <div className="grid gap-6 sm:grid-cols-12 items-start">
                  <div className="sm:col-span-7 space-y-4">
                    <ServiceIconBadge variant={webDev.visualVariant} />
                    <h3 className="text-2xl font-bold text-white">{webDev.title}</h3>
                    <p className="text-sm leading-relaxed text-[#8EDBFF]/85">
                      {webDev.shortDescription}
                    </p>
                    <ul className="grid grid-cols-1 gap-2 pt-1 text-xs text-[#8EDBFF]">
                      {webDev.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-[#00D9FF]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:col-span-5">
                    <ServiceIllustration variant="code" />
                  </div>
                </div>
                <div className="pt-2 border-t border-[#8EDBFF]/15 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#8EDBFF]/65">{webDev.category}</span>
                  <Link
                    href={`/services/${webDev.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] group-hover:text-white transition-colors"
                  >
                    Explore Service
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* 2. E-commerce Development — Clean Ice-Blue Spotlight Card (5 cols) */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="group h-full rounded-3xl bg-gradient-to-br from-[#E6F7FF] to-white p-7 sm:p-8 border border-[#168BFF]/20 glow-border-hover flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <ServiceIconBadge variant={ecommerce.visualVariant} />
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#168BFF] border border-[#168BFF]/15">
                      {ecommerce.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#06162D]">{ecommerce.title}</h3>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">
                    {ecommerce.shortDescription}
                  </p>
                  <ServiceIllustration variant="commerce" />
                </div>
                <Link
                  href={`/services/${ecommerce.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] group-hover:text-[#06162D] transition-colors"
                >
                  Explore Service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* 3. Shopify Development — Sleek White + Cyan Border Card (4 cols) */}
            <Reveal className="lg:col-span-4">
              <div className="group h-full rounded-3xl bg-white p-7 border border-[#06162D]/10 shadow-[0_14px_38px_-20px_rgba(6,22,45,0.18)] glow-border-hover flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <ServiceIconBadge variant={shopify.visualVariant} />
                  <h3 className="text-xl font-bold text-[#06162D]">{shopify.title}</h3>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">
                    {shopify.shortDescription}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#06162D]/75">
                    {shopify.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#168BFF]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/services/${shopify.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] group-hover:text-[#06162D] transition-colors pt-2 border-t border-[#E6F7FF]"
                >
                  Explore Service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* 4. WordPress Development — Soft Ice Editorial Card (4 cols) */}
            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="group h-full rounded-3xl bg-[#F3FBFF] p-7 border border-[#8EDBFF]/50 glow-border-hover flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <ServiceIconBadge variant={wordpress.visualVariant} />
                  <h3 className="text-xl font-bold text-[#06162D]">{wordpress.title}</h3>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">
                    {wordpress.shortDescription}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#06162D]/75">
                    {wordpress.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/services/${wordpress.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] group-hover:text-[#06162D] transition-colors pt-2 border-t border-[#8EDBFF]/35"
                >
                  Explore Service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* 5. SEO — Crisp White Card with Mini Visual (4 cols) */}
            <Reveal delay={0.14} className="lg:col-span-4">
              <div className="group h-full rounded-3xl bg-white p-7 border border-[#06162D]/10 shadow-[0_14px_38px_-20px_rgba(6,22,45,0.18)] glow-border-hover flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <ServiceIconBadge variant={seo.visualVariant} />
                  <h3 className="text-xl font-bold text-[#06162D]">{seo.title}</h3>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">
                    {seo.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {seo.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-[#E6F7FF] px-2.5 py-1 text-[11px] font-medium text-[#06162D]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={`/services/${seo.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] group-hover:text-[#06162D] transition-colors pt-2 border-t border-[#E6F7FF]"
                >
                  Explore Service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* 6. Digital Marketing — Full-Width Horizontal Spotlight Banner (12 cols) */}
            <Reveal className="lg:col-span-12">
              <div className="group rounded-3xl bg-gradient-to-r from-[#06162D] via-[#0B2242] to-[#06162D] p-7 sm:p-9 text-white border border-[#00D9FF]/25 glow-border-hover">
                <div className="grid gap-8 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <ServiceIconBadge variant={marketing.visualVariant} />
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
                        {marketing.category}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">
                      {marketing.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#8EDBFF]/85 max-w-2xl">
                      {marketing.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {marketing.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full border border-[#8EDBFF]/25 bg-[#06162D]/70 px-3.5 py-1 text-xs text-[#8EDBFF]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <ServiceIllustration variant="marketing" />
                    <div className="flex justify-end">
                      <Link
                        href={`/services/${marketing.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] group-hover:text-white transition-colors"
                      >
                        Explore Digital Marketing
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* E. WHY CHOOSE HYVION TECHNOLOGIES */}
      <section className="relative bg-[#F3FBFF] py-20 sm:py-28 border-y border-[#8EDBFF]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Left Heading Column */}
            <div className="lg:col-span-5">
              <Reveal className="lg:sticky lg:top-28 space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                  The Hyvion Standard
                </p>
                <h2 className="text-3xl font-bold text-[#06162D] sm:text-4xl lg:text-5xl leading-[1.12]">
                  Why Businesses Choose Hyvion
                </h2>
                <p className="text-base leading-relaxed text-[#06162D]/75">
                  We combine design taste, engineering discipline, and transparent communication—delivering digital products that look remarkable and perform reliably over time.
                </p>
                <div className="rounded-2xl border border-[#168BFF]/20 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F7FF] text-[#168BFF]">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#06162D]">
                        Built for Clarity &amp; Longevity
                      </p>
                      <p className="text-xs text-[#06162D]/70">
                        Clean architecture, responsive precision, and honest collaboration.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Animated Feature Stack */}
            <StaggerContainer className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <StaggerItem key={item.id}>
                  <div className="h-full rounded-3xl border border-[#168BFF]/15 bg-white p-6 transition-all duration-300 hover:border-[#00D9FF] hover:shadow-[0_18px_44px_-18px_rgba(22,139,255,0.28)]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#168BFF]">
                        0{idx + 1}
                      </span>
                      <span className="rounded-full bg-[#E6F7FF] px-3 py-1 text-[11px] font-medium text-[#06162D]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#06162D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#06162D]/75">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* F. OUR PROCESS */}
      <section className="relative overflow-hidden bg-[#06162D] py-20 sm:py-28 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
              Our Process
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              From Vision to Reality
            </h2>
            <p className="mt-4 text-base text-[#8EDBFF]/80">
              A structured six-stage workflow designed to keep strategy, visual design, engineering, and post-launch growth aligned.
            </p>
          </Reveal>

          <HomeProcessTimeline />
        </div>
      </section>

      {/* G. PORTFOLIO SECTION */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Portfolio &amp; Capabilities
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#06162D] sm:text-4xl lg:text-5xl">
                Work That Speaks for Itself
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#06162D]/75">
                Explore clearly labeled concept showcases illustrating our architecture, UI craft, and platform capabilities. Verified client case studies will replace these demo showcases as approved.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#06162D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#168BFF]"
              >
                Explore All Work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <HomePortfolioShowcase limit={4} />
        </div>
      </section>

      {/* H. TESTIMONIALS (Honest Editable Placeholders) */}
      <section className="bg-[#E6F7FF]/65 py-20 sm:py-24 border-t border-[#8EDBFF]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
              Client Perspectives
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#06162D] sm:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#06162D]/75">
              We do not publish fabricated reviews or unverified quotes. These editable testimonial slots are ready for verified client feedback.
            </p>
          </Reveal>

          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {TESTIMONIAL_PLACEHOLDERS.map((item) => (
              <StaggerItem key={item.id}>
                <div className="h-full rounded-3xl border border-dashed border-[#168BFF]/35 bg-white/90 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <MessageSquareQuote className="h-7 w-7 text-[#168BFF]" />
                      <span className="rounded-full bg-[#E6F7FF] px-3 py-1 text-[11px] font-semibold text-[#168BFF]">
                        Placeholder Slot
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#06162D]/75 italic">
                      {item.quote}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E6F7FF] pt-4">
                    <p className="text-sm font-semibold text-[#06162D]">
                      {item.authorPlaceholder}
                    </p>
                    <p className="text-xs text-[#06162D]/65">{item.rolePlaceholder}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#168BFF]">
                      <Layers className="h-3 w-3" />
                      {item.projectType}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* I. CALL TO ACTION */}
      <CTASection />
    </>
  );
}
