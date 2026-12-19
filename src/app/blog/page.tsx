import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { BlogExplorer } from "@/components/BlogExplorer";
import { CTASection } from "@/components/CTASection";

const PAGE_TITLE = "Blog & Insights";
const PAGE_DESCRIPTION =
  "Read technical insights and practical guides from Hyvion Technologies on custom web engineering, Shopify, WordPress, technical SEO, and digital marketing.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.url}/blog`,
  },
  twitter: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
};

export default function BlogPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_CONFIG.url}/blog`,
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
              Blog &amp; Insights
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Notes on Web Engineering, Commerce &amp; Search
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Practical articles from the Hyvion Technologies team on website architecture, Shopify and WordPress maintenance, and technical SEO.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogExplorer />
        </div>
      </section>

      <CTASection />
    </>
  );
}
