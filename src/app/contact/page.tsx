import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a conversation with Hyvion Technologies. Request a quote for custom website development, e-commerce, Shopify, WordPress, SEO, or digital marketing.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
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
              Share your goals, timeline, and current website or store details. We will review your note and reply with clear next steps.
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
                <p className="text-sm leading-relaxed text-[#06162D]/72">
                  Reach out directly using the channels below, or submit the project inquiry form to start a conversation with our team.
                </p>
              </div>

              <div className="divide-y divide-[#06162D]/12 border-t border-b border-[#06162D]/12">
                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/55">
                      Email (Placeholder)
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailPlaceholder}`}
                      className="mt-0.5 block text-sm font-medium text-[#06162D] hover:text-[#168BFF] break-all"
                    >
                      {SITE_CONFIG.contact.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/55">
                      Phone (Placeholder)
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#06162D]">
                      {SITE_CONFIG.contact.phonePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/55">
                      Location (Placeholder)
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#06162D]">
                      {SITE_CONFIG.contact.locationPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#168BFF] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/55">
                      Business Hours (Placeholder)
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#06162D]">
                      {SITE_CONFIG.contact.hoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#06162D]/55">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.social.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-[#06162D]/15 bg-[#F3FBFF] px-3.5 py-1.5 text-xs font-medium text-[#06162D] transition-colors hover:border-[#168BFF] hover:text-[#168BFF]"
                    >
                      {soc.name}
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
                  <p className="mt-2 text-sm text-[#06162D]/72">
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
