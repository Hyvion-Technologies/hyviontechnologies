import type { Metadata } from "next";
import { Reveal } from "@/components/MotionPrimitives";
import { BlogExplorer } from "@/components/BlogExplorer";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Read technical insights and practical guides from Hyvion Technologies on custom web engineering, Shopify, WordPress, technical SEO, and digital marketing.",
};

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#0B2242]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
              Blog &amp; Insights
            </span>
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl leading-[1.08]">
              Ideas on Engineering,{" "}
              <span className="text-gradient-light">Commerce &amp; Growth</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Practical perspectives from the Hyvion Technologies team on building faster websites, cleaner storefronts, and sustainable organic discovery.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogExplorer />
        </div>
      </section>

      <CTASection />
    </>
  );
}
