import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-navy-mesh px-4 pt-28 pb-20 text-white">
      <div className="max-w-lg text-center space-y-6">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.25em] text-[#00D9FF]">
          404 — Page Not Found
        </p>
        <h1 className="text-4xl font-bold sm:text-5xl">
          This Page Isn&apos;t in Our Network
        </h1>
        <p className="text-base text-[#8EDBFF]/85">
          The page you requested may have moved or no longer exists. Return to the homepage, explore our services, or view transparent pricing.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F6FE0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00D9FF]"
          >
            Explore Services
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/25 px-5 py-3 text-sm font-medium text-[#8EDBFF] transition-colors hover:border-[#8EDBFF] hover:text-white"
          >
            Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
