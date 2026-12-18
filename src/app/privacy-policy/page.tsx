import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_CONFIG.name} collects, uses, and protects your personal data across contact forms, analytics, and client engagements.`,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: `How ${SITE_CONFIG.name} collects, uses, and protects your personal data.`,
  },
  twitter: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: `How ${SITE_CONFIG.name} collects, uses, and protects your personal data.`,
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: `${SITE_CONFIG.url}/privacy-policy`,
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
          <h1 className="mt-3 text-3xl font-bold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#8EDBFF]/85">
            Effective Date: December 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.contact.location})
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#06162D]/82">
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project inquiry, newsletter subscription, client review, or job application through {SITE_CONFIG.name}, we collect only the details you choose to provide—such as your full name, email address, phone or WhatsApp number, service interest, budget range, project timeline, and message contents.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              We use submitted information strictly to respond to your inquiries, prepare scoped proposals, deliver contracted web development or marketing services, verify client reviews, or send newsletters you opted into. We never sell, rent, or trade your personal information to third-party data brokers.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              3. Cookies, Local Storage &amp; Analytics
            </h2>
            <p>
              Our website uses privacy-respecting Vercel Analytics to understand aggregate page traffic without invasive cross-site tracking. If Google Analytics 4 (GA4) is enabled, analytics cookies are only activated after your consent via our cookie notice. We also store your chosen pricing currency (PKR or USD) locally in your browser&apos;s `localStorage` purely for convenience.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              4. Third-Party Processors
            </h2>
            <p>
              Form submissions may be routed securely through trusted infrastructure providers (such as Vercel hosting and Resend email delivery) strictly for delivering your message to our inbox. If you choose to message us on WhatsApp, your interaction is also subject to WhatsApp&apos;s privacy policy.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              5. Data Retention &amp; Your Rights
            </h2>
            <p>
              We retain inquiry and project correspondence only for as long as reasonably necessary to manage client relationships, tax/accounting obligations in Pakistan, or active support agreements. You may request access to, correction of, or deletion of your personal records at any time by emailing{" "}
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
