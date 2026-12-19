import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { ClientReviewSection } from "@/components/ClientReviewSection";
import { CTASection } from "@/components/CTASection";

const PAGE_TITLE = "Portfolio & Capabilities";
const PAGE_DESCRIPTION =
  "Explore delivered client websites, custom e-commerce platforms, and concept blueprints from Hyvion Technologies across Next.js, Shopify, and WordPress.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.url}/portfolio`,
  },
  twitter: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
};

export default function PortfolioPage() {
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
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Portfolio &amp; Capabilities
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Client Work &amp; Concept Capabilities
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Delivered websites and custom e-commerce builds alongside reference concept showcases across Next.js, Shopify, WordPress, and web applications.
            </p>
          </Reveal>

          <div className="mt-8 inline-flex items-start gap-3 rounded-xl border border-[#8EDBFF]/20 bg-[#081C38] px-4 py-3 text-xs sm:text-sm text-[#8EDBFF]">
            <Info className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
            <span>
              Live client websites appear first, followed by clearly tagged Demo Concept blueprints demonstrating additional platform architectures.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HomePortfolioShowcase />
        </div>
      </section>

      <ClientReviewSection />

      <CTASection
        headline="Want Your Project Featured Next?"
        description="Explore our transparent packages or request a custom quote tailored to your business."
      />
    </>
  );
}
