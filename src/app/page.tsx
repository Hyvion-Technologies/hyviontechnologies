import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { HeroVisualStage } from "@/components/HeroVisualStage";
import { HeroSlideIn, Reveal, StaggerContainer, StaggerItem, TextReveal } from "@/components/MotionPrimitives";
import { ServiceIconBadge, ServiceIllustration } from "@/components/ServiceVisual";
import { HomeProcessTimeline } from "@/components/HomeProcessTimeline";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { CTASection } from "@/components/CTASection";
import { getPublishableProjects } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import {
  PROOF_STRIP_ITEMS,
  SHOW_TESTIMONIALS,
  SITE_CONFIG,
  TESTIMONIAL_PLACEHOLDERS,
  WHY_CHOOSE_ITEMS,
} from "@/data/site";

// TODO: Add /public/og-image.png (1200x630) and wire it into openGraph.images & twitter.images
const HOME_TITLE = "Hyvion Technologies | Custom Websites, Shopify & SEO Agency";
const HOME_DESCRIPTION =
  "Hyvion Technologies builds custom-coded websites, e-commerce stores, Shopify and WordPress sites, and runs SEO and digital marketing, all from one coordinated team.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function HomePage() {
  const [webDev, ecommerce, shopify, wordpress, seo, marketing] = SERVICES;
  const hasRealProjects = getPublishableProjects().some((p) => !p.isDemo);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-mesh pt-28 pb-20 sm:pt-36 sm:pb-28 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Editorial Copy — Immediately visible on first paint (transform-only micro-glide) */}
            <HeroSlideIn className="lg:col-span-7 min-w-0 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
                Hyvion Technologies — Innovate. Connect. Grow.
              </p>

              <h1 className="text-[clamp(2.15rem,3.3vw+0.6rem,3.85rem)] font-semibold tracking-tight text-white leading-[1.05] break-words">
                Custom Websites &amp; Stores{" "}
                <span className="text-[#8EDBFF]">Built to Rank and Convert</span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
                Hand-coded websites, Shopify and WordPress stores, and SEO from one team, so your site loads fast, ranks well and turns visitors into customers.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#00D9FF] hover:text-[#06162D] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/30 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8EDBFF] hover:bg-white/5 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </HeroSlideIn>

            {/* Right Interactive 3D Globe Frame */}
            <div className="lg:col-span-5 min-w-0">
              <HeroVisualStage />
            </div>
          </div>
        </div>
      </section>

      {/* PROOF STRIP */}
      <section aria-label="Agency Highlights" className="bg-[#06162D] border-y border-[#8EDBFF]/15 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer
            staggerDelay={0.07}
            className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#8EDBFF]/12"
          >
            {PROOF_STRIP_ITEMS.map((item, idx) => (
              <StaggerItem
                key={item.value}
                className={`py-5 sm:py-6 ${
                  idx % 2 === 0 ? "pr-4 lg:pr-6" : "pl-4 lg:pl-6"
                } ${idx > 0 ? "lg:px-6" : "lg:pl-0"}`}
              >
                <p className="font-display text-sm sm:text-base font-semibold text-white">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8EDBFF]/70">
                  {item.label}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* TRUST / INTRODUCTION SECTION — Editorial Split (No card-in-card clutter) */}
      <section className="bg-white py-20 sm:py-28 border-b border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                About Hyvion
              </p>
              <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.16]">
                Your Technology Partner for Digital Growth
              </h2>
              <p className="text-base leading-relaxed text-[#06162D]/80">
                Hyvion Technologies works with businesses to design, build, and maintain custom websites, custom-coded e-commerce stores, Shopify and WordPress platforms, and practical search and marketing programs.
              </p>
              <p className="text-base leading-relaxed text-[#06162D]/72">
                When design, development, and SEO are handled by one coordinated team, your website stays faster, easier to manage, and aligned with how your customers actually find and evaluate your business.
              </p>

              {/* Founder Attribution */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[#06162D]/10">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#06162D]/15">
                    <Image
                      src={SITE_CONFIG.founder.image}
                      alt={`${SITE_CONFIG.founder.name} — ${SITE_CONFIG.founder.role}`}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#06162D]">
                      {SITE_CONFIG.founder.name}
                    </p>
                    <p className="text-xs text-[#06162D]/65">
                      {SITE_CONFIG.founder.role}, {SITE_CONFIG.name}
                    </p>
                  </div>
                </div>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
                >
                  About our agency
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>

            {/* Hairline-ruled Core Disciplines Index */}
            <StaggerContainer className="lg:col-span-6 lg:pl-8 border-t border-[#06162D]/15 divide-y divide-[#06162D]/12">
              {[
                {
                  num: "01",
                  title: "Custom Websites & Web Applications",
                  detail:
                    "Business websites, corporate platforms, and bespoke web tools built with clean, responsive code.",
                },
                {
                  num: "02",
                  title: "Custom E-commerce Stores, Shopify & WordPress",
                  detail:
                    "Bespoke e-commerce stores engineered from scratch with custom checkout and inventory workflows, alongside Shopify 2.0 themes and WordPress builds.",
                },
                {
                  num: "03",
                  title: "Search Engine Optimization & Digital Marketing",
                  detail:
                    "Technical SEO foundations, on-page structure, social media, and targeted paid acquisition.",
                },
              ].map((row) => (
                <StaggerItem key={row.num} className="py-6 flex items-start gap-5 transition-transform duration-200 hover:translate-x-1">
                  <span className="font-mono text-xs font-semibold text-[#168BFF] pt-1">
                    {row.num}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[#06162D]">{row.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#06162D]/72">
                      {row.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION — Architectural Layout with Visual Variety */}
      <section className="bg-[#F3FBFF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                Services
              </p>
              <TextReveal>
                <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.15]">
                  Digital Solutions That Move Businesses Forward
                </h2>
              </TextReveal>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#06162D] hover:text-[#168BFF] transition-colors"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-6">
            {/* Row 1: Featured 2-Column Split (Dark Navy Custom Web + Clean White E-commerce) */}
            <div className="grid gap-6 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <div className="h-full rounded-2xl bg-[#06162D] p-7 sm:p-8 text-white flex flex-col justify-between gap-6 border border-[#8EDBFF]/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9FF]/40">
                <div className="grid gap-6 sm:grid-cols-12 items-start">
                  <div className="sm:col-span-7 space-y-4">
                    <ServiceIconBadge
                      variant={webDev.visualVariant}
                      className="bg-[#0B2242] border-[#8EDBFF]/25 text-[#00D9FF]"
                    />
                    <h3 className="text-2xl font-semibold text-white">{webDev.title}</h3>
                    <p className="text-sm leading-relaxed text-[#8EDBFF]/82">
                      {webDev.shortDescription}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#8EDBFF]">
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
                <div className="pt-4 border-t border-[#8EDBFF]/15 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#8EDBFF]/65">{webDev.category}</span>
                  <Link
                    href={`/services/${webDev.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8EDBFF] hover:text-white transition-colors"
                  >
                    Explore Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-5">
                <div className="h-full rounded-2xl bg-white p-7 sm:p-8 border border-[#06162D]/10 glow-border-hover flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <ServiceIconBadge variant={ecommerce.visualVariant} />
                    <span className="font-mono text-xs text-[#06162D]/55">{ecommerce.category}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#06162D]">{ecommerce.title}</h3>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">
                    {ecommerce.shortDescription}
                  </p>
                  <ul className="grid grid-cols-1 gap-1.5 pt-1 text-xs text-[#06162D]/80">
                    {ecommerce.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#168BFF]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-[#06162D]/10">
                  <Link
                    href={`/services/${ecommerce.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
                  >
                    Explore Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              </Reveal>
            </div>

            {/* Row 2: Clean Ruled Editorial Directory for Shopify, WordPress, SEO, Digital Marketing */}
            <StaggerContainer className="rounded-2xl bg-white border border-[#06162D]/10 divide-y divide-[#06162D]/10">
              {[shopify, wordpress, seo, marketing].map((service) => (
                <StaggerItem
                  key={service.slug}
                  className="group grid gap-5 p-6 sm:p-7 lg:grid-cols-12 lg:items-center transition-colors hover:bg-[#F3FBFF]/75"
                >
                  <div className="lg:col-span-4 flex items-center gap-4">
                    <ServiceIconBadge variant={service.visualVariant} className="shrink-0 transition-transform duration-200 group-hover:scale-105" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#168BFF]">
                        {service.category}
                      </p>
                      <h3 className="text-lg font-semibold text-[#06162D] group-hover:text-[#168BFF] transition-colors">{service.title}</h3>
                    </div>
                  </div>
                  <p className="lg:col-span-5 text-sm leading-relaxed text-[#06162D]/75">
                    {service.shortDescription}
                  </p>
                  <div className="lg:col-span-3 flex lg:justify-end">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE HYVION — Clean Sticky Editorial Ruled Grid (Not boxed cards) */}
      <section className="bg-white py-20 sm:py-28 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-28 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                  How We Work
                </p>
                <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.15]">
                  Why Businesses Choose Hyvion
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/75">
                  Straightforward communication, dependable code quality, and designs built around your actual goals.
                </p>
              </Reveal>
            </div>

            <StaggerContainer className="lg:col-span-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <StaggerItem key={item.id}>
                  <div className="border-t border-[#06162D]/15 pt-5 space-y-2.5 transition-colors hover:border-[#168BFF]/55">
                    <span className="font-mono text-xs font-semibold text-[#168BFF]">
                      0{idx + 1} / {item.tag}
                    </span>
                    <h3 className="text-lg font-semibold text-[#06162D]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#06162D]/75">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section id="process" className="scroll-mt-20 bg-[#06162D] py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Our Process
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              From Vision to Reality
            </h2>
            <p className="mt-3 text-base text-[#8EDBFF]/80">
              Six clear phases from initial discovery through post-launch support.
            </p>
          </Reveal>

          <HomeProcessTimeline />
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                Selected Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl">
                Work That Speaks for Itself
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#06162D]/72">
                {hasRealProjects
                  ? "Selected client work and concept showcases."
                  : "Demo concept showcases illustrating our architecture and interface standards. Verified client case studies will be added here as approved."}
              </p>
            </Reveal>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/portfolio#client-review"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
              >
                Leave a project review
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#06162D] hover:text-[#168BFF] transition-colors"
              >
                Explore all projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <HomePortfolioShowcase limit={4} />
        </div>
      </section>

      {/* TESTIMONIALS — Hidden until real client reviews are enabled via SHOW_TESTIMONIALS */}
      {SHOW_TESTIMONIALS && TESTIMONIAL_PLACEHOLDERS.length > 0 && (
        <section className="bg-[#F3FBFF] py-20 sm:py-24 border-t border-[#06162D]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                Client Feedback
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl">
                What Our Clients Say
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#06162D]/72">
                We publish only verified client reviews. These sections are reserved for approved feedback as engagements conclude.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 border-t border-[#06162D]/15 pt-8">
              {TESTIMONIAL_PLACEHOLDERS.map((item) => (
                <div key={item.id} className="flex flex-col justify-between space-y-6">
                  <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="border-t border-[#06162D]/10 pt-4">
                    <p className="text-sm font-semibold text-[#06162D]">
                      {item.authorPlaceholder}
                    </p>
                    <p className="text-xs text-[#06162D]/60">
                      {item.rolePlaceholder} — {item.projectType}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CALL TO ACTION */}
      <CTASection />
    </>
  );
}
