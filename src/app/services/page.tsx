import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "@/components/MotionPrimitives";
import { ServiceIconBadge, ServiceIllustration } from "@/components/ServiceVisual";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Hyvion Technologies services: Custom Website Development, E-commerce Development, Shopify Development, WordPress Development, SEO, and Digital Marketing.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
              Full-Spectrum Capabilities
            </span>
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
              Digital Solutions That{" "}
              <span className="text-gradient-light">Move Businesses Forward</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Every service is tailored around your business model, audience expectations, and long-term scalability. Explore each capability in detail below.
            </p>
          </Reveal>

          {/* Quick Jump Pills */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {SERVICES.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="rounded-full border border-[#8EDBFF]/25 bg-[#0B2242]/70 px-4 py-2 text-xs font-medium text-[#8EDBFF] transition hover:border-[#00D9FF] hover:text-white"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Alternating Service Sections */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {SERVICES.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <Reveal key={service.slug}>
                <div
                  id={service.slug}
                  className="scroll-mt-28 grid gap-10 rounded-[2rem] border border-[#168BFF]/15 bg-gradient-to-br from-white via-[#F3FBFF]/75 to-white p-6 sm:p-10 lg:grid-cols-12 lg:items-center shadow-[0_18px_50px_-24px_rgba(6,22,45,0.16)]"
                >
                  <div className={isEven ? "lg:col-span-7 space-y-5" : "lg:col-span-7 lg:order-2 space-y-5"}>
                    <div className="flex items-center gap-3">
                      <ServiceIconBadge variant={service.visualVariant} />
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#168BFF]">
                        0{idx + 1} / {service.category}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#06162D]">
                      {service.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#06162D]/78">
                      {service.introduction}
                    </p>

                    <div className="grid gap-2.5 sm:grid-cols-2 pt-2">
                      {service.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 border border-[#8EDBFF]/40 text-sm font-medium text-[#06162D]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#168BFF]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#06162D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#168BFF]"
                      >
                        Explore {service.shortTitle}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}#project-inquiry`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D] transition-colors"
                      >
                        Request a Quote
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className={isEven ? "lg:col-span-5 space-y-4" : "lg:col-span-5 lg:order-1 space-y-4"}>
                    <ServiceIllustration variant={service.visualVariant} className="p-6" />
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[#E6F7FF] px-3 py-1 text-xs font-medium text-[#06162D]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTASection
        headline="Not Sure Which Solution Fits Best?"
        description="Tell us about your business goals and we will recommend a clear, practical roadmap tailored to your timeline and priorities."
      />
    </>
  );
}
