import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-navy-mesh pt-32 pb-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">Legal</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#8EDBFF]/80">
            Template privacy notice for {SITE_CONFIG.name}. Review with legal counsel before production launch.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#06162D]/80">
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">1. Information We Collect</h2>
            <p>
              When you submit a project inquiry, career application, or newsletter subscription on {SITE_CONFIG.name}, we collect only the contact details and project information you voluntarily provide (such as your name, email address, phone number, and message).
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">2. How We Use Information</h2>
            <p>
              We use submitted details solely to respond to inquiries, prepare project proposals, evaluate career applications, or send requested updates. We do not sell your personal information to third parties.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">3. Data Retention &amp; Contact</h2>
            <p>
              To request access, correction, or deletion of your contact records, please email{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.emailPlaceholder}`}
                className="text-[#168BFF] hover:underline"
              >
                {SITE_CONFIG.contact.emailPlaceholder}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
