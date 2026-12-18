import type { Metadata } from "next";
import { Reveal } from "@/components/MotionPrimitives";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { ClientReviewSection } from "@/components/ClientReviewSection";
import { CTASection } from "@/components/CTASection";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio — Recent Client Work",
  description:
    "Live client websites and custom online stores built by Hyvion Technologies, including Rang e Rosh, Z COM Networks, Earthlink Broadband, and Asghar Engineering Works.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: `Portfolio — Recent Client Work | ${SITE_CONFIG.name}`,
    description:
      "Live client websites and custom online stores built by Hyvion Technologies.",
  },
  twitter: {
    title: `Portfolio — Recent Client Work | ${SITE_CONFIG.name}`,
    description:
      "Live client websites and custom online stores built by Hyvion Technologies.",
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
              Portfolio
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Recent Client Work
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Live websites and custom online stores we designed, coded, and launched. Click any project to view the screens or open the live site.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HomePortfolioShowcase />
        </div>
      </section>

      <ClientReviewSection />

      <CTASection
        headline="Want to Build Something Similar?"
        description="Check our starting price ranges or send your project details for a clear quote."
      />
    </>
  );
}
