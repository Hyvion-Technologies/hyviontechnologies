import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

const PAGE_TITLE = "Terms & Conditions";
const PAGE_DESCRIPTION =
  "Terms and Conditions for working with Hyvion Technologies—covering project scope, payments, revisions, refunds, intellectual property ownership, and support.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.url}/terms-and-conditions`,
  },
  twitter: {
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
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
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[#8EDBFF]/85">
            Effective Date: December 2026 &middot; {SITE_CONFIG.name} ({SITE_CONFIG.contact.location})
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
              Information and starting price ranges displayed on this website are indicative. Submitting an inquiry does not establish a binding client contract until both parties approve a written scope, timeline, and quotation. Any features, pages, or integrations requested outside the agreed scope will be quoted separately prior to implementation.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              2. Payments &amp; Billing
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Project builds:</strong> 50% advance payment is required to initiate work and schedule delivery. The remaining 50% balance is due upon staging approval and before final production deployment, repository transfer, or credential handover.
              </li>
              <li>
                <strong>Monthly retainers (SEO, Digital Marketing, Maintenance):</strong> Billed in advance at the beginning of each service month. Retainers can be paused or canceled with at least 14 days&apos; written notice before the next billing cycle.
              </li>
              <li>
                <strong>Excluded third-party costs:</strong> Domain registration, web hosting, Shopify or SaaS subscriptions, paid plugins/themes, and paid advertising spend are paid directly by the client to the respective providers.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              3. Revisions &amp; Client Delays
            </h2>
            <p>
              Each package includes a clearly stated number of revision rounds (Starter: 1 round; Business: 2–3 rounds; Premium: unlimited revisions during the agreed design phase prior to engineering sign-off). Delivery timelines depend on timely delivery of required brand assets, copy, credentials, and written feedback from the client.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              4. Refunds &amp; Cancellations
            </h2>
            <p>
              Once discovery, design, or engineering work has commenced, the initial 50% advance payment covers reserved engineering capacity and completed milestones and is non-refundable. If a project is canceled mid-way, any completed work beyond the initial milestone will be billed proportionally and delivered upon settlement. Monthly retainer fees for the active month are non-refundable once work for that cycle begins.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              5. Intellectual Property Ownership
            </h2>
            <p>
              Upon receipt of full and final payment, all custom source code, custom UI designs, and project deliverables created specifically for the client transfer 100% to the client. Open-source libraries, third-party frameworks, and pre-existing agency utilities remain subject to their respective licenses. {SITE_CONFIG.name} reserves the right to showcase completed public work in its portfolio unless a non-disclosure agreement specifies otherwise.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              6. Warranties, Liability &amp; Governing Law
            </h2>
            <p>
              We test all deliverables across modern desktop and mobile browsers before launch and provide the post-launch support window specified in your package. {SITE_CONFIG.name} is not liable for indirect losses, third-party hosting or platform outages, or issues caused by unauthorized third-party edits after handover. These terms are governed by the applicable laws of Pakistan.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              7. Contact
            </h2>
            <p>
              Questions about these terms may be sent to{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-medium text-[#0B5CC2] hover:underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{" "}
              or{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-medium text-[#0B5CC2] hover:underline"
              >
                {SITE_CONFIG.contact.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
