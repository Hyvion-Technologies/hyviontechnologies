import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Reveal, TextReveal } from "@/components/MotionPrimitives";
import { ServiceIconBadge, ServiceIllustration } from "@/components/ServiceVisual";
import { CTASection } from "@/components/CTASection";

const PAGE_TITLE = "Services";
const PAGE_DESCRIPTION =
  "Explore Hyvion Technologies services: Custom Website Development, E-commerce Development, Shopify Development, WordPress Development, SEO, and Digital Marketing.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.url}/services`,
  },
  twitter: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_CONFIG.url}/services`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero Banner */}
      <section className="bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Capabilities
            </p>
            <TextReveal delay={0.05}>
              <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
                Digital Solutions That Move Businesses Forward
              </h1>
            </TextReveal>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Six core practices covering custom web engineering, online commerce, CMS publishing, technical SEO, and digital marketing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Capabilities Book: Sticky Sidebar Index + Ruled Editorial Chapters */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Sticky Left Index */}
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#06162D]/55 mb-4">
                Practice Areas
              </p>
              <nav aria-label="Service Sections" className="space-y-1 border-l border-[#06162D]/12 pl-4">
                {SERVICES.map((service, idx) => (
                  <a
                    key={service.slug}
                    href={`#${service.slug}`}
                    className="block py-2 text-sm text-[#06162D]/75 hover:text-[#168BFF] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#168BFF] mr-2">0{idx + 1}</span>
                    {service.shortTitle}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Right Ruled Chapters */}
            <div className="lg:col-span-9 divide-y divide-[#06162D]/12 border-t border-[#06162D]/15">
              {SERVICES.map((service, idx) => (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-28 py-12 sm:py-16 first:pt-8 grid gap-8 lg:grid-cols-12 items-start"
                >
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <ServiceIconBadge variant={service.visualVariant} />
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#168BFF]">
                        0{idx + 1} / {service.category}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                      {service.introduction}
                    </p>

                    <ul className="grid gap-2 sm:grid-cols-2 pt-1 text-sm text-[#06162D]/85">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[#168BFF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-2 rounded-lg bg-[#06162D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#168BFF]"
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

                  <div className="lg:col-span-5 space-y-4">
                    <ServiceIllustration variant={service.visualVariant} />
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#F3FBFF] border border-[#06162D]/10 px-2.5 py-1 text-xs font-medium text-[#06162D]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Not Sure Which Service Fits Best?"
        description="Tell us what you are trying to accomplish and we will recommend a straightforward scope and technical plan."
      />
    </>
  );
}
