import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Layers, Lightbulb, Target, Wrench } from "lucide-react";
import { PORTFOLIO_PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { ProjectMockup } from "@/components/ProjectMockup";
import { Reveal } from "@/components/MotionPrimitives";
import { CTASection } from "@/components/CTASection";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8EDBFF] hover:text-[#00D9FF] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#168BFF]/25 border border-[#00D9FF]/35 px-3.5 py-1 text-xs font-semibold text-[#00D9FF]">
                  {project.category}
                </span>
                <span className="rounded-full border border-[#8EDBFF]/30 bg-[#0B2242] px-3.5 py-1 text-xs font-medium text-[#8EDBFF]">
                  {project.demoLabel}
                </span>
              </div>
              <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl leading-[1.1]">
                {project.title}
              </h1>
              <p className="text-base leading-relaxed text-[#8EDBFF]/85">
                {project.summary}
              </p>

              <div className="grid gap-3 sm:grid-cols-2 pt-2 text-xs">
                <div className="rounded-2xl border border-[#8EDBFF]/20 bg-[#0B2242]/70 p-4">
                  <p className="uppercase tracking-wider text-[#8EDBFF]/65">Client</p>
                  <p className="mt-1 font-medium text-white">{project.clientPlaceholder}</p>
                </div>
                <div className="rounded-2xl border border-[#8EDBFF]/20 bg-[#0B2242]/70 p-4">
                  <p className="uppercase tracking-wider text-[#8EDBFF]/65">Engagement</p>
                  <p className="mt-1 font-medium text-white">{project.timelinePlaceholder}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <ProjectMockup project={project} className="shadow-[0_24px_70px_-20px_rgba(0,217,255,0.28)]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Case Study Breakdown */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Technologies Used */}
          <div className="rounded-3xl border border-[#168BFF]/15 bg-[#F3FBFF] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Layers className="h-5 w-5 text-[#168BFF]" />
              <h2 className="text-lg font-bold text-[#06162D]">Technologies Used</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white border border-[#168BFF]/20 px-3.5 py-1.5 text-xs font-semibold text-[#06162D]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Objectives, Challenges, Solutions */}
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-[#168BFF]/15 bg-white p-7 shadow-sm space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F7FF] text-[#168BFF]">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-bold text-[#06162D]">Project Objectives</h2>
              <ul className="space-y-3 text-sm text-[#06162D]/80">
                {project.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#168BFF] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#168BFF]/15 bg-white p-7 shadow-sm space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F7FF] text-[#168BFF]">
                <Wrench className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-bold text-[#06162D]">Key Challenges</h2>
              <ul className="space-y-3 text-sm text-[#06162D]/80">
                {project.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#168BFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#00D9FF]/30 bg-[#06162D] p-7 text-white space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#168BFF]/25 text-[#00D9FF]">
                <Lightbulb className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-bold text-white">Engineered Solutions</h2>
              <ul className="space-y-3 text-sm text-[#8EDBFF]/85">
                {project.solutions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Honest Outcomes Placeholder Box */}
          <div className="rounded-3xl border border-dashed border-[#168BFF]/40 bg-[#E6F7FF]/55 p-7 sm:p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-[#168BFF]">
              <Info className="h-5 w-5" />
              <h2 className="text-lg font-bold text-[#06162D]">
                Project Outcomes (Placeholder — No Fabricated Results)
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-[#06162D]/78">
              {project.outcomesPlaceholder.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          {/* More Showcases */}
          <div className="pt-8 border-t border-[#E6F7FF]">
            <h2 className="text-2xl font-bold text-[#06162D] mb-6">More Showcases</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/portfolio/${rel.slug}`}
                  className="group rounded-3xl border border-[#168BFF]/15 bg-white p-5 glow-border-hover flex flex-col justify-between gap-4"
                >
                  <ProjectMockup project={rel} />
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#168BFF]">{rel.category}</p>
                      <h3 className="text-lg font-bold text-[#06162D] group-hover:text-[#168BFF] transition-colors">
                        {rel.title}
                      </h3>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#168BFF] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Have a Similar Digital Project in Mind?"
        description="Let's discuss your requirements and plan a tailored architecture built for your business."
      />
    </>
  );
}
