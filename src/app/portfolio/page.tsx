import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore Hyvion Technologies portfolio showcases and technical blueprints across custom websites, e-commerce, Shopify, WordPress, and digital solutions.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
              Portfolio &amp; Case Studies
            </span>
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
              Work That{" "}
              <span className="text-gradient-light">Speaks for Itself</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Browse our interactive category gallery of technical architectures and design showcases across websites, e-commerce, Shopify, WordPress, and digital platforms.
            </p>
          </Reveal>

          <div className="mt-8 inline-flex items-start gap-3 rounded-2xl border border-[#8EDBFF]/25 bg-[#0B2242]/80 px-4 py-3 text-xs sm:text-sm text-[#8EDBFF]">
            <Info className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
            <span>
              <strong>Transparency Notice:</strong> The entries below are clearly labeled Demo Concept Showcases illustrating Hyvion Technologies&apos; engineering structure and design craft. Verified client projects and outcomes will be added as approved.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HomePortfolioShowcase />
        </div>
      </section>

      <CTASection
        headline="Want Your Project Featured Next?"
        description="Partner with Hyvion Technologies to design and engineer a flagship digital product tailored to your business."
      />
    </>
  );
}
