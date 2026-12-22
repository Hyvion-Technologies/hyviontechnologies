import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

const PAGE_TITLE = "Privacy Policy";
const PAGE_DESCRIPTION =
  "Privacy Policy for Hyvion Technologies covering contact form inquiries, newsletter signups, optional analytics cookies, and Cloudflare hosting.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_CONFIG.url}/privacy-policy`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${PAGE_TITLE} | ${SITE_CONFIG.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
    images: ["/og-image.png"],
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
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#8EDBFF]/85">
            Effective Date: December 2026 &middot; {SITE_CONFIG.name} ({SITE_CONFIG.contact.location})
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
              When you submit a project inquiry, newsletter subscription, or client review on{" "}
              {SITE_CONFIG.name}, we collect only the information you voluntarily provide—such as your full name, email address, phone or WhatsApp number, selected service, budget range, timeline, and project details. We do not collect sensitive financial data or payment card details on this website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To respond to your inquiry, scope your project, and prepare written proposals.</li>
              <li>To communicate via email or WhatsApp regarding active engagements or support requests.</li>
              <li>To verify genuine client reviews prior to publication on our website.</li>
              <li>To send occasional agency articles or updates if you explicitly subscribe to our newsletter.</li>
            </ul>
            <p className="mt-2.5">
              We never sell, rent, or trade your personal contact information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              3. Cookies &amp; Analytics
            </h2>
            <p>
              By default, this website does not load third-party analytics tracking cookies. If Google Analytics 4 (GA4) is enabled, analytics scripts and cookies are loaded only after you accept via our cookie notice, with IP anonymization enabled. Essential browser storage (<code>localStorage</code>) is used solely to remember your display currency (PKR or USD) and your cookie preference.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              4. Hosting &amp; Third-Party Service Providers
            </h2>
            <p>
              This website is hosted on <strong>Cloudflare Workers</strong>, which processes standard technical request logs (such as IP address and request metadata) to deliver pages securely and protect against abuse. Form submissions (project inquiries, newsletter signups, and client reviews) are transmitted over HTTPS and delivered to our team via <strong>Resend</strong> (or an optional configured webhook endpoint) strictly to handle your request.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              5. Data Retention &amp; Your Rights
            </h2>
            <p>
              We retain project inquiries and client correspondence only as long as reasonably necessary to manage our business relationship, provide ongoing support, or comply with applicable record-keeping obligations. You may request access to, correction of, or deletion of your personal contact details at any time—or unsubscribe from newsletter emails immediately.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">
              6. Contact Us About Privacy
            </h2>
            <p>
              For any privacy-related requests or questions, contact {SITE_CONFIG.name} ({SITE_CONFIG.contact.location}) at{" "}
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
