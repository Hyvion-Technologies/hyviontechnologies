import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { GENERAL_FAQS } from "@/data/faq";
import { PricingExperience } from "@/components/PricingExperience";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_TITLE = "Pricing & Packages";
const PAGE_DESCRIPTION =
  "Transparent PKR and USD pricing for custom websites, Next.js apps, e-commerce stores, Shopify, WordPress, SEO, and digital marketing from Hyvion Technologies.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.url}/pricing`,
  },
  twitter: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
};

export default function PricingPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Pricing",
        item: `${SITE_CONFIG.url}/pricing`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GENERAL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Pricing &amp; Packages
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Clear Starting Rates for Websites, E-commerce &amp; Growth
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Compare packages and service ranges in PKR or USD before we scope your exact deliverables. No hidden retainer lock-ins.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Packages, Service Table, Add-ons & Terms */}
      <section className="bg-[#F3FBFF]/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingExperience />
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="bg-white py-20 sm:py-24 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
              Questions &amp; Answers
            </p>
            <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#06162D]/72 max-w-2xl mx-auto">
              Answers on timelines, payment structure, revisions, hosting, code ownership, and post-launch care.
            </p>
          </Reveal>

          <FaqAccordion faqs={GENERAL_FAQS} />
        </div>
      </section>
    </>
  );
}
