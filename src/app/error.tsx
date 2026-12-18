"use client";

import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-navy-mesh px-4 pt-28 pb-20 text-white">
      <div className="max-w-lg text-center space-y-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
          Temporary Render Issue
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">
          Something Went Wrong on This Page
        </h1>
        <p className="text-sm sm:text-base text-[#8EDBFF]/85">
          An unexpected error occurred while rendering this section. You can retry loading the page or return home.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#168BFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00D9FF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
