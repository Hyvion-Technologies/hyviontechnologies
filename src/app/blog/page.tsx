import type { Metadata } from "next";
import { Reveal } from "@/components/MotionPrimitives";
import { BlogExplorer } from "@/components/BlogExplorer";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Read technical insights and practical guides from Hyvion Technologies on custom web engineering, Shopify, WordPress, technical SEO, and digital marketing.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-navy-mesh pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Blog &amp; Insights
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Notes on Web Engineering, Commerce &amp; Search
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              Practical articles from the Hyvion Technologies team on website architecture, Shopify and WordPress maintenance, and technical SEO.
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
