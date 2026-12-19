import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { CTASection } from "@/components/CTASection";

const PAGE_TITLE = "Careers";
const PAGE_DESCRIPTION =
  "Join Hyvion Technologies. We work remotely from Lahore, Pakistan and welcome open applications from web developers, UI designers, and SEO specialists.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/careers" },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.url}/careers`,
  },
  twitter: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
};

export default function CareersPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Careers",
        item: `${SITE_CONFIG.url}/careers`,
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
              Careers
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Work Remotely With Hyvion Technologies
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              We are a remote-first digital engineering team based in Lahore, Pakistan. While we do not have scheduled public openings listed right now, we always welcome strong portfolios and CVs.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#06162D]/12 bg-[#F3FBFF] p-8 sm:p-10 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B5CC2]">
              Open Applications — Coming Soon
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
              Send Your CV &amp; Portfolio
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/80">
              If you specialize in Next.js / TypeScript, Shopify Liquid, WordPress &amp; Elementor, UI/UX design, or technical SEO and want to collaborate on upcoming client projects, email your CV and links to live work directly to our team.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent("Career Application — Hyvion Technologies")}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F6FE0] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#06162D]"
              >
                <Mail className="h-4 w-4" />
                Send your CV to {SITE_CONFIG.contact.email}
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06162D] hover:text-[#0B5CC2] transition-colors"
              >
                Learn about our team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
