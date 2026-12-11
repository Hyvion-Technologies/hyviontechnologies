import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Eye, HeartHandshake, Layers, Quote, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { CTASection } from "@/components/CTASection";
import { SITE_CONFIG, WHY_CHOOSE_ITEMS } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hyvion Technologies—our story, mission, vision, values, and modern technology approach to building scalable digital solutions.",
};

const VALUES = [
  {
    icon: Sparkles,
    title: "Craft Over Shortcuts",
    description:
      "Every interface, line of code, and SEO detail is built with care so your digital presence stands out for the right reasons.",
  },
  {
    icon: HeartHandshake,
    title: "Honest Partnership",
    description:
      "We communicate transparently on scope, trade-offs, timelines, and outcomes—never relying on inflated promises or jargon.",
  },
  {
    icon: Cpu,
    title: "Pragmatic Innovation",
    description:
      "We adopt modern frameworks, 3D visuals, and automation where they genuinely elevate user experience and maintainability.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Reliability",
    description:
      "Security, accessibility, responsive polish, and clean documentation are standard expectations on every delivery.",
  },
];

const TECH_PILLARS = [
  {
    area: "Frontend & Web Applications",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    area: "Commerce & CMS Platforms",
    stack: ["Shopify Online Store 2.0", "Liquid", "WordPress", "Elementor", "Headless APIs"],
  },
  {
    area: "Search & Digital Growth",
    stack: ["Technical SEO", "Schema JSON-LD", "Core Web Vitals", "GA4", "Paid Acquisition"],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-28 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
              About Hyvion Technologies
            </span>
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
              Engineering Digital Clarity for{" "}
              <span className="text-gradient-light">Modern Businesses</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Hyvion Technologies is a software development and digital solutions agency built around a simple conviction: great technology should feel effortless, look unmistakable, and drive measurable momentum.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Our Story
              </p>
              <h2 className="text-3xl font-bold text-[#06162D] sm:text-4xl">
                Bridging Creative Craft, Software Engineering &amp; Digital Growth
              </h2>
              <p className="text-base leading-relaxed text-[#06162D]/78">
                Too often, growing businesses are forced to stitch together separate vendors—one for branding, another for web or e-commerce development, and a third for SEO and marketing. The result is fragmented websites that look generic or struggle to convert.
              </p>
              <p className="text-base leading-relaxed text-[#06162D]/75">
                Hyvion Technologies was created to unify those disciplines under one roof. Under our guiding ethos—<strong className="text-[#06162D]">Innovate. Connect. Grow.</strong>—we design and engineer cohesive digital ecosystems where visual identity, technical performance, and acquisition strategy reinforce each other from the very first blueprint.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative rounded-[2rem] bg-[#06162D] p-8 text-white overflow-hidden border border-[#8EDBFF]/20">
                <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#168BFF]/30 blur-3xl" />
                <div className="relative space-y-6">
                  <div className="flex items-center gap-3">
                    <Compass className="h-6 w-6 text-[#00D9FF]" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
                      Guiding Pillars
                    </span>
                  </div>
                  <div className="grid gap-4">
                    {[
                      {
                        label: "Innovate",
                        text: "Apply modern software architecture and refined UI craft to solve real business challenges.",
                      },
                      {
                        label: "Connect",
                        text: "Create intuitive websites, storefronts, and brand touchpoints that resonate with customers.",
                      },
                      {
                        label: "Grow",
                        text: "Pair technical SEO, conversion UX, and digital marketing for sustainable long-term momentum.",
                      },
                    ].map((p) => (
                      <div
                        key={p.label}
                        className="rounded-2xl border border-[#8EDBFF]/15 bg-[#0B2242]/80 p-4"
                      >
                        <p className="font-display text-base font-bold text-[#00D9FF]">{p.label}</p>
                        <p className="mt-1 text-sm text-[#8EDBFF]/85">{p.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership — CEO & Founder */}
      <section className="relative overflow-hidden bg-ice-mesh py-20 sm:py-28 border-t border-[#8EDBFF]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] bg-[#06162D] p-7 sm:p-12 text-white border border-[#00D9FF]/25 shadow-[0_30px_90px_-24px_rgba(6,22,45,0.5)] lg:grid-cols-12 lg:items-center relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-60" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#168BFF]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 left-10 h-52 w-52 rounded-full bg-[#00D9FF]/20 blur-3xl"
            />

            {/* Portrait */}
            <Reveal className="relative lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-[1.75rem] bg-gradient-to-br from-[#8EDBFF] via-[#168BFF] to-[#00D9FF] opacity-65 blur-sm"
                />
                <div className="relative overflow-hidden rounded-3xl border border-[#8EDBFF]/35 bg-[#0B2242] aspect-[4/5]">
                  <Image
                    src={SITE_CONFIG.founder.image}
                    alt={`${SITE_CONFIG.founder.name} — ${SITE_CONFIG.founder.role} of ${SITE_CONFIG.name}`}
                    fill
                    sizes="(max-width: 1024px) 340px, 380px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="glass-dark absolute -bottom-4 left-4 right-4 rounded-2xl px-4 py-3 text-center shadow-lg">
                  <p className="font-display text-sm font-bold text-white">
                    {SITE_CONFIG.founder.name}
                  </p>
                  <p className="text-xs font-medium text-[#00D9FF]">
                    {SITE_CONFIG.founder.role}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Founder Message */}
            <Reveal delay={0.1} className="relative lg:col-span-7 space-y-6 pt-4 lg:pt-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
                Leadership
              </span>
              <div>
                <h2 className="text-3xl font-bold sm:text-4xl text-white">
                  {SITE_CONFIG.founder.name}
                </h2>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
                  {SITE_CONFIG.founder.role} — {SITE_CONFIG.name}
                </p>
              </div>

              <blockquote className="relative rounded-2xl border border-[#8EDBFF]/20 bg-[#0B2242]/75 p-6">
                <Quote className="h-6 w-6 text-[#00D9FF] mb-3" />
                <p className="text-base sm:text-lg leading-relaxed text-white/95">
                  &ldquo;{SITE_CONFIG.founder.quote}&rdquo;
                </p>
              </blockquote>

              <p className="text-sm sm:text-base leading-relaxed text-[#8EDBFF]/85">
                {SITE_CONFIG.founder.bio}
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact#project-inquiry"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-6 py-3 text-sm font-semibold text-[#06162D] transition hover:brightness-105"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#8EDBFF]/35 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#00D9FF]"
                >
                  Explore Capabilities
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F3FBFF] py-20 sm:py-24 border-y border-[#8EDBFF]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl bg-white p-8 sm:p-10 border border-[#168BFF]/15 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#168BFF] to-[#00D9FF] text-white">
                  <Target className="h-6 w-6" />
                </span>
                <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-[#06162D]">Our Mission</h2>
                <p className="mt-4 text-base leading-relaxed text-[#06162D]/78">
                  To empower businesses with thoughtfully engineered websites, e-commerce platforms, and digital growth strategies that elevate brand credibility, streamline customer experiences, and scale reliably as organizations evolve.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-[#06162D] p-8 sm:p-10 text-white border border-[#00D9FF]/25">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#168BFF]/25 text-[#00D9FF] border border-[#00D9FF]/35">
                  <Eye className="h-6 w-6" />
                </span>
                <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-white">Our Vision</h2>
                <p className="mt-4 text-base leading-relaxed text-[#8EDBFF]/85">
                  To be recognized globally as a trusted, design-forward technology partner—known for turning complex ideas into fast, future-ready digital products built with transparency and lasting craft.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#06162D] sm:text-4xl">
              Principles That Guide Every Project
            </h2>
          </Reveal>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => (
              <StaggerItem key={val.title}>
                <div className="h-full rounded-3xl border border-[#168BFF]/15 bg-[#F3FBFF]/70 p-6 glow-border-hover">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#168BFF] shadow-sm border border-[#168BFF]/15">
                    <val.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-[#06162D]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#06162D]/75">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Technology & Innovation + Why Work With Us */}
      <section className="relative overflow-hidden bg-[#06162D] py-20 sm:py-28 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Tech Stack */}
          <div>
            <Reveal className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
                Technology &amp; Innovation
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Modern Tools Selected for Speed and Longevity
              </h2>
              <p className="mt-3 text-base text-[#8EDBFF]/80">
                We choose proven, maintainable technologies tailored to your operational needs rather than forcing every client into a one-size-fits-all template.
              </p>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {TECH_PILLARS.map((pillar) => (
                <div
                  key={pillar.area}
                  className="rounded-3xl border border-[#8EDBFF]/20 bg-[#0B2242]/80 p-6 space-y-4"
                >
                  <div className="flex items-center gap-2 text-[#00D9FF]">
                    <Layers className="h-4 w-4" />
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.area}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pillar.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#8EDBFF]/25 bg-[#06162D] px-3 py-1 text-xs text-[#8EDBFF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Work With Us */}
          <div className="border-t border-[#8EDBFF]/15 pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
                  Why Work With Us
                </p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  A Dedicated Partner From Strategy Through Growth
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] hover:text-white transition-colors"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#8EDBFF]/15 bg-[#0B2242]/60 p-5"
                >
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8EDBFF]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
