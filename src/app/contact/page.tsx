import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a conversation with Hyvion Technologies. Request a quote for custom website development, e-commerce, Shopify, WordPress, SEO, or digital marketing.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
              Contact Hyvion Technologies
            </span>
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
              Let&apos;s Build Your Next{" "}
              <span className="text-gradient-light">Digital Milestone</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Share your vision, timeline, and goals. Our team will respond with clear next steps and a practical approach tailored to your project.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="project-inquiry" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info & Project Inquiry Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                  Get in Touch
                </p>
                <h2 className="text-3xl font-bold text-[#06162D]">
                  Direct Contact Details
                </h2>
                <p className="text-sm leading-relaxed text-[#06162D]/75">
                  Replace the placeholder contact details below in <code className="rounded bg-[#E6F7FF] px-1.5 py-0.5 text-xs">src/data/site.ts</code> with your official business email, phone, and office address.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-[#168BFF]/15 bg-[#F3FBFF] p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#168BFF] shadow-sm">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#06162D]/60">
                      Email (Placeholder)
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailPlaceholder}`}
                      className="mt-1 block text-sm font-semibold text-[#06162D] hover:text-[#168BFF] break-all"
                    >
                      {SITE_CONFIG.contact.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#168BFF]/15 bg-[#F3FBFF] p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#168BFF] shadow-sm">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#06162D]/60">
                      Phone (Placeholder)
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#06162D]">
                      {SITE_CONFIG.contact.phonePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#168BFF]/15 bg-[#F3FBFF] p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#168BFF] shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#06162D]/60">
                      Location (Placeholder)
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#06162D]">
                      {SITE_CONFIG.contact.locationPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#168BFF]/15 bg-[#F3FBFF] p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#168BFF] shadow-sm">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#06162D]/60">
                      Business Hours (Placeholder)
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#06162D]">
                      {SITE_CONFIG.contact.hoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="rounded-3xl bg-[#06162D] p-6 text-white space-y-4">
                <div className="flex items-center gap-2 text-[#00D9FF]">
                  <Sparkles className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Connect With Us
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.social.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#8EDBFF]/25 bg-[#0B2242] px-4 py-2 text-xs font-medium text-[#8EDBFF] transition hover:border-[#00D9FF] hover:text-white"
                    >
                      {soc.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-[#168BFF]/20 bg-white p-7 sm:p-10 shadow-[0_24px_64px_-24px_rgba(6,22,45,0.18)]">
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#168BFF]">
                    Project Inquiry
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#06162D]">
                    Tell Us About Your Project
                  </h2>
                  <p className="mt-2 text-sm text-[#06162D]/75">
                    Fill out the form below to request a tailored proposal or schedule an exploratory conversation.
                  </p>
                </div>

                <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-[#F3FBFF]" />}>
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
