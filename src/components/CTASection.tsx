import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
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
  headline = "Have an Idea? Let's Build Something Amazing.",
  description = "Whether you need a new website, an e-commerce store or a complete digital growth strategy, Hyvion Technologies is ready to help.",
  primaryLabel = "Start Your Project",
  primaryHref = "/contact#project-inquiry",
  secondaryLabel = "Contact Us",
  secondaryHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#06162D] py-20 sm:py-28">
      {/* Subtle 3D network grid & glowing cyan lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#168BFF]/35 via-[#00D9FF]/25 to-[#8EDBFF]/15 blur-3xl animate-pulse-ring"
      />

      {/* Abstract SVG orbital network lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <path
          d="M-40 310 C 260 120, 560 360, 880 140 C 1020 45, 1140 90, 1240 160"
          stroke="#00D9FF"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <path
          d="M-20 120 C 310 280, 640 40, 960 250 C 1080 320, 1160 260, 1240 220"
          stroke="#8EDBFF"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <circle cx="280" cy="198" r="4" fill="#00D9FF" />
        <circle cx="660" cy="212" r="4" fill="#8EDBFF" />
        <circle cx="940" cy="162" r="5" fill="#168BFF" />
      </svg>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[2rem] border border-[#00D9FF]/30 bg-gradient-to-br from-[#0B2242]/90 via-[#06162D]/95 to-[#0F2D57]/85 p-8 sm:p-14 text-center shadow-[0_30px_90px_-20px_rgba(0,217,255,0.28)] backdrop-blur-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#168BFF]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8EDBFF]">
              Innovate. Connect. Grow.
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.12]">
              {headline}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#8EDBFF]/85">
              {description}
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={primaryHref}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-8 py-4 text-sm font-semibold text-[#06162D] shadow-[0_0_32px_-6px_rgba(0,217,255,0.75)] transition-all hover:brightness-105"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#8EDBFF]/35 bg-[#06162D]/70 px-8 py-4 text-sm font-semibold text-white transition-all hover:border-[#00D9FF] hover:bg-[#168BFF]/15"
              >
                <MessageSquare className="h-4 w-4 text-[#00D9FF]" />
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
