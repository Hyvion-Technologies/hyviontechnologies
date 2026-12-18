import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PROCESS_STEPS } from "@/data/site";
import { HomeProcessTimeline } from "@/components/HomeProcessTimeline";
import { Reveal, StaggerContainer, StaggerItem, TextReveal } from "@/components/MotionPrimitives";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How Hyvion Technologies takes websites, custom e-commerce stores, Shopify & WordPress builds, and SEO projects from discovery to launch and ongoing growth.",
  alternates: { canonical: "/process" },
};

const PHASE_DETAILS = [
  {
    number: "01",
    title: "Discover",
    summary:
      "We start by understanding your business model, audience, competitors, existing site or store, and practical goals before proposing a single solution.",
    activities: [
      "Stakeholder kickoff & requirement gathering",
      "Audit of existing website, store, or analytics",
      "Clear definition of success criteria and scope",
    ],
    deliverable: "Project Brief & Scope Outline",
  },
  {
    number: "02",
    title: "Strategize",
    summary:
      "We turn requirements into an actionable blueprint covering sitemap hierarchy, technical architecture, platform choice, and delivery milestones.",
    activities: [
      "Sitemap & user-journey mapping",
      "Tech stack selection (Next.js, Custom E-commerce, Shopify, or WordPress)",
      "SEO URL structure & milestone schedule",
    ],
    deliverable: "Architecture Plan & Timeline",
  },
  {
    number: "03",
    title: "Design",
    summary:
      "We craft clean, responsive page layouts and interface systems tailored to your brand identity so visitors can navigate and convert effortlessly.",
    activities: [
      "Typography, spacing, and brand component system",
      "Desktop, tablet, and mobile layout design",
      "Interactive review and feedback iterations",
    ],
    deliverable: "Interactive Design Prototype",
  },
  {
    number: "04",
    title: "Develop",
    summary:
      "Our engineers build the frontend, backend integrations, custom checkout or CMS templates, and performance foundations with clean, maintainable code.",
    activities: [
      "Modular, type-safe frontend & API engineering",
      "Payment, inventory, CMS, or third-party integrations",
      "Semantic HTML, accessibility, and speed optimization",
    ],
    deliverable: "Staging Build & Codebase",
  },
  {
    number: "05",
    title: "Launch",
    summary:
      "Before going live, we verify every page, form, link, and responsive breakpoint across devices so deployment is smooth and predictable.",
    activities: [
      "Cross-browser & mobile breakpoint QA (320px–1920px)",
      "Technical SEO check: canonicals, sitemap, schema, redirects",
      "Production deployment, HTTPS & security headers check",
    ],
    deliverable: "QA Sign-Off & Production Release",
  },
  {
    number: "06",
    title: "Grow",
    summary:
      "Launch is the starting line. We stay available for ongoing maintenance, technical SEO improvements, conversion refinements, and digital marketing.",
    activities: [
      "Post-launch monitoring & priority support",
      "Ongoing SEO, content, and campaign alignment",
      "Iterative feature additions as your business scales",
    ],
    deliverable: "Ongoing Support & Optimization",
  },
] as const;

export default function ProcessPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              How We Work
            </p>
            <TextReveal>
              <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
                From Vision to Reality — A Clear Six-Stage Process
              </h1>
            </TextReveal>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Every project at Hyvion Technologies follows a structured, transparent workflow so you always know what is being built, why it matters, and what ships next.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Overview */}
      <section className="bg-[#06162D] py-16 sm:py-20 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HomeProcessTimeline />
        </div>
      </section>

      {/* Detailed 6-Phase Breakdown */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
              Stage by Stage
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl">
              What Happens at Each Phase
            </h2>
          </Reveal>

          <StaggerContainer className="divide-y divide-[#06162D]/12 border-t border-[#06162D]/15">
            {PHASE_DETAILS.map((phase) => (
              <StaggerItem
                key={phase.number}
                className="py-10 sm:py-12 grid gap-8 lg:grid-cols-12 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#168BFF]">
                    Phase {phase.number}
                  </span>
                  <h3 className="text-2xl font-semibold text-[#06162D]">
                    {phase.title}
                  </h3>
                  <p className="pt-1 font-mono text-xs text-[#06162D]/60">
                    Deliverable: <span className="text-[#06162D] font-medium">{phase.deliverable}</span>
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                    {phase.summary}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <ul className="space-y-2.5 text-sm text-[#06162D]/82">
                    {phase.activities.map((act) => (
                      <li key={act} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#168BFF] mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Working Standards Strip */}
      <section className="bg-[#F3FBFF] py-16 sm:py-20 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="border-t border-[#06162D]/15 pt-5 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#168BFF]">01 / TRANSPARENCY</p>
              <h3 className="text-lg font-semibold text-[#06162D]">Direct Communication</h3>
              <p className="text-sm text-[#06162D]/75">
                Clear milestone updates and staging previews so you review real progress—not slide decks.
              </p>
            </div>
            <div className="border-t border-[#06162D]/15 pt-5 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#168BFF]">02 / QUALITY</p>
              <h3 className="text-lg font-semibold text-[#06162D]">Tested Before Handover</h3>
              <p className="text-sm text-[#06162D]/75">
                Every release is checked across desktop and mobile widths, form flows, and SEO fundamentals.
              </p>
            </div>
            <div className="border-t border-[#06162D]/15 pt-5 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#168BFF]">03 / OWNERSHIP</p>
              <h3 className="text-lg font-semibold text-[#06162D]">Clean Code &amp; Documentation</h3>
              <p className="text-sm text-[#06162D]/75">
                You own your repository, content, and domain setup—with straightforward support whenever you need it.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#06162D]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#06162D]/75">
              Want to see how this process applies to {PROCESS_STEPS.length} stages on your project?
            </p>
            <Link
              href="/contact#project-inquiry"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
            >
              Discuss your timeline
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
