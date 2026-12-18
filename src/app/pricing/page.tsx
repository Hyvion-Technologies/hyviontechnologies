import type { Metadata } from "next";
import { HeroSlideIn, Reveal } from "@/components/MotionPrimitives";
import { PricingExperience } from "@/components/PricingExperience";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GENERAL_FAQS, buildFaqJsonLd } from "@/data/faq";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing & Packages (PKR & USD)",
  description:
    "Transparent 2026 pricing ranges in PKR and USD for custom Next.js websites, e-commerce stores, Shopify, WordPress, SEO, and digital marketing by Hyvion Technologies.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: `Pricing & Packages (PKR & USD) | ${SITE_CONFIG.name}`,
    description:
      "Transparent 2026 pricing ranges in PKR and USD for custom Next.js websites, e-commerce stores, Shopify, WordPress, SEO, and digital marketing.",
  },
  twitter: {
    title: `Pricing & Packages (PKR & USD) | ${SITE_CONFIG.name}`,
    description:
      "Transparent 2026 pricing ranges in PKR and USD for custom Next.js websites, e-commerce stores, Shopify, WordPress, SEO, and digital marketing.",
  },
};

export default function PricingPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Pricing",
        item: `${SITE_CONFIG.url}/pricing`,
      },
    ],
  };

  const faqJsonLd = buildFaqJsonLd(GENERAL_FAQS);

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
          <HeroSlideIn className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Pricing &amp; Packages
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Clear Starting Ranges, No Hidden Surprises
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Compare website packages, individual services, and add-ons in PKR or USD. Every quote is scoped around what your business actually needs.
            </p>
          </HeroSlideIn>
        </div>
      </section>

      {/* Main Interactive Pricing Experience */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingExperience />
        </div>
      </section>

      {/* Pricing & Project FAQs */}
      <section className="bg-[#F3FBFF] py-20 sm:py-24 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
              Common Questions
            </p>
            <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#06162D]/75">
              Everything you need to know about timelines, payments, revisions, hosting, and code ownership.
            </p>
          </Reveal>

          <FaqAccordion faqs={GENERAL_FAQS} />
        </div>
      </section>
    </>
  );
}
