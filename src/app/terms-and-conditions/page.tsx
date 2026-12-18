import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-navy-mesh pt-32 pb-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">Legal</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Terms &amp; Conditions</h1>
          <p className="mt-3 text-sm text-[#8EDBFF]/80">
            Standard website terms template for {SITE_CONFIG.name}. Review with legal counsel before production launch.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#06162D]/80">
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">1. Use of Website</h2>
            <p>
              This website provides general information about the services and capabilities of {SITE_CONFIG.name}. Submitting an inquiry through our contact forms does not create a binding client agreement until a formal proposal or statement of work is executed.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">2. Intellectual Property</h2>
            <p>
              All branding, design elements, original copy, and code published on this website belong to {SITE_CONFIG.name} unless otherwise noted. Concept showcases displayed in our portfolio are labeled clearly as demonstration material.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06162D] mb-2">3. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{" "}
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
