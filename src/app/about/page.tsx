import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  KeyRound,
  LifeBuoy,
  MessageSquare,
  Palette,
  ShieldCheck,
  Smartphone,
  Target,
  Wrench,
} from "lucide-react";
import { HeroSlideIn, ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { TechLogoBadge } from "@/components/BrandIcons";
import { CTASection } from "@/components/CTASection";
import { SITE_CONFIG, WHY_CHOOSE_ITEMS } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hyvion Technologies—our Lahore-based remote team, founder Muhammad Zain Shabbir, mission, values, and technology approach.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${SITE_CONFIG.name}`,
    description:
      "Learn about Hyvion Technologies—our story, leadership, mission, values, and technology approach.",
  },
  twitter: {
    title: `About Us | ${SITE_CONFIG.name}`,
    description:
      "Learn about Hyvion Technologies—our story, leadership, mission, values, and technology approach.",
  },
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Clean Craft Over Shortcuts",
    description:
      "We pay attention to layout, typography, clean code, and SEO fundamentals rather than shipping rushed templates.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "We give honest estimates, explain technical choices in plain language, and share real staging links each week.",
  },
  {
    icon: Wrench,
    title: "Practical Stack Choices",
    description:
      "We pick tools that fit your team's workflow and stay easy to edit and maintain years after launch.",
  },
  {
    icon: LifeBuoy,
    title: "Support After Launch",
    description:
      "Responsive testing, accessibility checks, security headers, and reliable support after launch come standard.",
  },
];

const TECH_PILLARS = [
  {
    area: "Web Applications & Frontends",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    area: "Commerce & Content Platforms",
    stack: ["Custom E-commerce", "Stripe & JazzCash", "Shopify", "WordPress", "Elementor", "WooCommerce"],
  },
  {
    area: "Search & Digital Marketing",
    stack: ["Google Search Console", "GA4", "Meta Ads", "Google Ads", "Schema JSON-LD"],
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE_CONFIG.url}/about` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero Banner */}
      <section className="relative bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroSlideIn className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              About Hyvion Technologies
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              A Small, Focused Team Building Fast Websites and Online Stores
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              We operate remotely from Lahore, Pakistan, helping local and international businesses launch clean websites, stores, and practical SEO without bloated agency overhead.
            </p>
          </HeroSlideIn>
        </div>
      </section>

      {/* Our Story — Editorial Two-Column Narrative */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                Our Story
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.16]">
                Bringing Design, Engineering &amp; Growth Together
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#06162D]/80">
              <p>
                Many businesses split their website work across separate freelancers: one person designs mockups, another builds the site, and someone else tries to fix SEO months later. Things slip through the cracks and every change takes weeks.
              </p>
              <p>
                We started Hyvion Technologies to keep design, code, and search under one roof. You deal directly with the team building your site from kickoff to launch and ongoing support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership — CEO & Founder (Clean Editorial Spread, No Neon Blobs) */}
      <section className="bg-[#06162D] py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Portrait */}
            <ImageReveal className="lg:col-span-5">
              <div className="mx-auto max-w-[340px] lg:mx-0">
                <div className="relative overflow-hidden rounded-2xl border border-[#8EDBFF]/25 bg-[#0B2242] aspect-[4/5]">
                  <Image
                    src={SITE_CONFIG.founder.image}
                    alt={`${SITE_CONFIG.founder.name}, ${SITE_CONFIG.founder.role} of ${SITE_CONFIG.name}`}
                    fill
                    sizes="(max-width: 1024px) 340px, 380px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 border-l-2 border-[#00D9FF] pl-4">
                  <p className="font-display text-lg font-semibold text-white">
                    {SITE_CONFIG.founder.name}
                  </p>
                  <p className="text-xs font-mono uppercase tracking-[0.15em] text-[#8EDBFF]">
                    {SITE_CONFIG.founder.role}
                  </p>
                </div>
              </div>
            </ImageReveal>

            {/* Founder Message */}
            <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
                Leadership
              </p>
              <blockquote className="text-xl sm:text-2xl font-display font-medium leading-relaxed text-white">
                &ldquo;{SITE_CONFIG.founder.quote}&rdquo;
              </blockquote>
              <p className="text-sm sm:text-base leading-relaxed text-[#8EDBFF]/82 max-w-2xl">
                {SITE_CONFIG.founder.bio}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact#project-inquiry"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#168BFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#8EDBFF]"
                >
                  Explore Capabilities
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision — Clean Ruled Two-Column Split */}
      <section className="bg-[#F3FBFF] py-20 sm:py-24 border-b border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:divide-x md:divide-[#06162D]/12">
            <div className="space-y-4 md:pr-10">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#0B5FC7]">
                <Target className="h-4 w-4" aria-hidden="true" />
                Our Mission
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
                Build Websites That Actually Bring In Business
              </h2>
              <p className="text-base leading-relaxed text-[#06162D]/78">
                Deliver clean websites, reliable online stores, and practical SEO that build customer trust and stay easy to manage as your business grows.
              </p>
            </div>

            <div className="space-y-4 md:pl-10">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#0B5FC7]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Our Vision
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
                Be the Web Team Clients Keep Coming Back To
              </h2>
              <p className="text-base leading-relaxed text-[#06162D]/78">
                Stay a dependable remote partner known for straightforward pricing, clean code, and honest post-launch support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values — Ruled Editorial Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl">
              How We Approach Every Project
            </h2>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="border-t border-[#06162D]/15 pt-5 space-y-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E6F7FF] text-[#0B5FC7]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-[#06162D]">{val.title}</h3>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology & Why Work With Us */}
      <section className="bg-[#F3FBFF] py-20 sm:py-24 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                Technology Stack
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
                Proven Tools Chosen for Maintainability
              </h2>
              <p className="text-sm leading-relaxed text-[#06162D]/75">
                We match the technical stack to your operational needs rather than forcing every client onto one platform.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#06162D]/12 border-t border-[#06162D]/15">
              {TECH_PILLARS.map((pillar) => (
                <div key={pillar.area} className="py-5 grid gap-3 sm:grid-cols-12 sm:items-center">
                  <h3 className="sm:col-span-5 text-base font-semibold text-[#06162D]">
                    {pillar.area}
                  </h3>
                  <div className="sm:col-span-7 flex flex-wrap gap-2">
                    {pillar.stack.map((tech) => (
                      <TechLogoBadge key={tech} name={tech} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#06162D]/12 pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                  Why Work With Us
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#06162D]">
                  What You Can Expect
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const Icon =
                  [MessageSquare, Wrench, Palette, Smartphone, KeyRound, LifeBuoy][idx] ??
                  MessageSquare;
                return (
                  <div key={item.id} className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-[#168BFF]/20 text-[#0B5FC7]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-[#06162D]">{item.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#06162D]/75">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
