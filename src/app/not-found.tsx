import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-navy-mesh px-4 pt-24 pb-20 text-white">
      <div className="max-w-lg text-center space-y-6">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.25em] text-[#00D9FF]">
          404 — Page Not Found
        </p>
        <h1 className="text-4xl font-bold sm:text-5xl">
          This Page Isn&apos;t in Our Network
        </h1>
        <p className="text-base text-[#8EDBFF]/85">
          The route you requested could not be found. Return to the homepage or explore our services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-6 py-3 text-sm font-semibold text-[#06162D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[#8EDBFF]/35 px-6 py-3 text-sm font-semibold text-white hover:border-[#00D9FF]"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
