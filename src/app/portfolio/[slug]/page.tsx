import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  Layers,
  Lightbulb,
  Target,
  Wrench,
} from "lucide-react";
import { getPublishableProjects, getProjectBySlug } from "@/data/portfolio";
import { SITE_CONFIG } from "@/data/site";
import { ProjectMockup } from "@/components/ProjectMockup";
import { Reveal } from "@/components/MotionPrimitives";
import { CTASection } from "@/components/CTASection";

export function generateStaticParams() {
  return getPublishableProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const title = project.isDemo
    ? `${project.title} — Demo Concept`
    : `${project.title} — Case Study`;
  const ogImage = project.image || "/og-image.png";

  return {
    title,
    description: project.shortDescription,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      type: "article",
      siteName: SITE_CONFIG.name,
      title: `${title} | ${SITE_CONFIG.name}`,
      description: project.shortDescription,
      url: `${SITE_CONFIG.url}/portfolio/${project.slug}`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description: project.shortDescription,
      images: [ogImage],
    },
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

  const related = getPublishableProjects()
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: `${SITE_CONFIG.url}/portfolio`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${SITE_CONFIG.url}/portfolio/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70"
        />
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
                {project.isDemo && (
                  <span className="rounded-full border border-[#8EDBFF]/30 bg-[#0B2242] px-3 py-1 text-xs font-medium text-[#8EDBFF]">
                    {project.demoLabel || "Demo Concept"}
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl leading-[1.1]">
                {project.title}
              </h1>
              <p className="text-base leading-relaxed text-[#8EDBFF]/85">
                {project.summary}
              </p>

              <div className="grid gap-3 sm:grid-cols-2 pt-2 text-xs">
                <div className="rounded-2xl border border-[#8EDBFF]/20 bg-[#0B2242]/70 p-4">
                  <p className="uppercase tracking-wider text-[#8EDBFF]/70">Client</p>
                  <p className="mt-1 font-medium text-white">{project.client}</p>
                </div>
                <div className="rounded-2xl border border-[#8EDBFF]/20 bg-[#0B2242]/70 p-4">
                  <p className="uppercase tracking-wider text-[#8EDBFF]/70">Engagement</p>
                  <p className="mt-1 font-medium text-white">{project.timeline}</p>
                </div>
              </div>

              {(project.url || (project.showRepoLink && project.repoUrl)) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F6FE0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
                    >
                      Visit Live Site
                      <ArrowRight className="h-4 w-4 -rotate-45" />
                    </a>
                  )}
                  {project.showRepoLink && project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#8EDBFF]"
                    >
                      View on GitHub
                    </a>
                  )}
                </div>
              )}
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              {project.image ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#8EDBFF]/25 bg-[#06162D] shadow-[0_24px_70px_-20px_rgba(0,217,255,0.22)]">
                  <Image
                    src={project.image}
                    alt={`${project.title} live website preview`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <ProjectMockup
                  project={project}
                  className="shadow-[0_24px_70px_-20px_rgba(0,217,255,0.28)]"
                />
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Case Study Breakdown */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Technologies Used */}
          <div className="rounded-3xl border border-[#06162D]/12 bg-[#F3FBFF] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Layers className="h-5 w-5 text-[#0B5CC2]" />
              <h2 className="text-lg font-bold text-[#06162D]">Technologies Used</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white border border-[#06162D]/15 px-3.5 py-1.5 text-xs font-semibold text-[#06162D]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Objectives, Challenges, Solutions */}
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-[#06162D]/12 bg-white p-7 shadow-sm space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F7FF] text-[#0B5CC2]">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-bold text-[#06162D]">Project Objectives</h2>
              <ul className="space-y-3 text-sm text-[#06162D]/82">
                {project.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B5CC2] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#06162D]/12 bg-white p-7 shadow-sm space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F7FF] text-[#0B5CC2]">
                <Wrench className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-bold text-[#06162D]">Key Challenges</h2>
              <ul className="space-y-3 text-sm text-[#06162D]/82">
                {project.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0B5CC2]" />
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
              <ul className="space-y-3 text-sm text-[#8EDBFF]/90">
                {project.solutions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Multi-Screen Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                  Interface Gallery
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[#06162D]">
                  Storefront &amp; Platform Screens
                </h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {project.gallery.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-2xl border border-[#06162D]/12 bg-white"
                  >
                    <div className="relative aspect-[16/10] w-full bg-[#06162D]">
                      <Image
                        src={shot.src}
                        alt={`${project.title} — ${shot.caption}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-xs font-medium text-[#06162D]/80 border-t border-[#06162D]/10">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Delivery / Architecture Highlights */}
          <div className="rounded-2xl border border-[#06162D]/12 bg-[#F3FBFF] p-7 sm:p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-[#0B5CC2]">
              <Info className="h-5 w-5" />
              <h2 className="text-lg font-bold text-[#06162D]">
                {project.isDemo ? "Architecture Highlights" : "Deployment & Delivery"}
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-[#06162D]/80">
              {project.outcomes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          {/* More Showcases */}
          <div className="pt-8 border-t border-[#E6F7FF]">
            <h2 className="text-2xl font-bold text-[#06162D] mb-6">More Work</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/portfolio/${rel.slug}`}
                  className="group rounded-3xl border border-[#06162D]/12 bg-white p-5 glow-border-hover flex flex-col justify-between gap-4"
                >
                  {rel.image ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#06162D]/10 bg-[#06162D]">
                      <Image
                        src={rel.image}
                        alt={`${rel.title} preview`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <ProjectMockup project={rel} />
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#0B5CC2]">{rel.category}</p>
                      <h3 className="text-lg font-bold text-[#06162D] group-hover:text-[#0B5CC2] transition-colors">
                        {rel.title}
                      </h3>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#0B5CC2] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Have a Similar Digital Project in Mind?"
        description="Explore our transparent packages or request a custom quote built around your goals."
      />
    </>
  );
}
