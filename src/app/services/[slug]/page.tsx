import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Sparkles } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { ServiceIconBadge, ServiceIllustration } from "@/components/ServiceVisual";
import { CTASection } from "@/components/CTASection";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.heroDescription,
    openGraph: {
      title: `${service.title} | ${SITE_CONFIG.name}`,
      description: service.heroDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.heroDescription,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Unique Service Hero Banner */}
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-28 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8EDBFF] hover:text-[#00D9FF] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <ServiceIconBadge variant={service.visualVariant} />
                <span className="rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
                  {service.category}
                </span>
              </div>
              <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85 max-w-2xl">
                {service.heroDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}#project-inquiry`}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-7 py-3.5 text-sm font-semibold text-[#06162D] shadow-[0_0_28px_-6px_rgba(0,217,255,0.75)] transition hover:brightness-105"
                >
                  Start a {service.shortTitle} Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8EDBFF]/35 bg-[#0B2242]/60 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#00D9FF]"
                >
                  View Related Showcases
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-3xl border border-[#00D9FF]/25 bg-[#0B2242]/70 p-6 backdrop-blur-xl space-y-5">
                <ServiceIllustration variant={service.visualVariant} className="p-5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8EDBFF]/75 mb-3">
                    Core Focus Areas
                  </p>
                  <ul className="space-y-2 text-sm text-white">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Introduction & Key Features */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                Overview
              </p>
              <h2 className="text-3xl font-bold text-[#06162D] sm:text-4xl">
                {service.tagline}
              </h2>
              <p className="text-base leading-relaxed text-[#06162D]/78">
                {service.introduction}
              </p>
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#06162D]/60 mb-3">
                  Core Technologies &amp; Standards
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#E6F7FF] px-3.5 py-1.5 text-xs font-semibold text-[#06162D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <StaggerContainer className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {service.features.map((feat) => (
                <StaggerItem key={feat.title}>
                  <div className="h-full rounded-3xl border border-[#168BFF]/15 bg-[#F3FBFF]/75 p-6 glow-border-hover">
                    <Sparkles className="h-5 w-5 text-[#168BFF]" />
                    <h3 className="mt-4 text-lg font-bold text-[#06162D]">{feat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#06162D]/75">
                      {feat.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="bg-[#E6F7FF]/60 py-20 sm:py-24 border-y border-[#8EDBFF]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
              Business Value
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#06162D] sm:text-4xl">
              How {service.shortTitle} Strengthens Your Business
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {service.benefits.map((benefit, idx) => (
              <Reveal key={benefit.title} delay={idx * 0.08}>
                <div className="h-full rounded-3xl bg-white p-7 border border-[#168BFF]/15 shadow-sm">
                  <span className="font-mono text-xs font-bold text-[#168BFF]">
                    BENEFIT 0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#06162D]">{benefit.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#06162D]/75">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific Working Process */}
      <section className="bg-[#06162D] py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
              How We Deliver
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Our {service.shortTitle} Working Process
            </h2>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border border-[#8EDBFF]/20 bg-[#0B2242]/75 p-6 space-y-3"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#168BFF] to-[#00D9FF] font-mono text-xs font-bold text-[#06162D]">
                  {step.step}
                </span>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#8EDBFF]/80">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
              Questions &amp; Answers
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#06162D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#168BFF]/20 bg-[#F3FBFF]/70 p-6 open:bg-white open:shadow-sm transition-all"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base sm:text-lg font-semibold text-[#06162D]">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="h-5 w-5 shrink-0 text-[#168BFF]" />
                    {faq.question}
                  </span>
                  <span className="text-xl text-[#168BFF] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 pl-8 text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#F3FBFF] py-16 sm:py-20 border-t border-[#8EDBFF]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#06162D] mb-8">
            Related Services
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group rounded-3xl border border-[#168BFF]/15 bg-white p-6 glow-border-hover flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <ServiceIconBadge variant={rel.visualVariant} className="h-10 w-10" />
                  <h3 className="text-lg font-bold text-[#06162D] group-hover:text-[#168BFF] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-[#06162D]/75">{rel.shortDescription}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF]">
                  Explore Service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline={`Ready to Elevate Your ${service.shortTitle} Strategy?`}
        description={`Share your goals with Hyvion Technologies and let's plan a clear, scalable ${service.title.toLowerCase()} engagement.`}
        primaryHref={`/contact?service=${encodeURIComponent(service.title)}#project-inquiry`}
      />
    </>
  );
}
