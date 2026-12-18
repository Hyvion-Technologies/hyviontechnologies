import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { ClientReviewSection } from "@/components/ClientReviewSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore Hyvion Technologies portfolio showcases and technical blueprints across custom websites, e-commerce, Shopify, WordPress, and digital solutions.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Portfolio &amp; Case Studies
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Work That Speaks for Itself
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Browse technical blueprints and interface showcases across websites, e-commerce, Shopify, WordPress, and web applications.
            </p>
          </Reveal>

          <div className="mt-8 inline-flex items-start gap-3 rounded-xl border border-[#8EDBFF]/20 bg-[#081C38] px-4 py-3 text-xs sm:text-sm text-[#8EDBFF]">
            <Info className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
            <span>
              Featured projects include live delivered websites and custom e-commerce stores, followed by clearly labeled Demo Concept Showcases for additional platform blueprints.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HomePortfolioShowcase />
        </div>
      </section>

      <ClientReviewSection />

      <CTASection
        headline="Want Your Project Featured Next?"
        description="Partner with Hyvion Technologies to design and engineer a flagship digital product tailored to your business."
      />
    </>
  );
}
