import type { Metadata } from "next";
import { Briefcase, CheckCircle2, Info, MapPin, Sparkles, Users } from "lucide-react";
import { CAREER_BENEFITS, PLACEHOLDER_OPENINGS } from "@/data/careers";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { CareersApplicationForm } from "@/components/CareersApplicationForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore careers, company culture, benefits, and sample role opportunities at Hyvion Technologies.",
};

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
              Careers at Hyvion Technologies
            </span>
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
              Build Digital Products You&apos;re{" "}
              <span className="text-gradient-light">Proud to Sign</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              We&apos;re building a team of thoughtful engineers, designers, commerce specialists, and growth strategists who care deeply about quality and clarity.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why Join Hyvion & Culture */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Why Join Hyvion
              </p>
              <h2 className="text-3xl font-bold text-[#06162D] sm:text-4xl">
                A Culture Built on Craft, Autonomy &amp; Respect
              </h2>
              <p className="text-base leading-relaxed text-[#06162D]/78">
                At Hyvion Technologies, great work comes from clear expectations, collaborative critique, and modern tools—not endless meetings or rushed templates.
              </p>
              <div className="rounded-2xl bg-[#06162D] p-6 text-white space-y-3">
                <div className="flex items-center gap-2 text-[#00D9FF]">
                  <Users className="h-5 w-5" />
                  <span className="text-sm font-semibold">How We Work Together</span>
                </div>
                <p className="text-sm leading-relaxed text-[#8EDBFF]/85">
                  Designers, developers, and SEO strategists collaborate from kickoff to launch so every decision considers visual quality, performance, and business impact together.
                </p>
              </div>
            </Reveal>

            <StaggerContainer className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {CAREER_BENEFITS.map((benefit) => (
                <StaggerItem key={benefit.title}>
                  <div className="h-full rounded-3xl border border-[#168BFF]/15 bg-[#F3FBFF]/75 p-6 glow-border-hover">
                    <Sparkles className="h-5 w-5 text-[#168BFF]" />
                    <h3 className="mt-4 text-lg font-bold text-[#06162D]">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#06162D]/75">
                      {benefit.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Current Job Openings (Placeholder Listings) */}
      <section className="bg-[#F3FBFF] py-20 sm:py-24 border-y border-[#8EDBFF]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Opportunities
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#06162D] sm:text-4xl">
                Current Openings
              </h2>
            </div>
            <div className="inline-flex items-start gap-2.5 rounded-2xl border border-[#168BFF]/25 bg-white px-4 py-3 text-xs text-[#06162D]/80 max-w-md">
              <Info className="h-4 w-4 shrink-0 text-[#168BFF] mt-0.5" />
              <span>
                The roles below are clearly marked placeholder templates until live vacancies are published. General applications are always welcome.
              </span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PLACEHOLDER_OPENINGS.map((job) => (
              <div
                key={job.id}
                className="rounded-3xl border border-[#168BFF]/15 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-[#E6F7FF] px-3 py-1 font-semibold text-[#168BFF]">
                      {job.department}
                    </span>
                    <span className="rounded-full border border-[#06162D]/15 px-3 py-1 text-[#06162D]/70">
                      Placeholder Listing
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#06162D]">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-xs text-[#06162D]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#168BFF]" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#168BFF]" />
                      {job.type}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">{job.summary}</p>
                  <ul className="space-y-1.5 text-xs text-[#06162D]/80">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#168BFF] mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E6F7FF] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-[#F3FBFF] px-2.5 py-1 text-[11px] font-medium text-[#06162D]/75"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#apply-form"
                    className="text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
                  >
                    Apply Below &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply-form" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[#168BFF]/20 bg-white p-7 sm:p-10 shadow-[0_20px_60px_-24px_rgba(6,22,45,0.18)]">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Apply Now
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#06162D]">
                Send Your Application
              </h2>
              <p className="mt-2 text-sm text-[#06162D]/75">
                Share your background and portfolio links—we review every thoughtful introduction.
              </p>
            </div>
            <CareersApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
