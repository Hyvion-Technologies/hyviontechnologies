"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServicePricingBySlug, PRICING_CONFIG } from "@/data/pricing";
import { useCurrencyPreference } from "@/lib/useCurrencyPreference";
import { cn } from "@/lib/utils";

export function ServicePricingBanner({
  serviceSlug,
  serviceTitle,
}: {
  serviceSlug: string;
  serviceTitle: string;
}) {
  const pricing = getServicePricingBySlug(serviceSlug);
  const { currency, setCurrency } = useCurrencyPreference();

  if (!pricing) return null;

  const displayRange = currency === "PKR" ? pricing.price.pkr : pricing.price.usd;

  return (
    <div className="rounded-2xl border border-[#06162D]/12 bg-[#F3FBFF] p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B5CC2]">
            Indicative Pricing — Starting From
          </p>
          <div
            role="group"
            aria-label="Toggle pricing currency"
            className="inline-flex rounded-lg border border-[#06162D]/15 bg-white p-0.5"
          >
            {(["PKR", "USD"] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                aria-pressed={currency === unit}
                onClick={() => setCurrency(unit)}
                className={cn(
                  "rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors",
                  currency === unit
                    ? "bg-[#06162D] text-white"
                    : "text-[#06162D]/70 hover:text-[#06162D]"
                )}
              >
                {unit}
              </button>
            ))}
          </div>
        </div>
        <p className="font-display text-2xl sm:text-3xl font-semibold text-[#06162D]">
          {displayRange}
        </p>
        <p className="text-xs text-[#06162D]/70 max-w-xl">
          {PRICING_CONFIG.disclaimer}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <Link
          href={`/contact?service=${encodeURIComponent(serviceTitle)}#project-inquiry`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0F6FE0] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#06162D]"
        >
          Get a Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#06162D]/20 bg-white px-5 py-3 text-sm font-semibold text-[#06162D] transition-colors hover:border-[#0B5CC2] hover:text-[#0B5CC2]"
        >
          Full Pricing
        </Link>
      </div>
    </div>
  );
}
