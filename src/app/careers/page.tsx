import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Careers at Hyvion Technologies. We are a remote team in Lahore, Pakistan — send your CV and portfolio for upcoming frontend, Shopify, WordPress, and SEO roles.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: `Careers | ${SITE_CONFIG.name}`,
    description:
      "Send your CV and portfolio to Hyvion Technologies for upcoming remote roles.",
  },
  twitter: {
    title: `Careers | ${SITE_CONFIG.name}`,
    description:
      "Send your CV and portfolio to Hyvion Technologies for upcoming remote roles.",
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
              Careers · Remote (Lahore, Pakistan)
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Grow With Hyvion Technologies
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              We collaborate remotely with thoughtful engineers, UI/UX designers, Shopify/WordPress developers, and SEO specialists.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#06162D]/12 bg-[#F3FBFF] p-8 sm:p-12 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#168BFF]/25 px-3.5 py-1 font-mono text-xs font-semibold text-[#0B5FC7]">
              <Sparkles className="h-3.5 w-3.5" />
              New Openings Coming Soon
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
              No Formal Job Postings Today — Always Open to Great Talent
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/80">
              We don&apos;t have active full-time vacancies listed right now, but we regularly partner with strong freelance and remote specialists across Next.js, React, Shopify, WordPress, UI/UX design, and technical SEO.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/80">
              Send your CV and links to real live work or GitHub repositories directly to{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                  "CV / Portfolio Submission — Hyvion Technologies"
                )}`}
                className="font-semibold text-[#0B5FC7] hover:underline break-words"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                  "CV / Portfolio Submission — Hyvion Technologies"
                )}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#168BFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#06162D]"
              >
                <Mail className="h-4 w-4" />
                Send Your CV to {SITE_CONFIG.contact.email}
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-[#06162D]/20 bg-white px-6 py-3 text-sm font-semibold text-[#06162D] transition-colors hover:border-[#168BFF] hover:text-[#168BFF]"
              >
                About Our Agency
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
