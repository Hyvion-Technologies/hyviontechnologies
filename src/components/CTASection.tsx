import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

interface CTASectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  headline = "Have a Project in Mind?",
  description = "Tell us what you need and we'll reply with a realistic scope, timeline, and starting price.",
  primaryLabel = "Start Your Project",
  primaryHref = "/pricing",
  secondaryLabel = "Get a Quote",
  secondaryHref = "/contact#project-inquiry",
}: CTASectionProps) {
  return (
    <section className="relative bg-[#06162D] py-20 sm:py-24 border-t border-[#8EDBFF]/15 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end border-t border-[#8EDBFF]/20 pt-10">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#8EDBFF]/80">
                Start a conversation
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl leading-[1.15]">
                {headline}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[#8EDBFF]/85">
                {description}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
              <Link
                href={primaryHref}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#8EDBFF] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
