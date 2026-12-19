import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_URL } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";
import { SocialIcon } from "@/components/BrandIcons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a conversation with Hyvion Technologies. Request a quote for custom website development, e-commerce, Shopify, WordPress, SEO, or digital marketing.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | ${SITE_CONFIG.name}`,
    description:
      "Start a conversation with Hyvion Technologies. Request a quote for custom website development, e-commerce, Shopify, WordPress, SEO, or digital marketing.",
  },
  twitter: {
    title: `Contact Us | ${SITE_CONFIG.name}`,
    description:
      "Start a conversation with Hyvion Technologies. Request a quote for custom website development, e-commerce, Shopify, WordPress, SEO, or digital marketing.",
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${SITE_CONFIG.url}/contact`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Contact Hyvion Technologies
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Start a Conversation About Your Next Project
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Share your goals, timeline, and budget range. We reply within 24 hours with clear next steps and an honest estimate.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="project-inquiry" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 items-start">
            {/* Left Direct Contact Rail */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                  Direct Channels
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
                  Contact Information
                </h2>
                <p className="text-sm leading-relaxed text-[#06162D]/75">
                  Reach out by email, phone, or WhatsApp—or complete the project inquiry form to request a custom proposal.
                </p>
              </div>

              <div className="divide-y divide-[#06162D]/12 border-t border-b border-[#06162D]/12">
                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block text-sm font-medium text-[#06162D] hover:text-[#168BFF] break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                      className="mt-0.5 block text-sm font-medium text-[#06162D] hover:text-[#168BFF]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#06162D]">
                      {SITE_CONFIG.contact.location}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#06162D]">
                      {SITE_CONFIG.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Button */}
              <div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#06162D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#168BFF]"
                >
                  <SocialIcon name="whatsapp" className="h-4 w-4 text-[#00D9FF]" />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Social Links */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#06162D]/60">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.social.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#06162D]/15 bg-[#F3FBFF] px-3.5 py-2 text-xs font-medium text-[#06162D] transition-colors hover:border-[#168BFF] hover:text-[#168BFF]"
                    >
                      <SocialIcon name={soc.name} className="h-3.5 w-3.5" />
                      <span>{soc.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#06162D]/12 bg-white p-7 sm:p-10">
                <div className="mb-8">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                    Project Inquiry
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#06162D]">
                    Tell Us About Your Project
                  </h2>
                  <p className="mt-2 text-sm text-[#06162D]/75">
                    Complete the form below to request a proposal or schedule an introductory call.
                  </p>
                </div>

                <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-[#F3FBFF]" />}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
