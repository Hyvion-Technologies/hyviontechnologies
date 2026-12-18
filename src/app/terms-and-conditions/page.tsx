import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms of service, project payments, revisions, refund policy, and intellectual property ownership for ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: `Terms & Conditions | ${SITE_CONFIG.name}`,
    description: `Terms of service, project payments, revisions, and IP ownership for ${SITE_CONFIG.name}.`,
  },
  twitter: {
    title: `Terms & Conditions | ${SITE_CONFIG.name}`,
    description: `Terms of service, project payments, revisions, and IP ownership for ${SITE_CONFIG.name}.`,
  },
};

export default function TermsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms & Conditions",
        item: `${SITE_CONFIG.url}/terms-and-conditions`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-navy-mesh pt-32 pb-16 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-5xl">Terms &amp; Conditions</h1>
          <p className="mt-3 text-sm text-[#8EDBFF]/85">
            Effective Date: December 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.contact.location})
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#06162D]/82">
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              1. Scope &amp; Proposals
            </h2>
            <p>
              Pricing ranges published on {SITE_CONFIG.name} are indicative starting ranges. A project begins only after both parties agree in writing on scope, deliverables, timeline, and final pricing via a proposal or statement of work. Published prices exclude domain registration, web hosting, paid ad spend, and paid third-party plugins or Shopify apps unless explicitly itemized.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              2. Payment Terms
            </h2>
            <p>
              Fixed-scope web design and development projects require a 50% advance payment to reserve schedule capacity and begin discovery/design, with the remaining 50% due upon staging sign-off prior to production deployment and final handover. Monthly retainers (SEO, digital marketing, and website maintenance) are billed in advance at the start of each billing cycle.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              3. Revisions &amp; Change Requests
            </h2>
            <p>
              Each package specifies included revision rounds (1 round for Starter, 2–3 rounds for Business, and design-phase revisions for Premium). Feedback should be consolidated per milestone. Features, extra pages, or integrations added after scope approval are quoted separately as add-ons before work begins.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              4. Cancellations &amp; Refunds
            </h2>
            <p>
              If a client cancels a project before design or development work begins, any unused portion of the advance payment may be refunded after deducting administrative costs. Once discovery, UI design, or engineering work has commenced, milestone payments are non-refundable to cover allocated engineering time; completed deliverables up to the cancellation point are handed over upon settlement of work performed.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              5. Intellectual Property &amp; Ownership
            </h2>
            <p>
              Upon receipt of full final payment, the client receives 100% ownership of the bespoke website code, custom templates, and project deliverables created specifically for them, excluding open-source libraries and third-party licensed assets (which remain governed by their respective licenses). {SITE_CONFIG.name} retains the right to display non-confidential work in its portfolio unless a signed NDA specifies otherwise.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              6. Governing Law &amp; Contact
            </h2>
            <p>
              These terms are governed by the laws of Pakistan. Any disputes will first be addressed in good faith through direct negotiation. For questions regarding these terms, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#0B5FC7] hover:underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
