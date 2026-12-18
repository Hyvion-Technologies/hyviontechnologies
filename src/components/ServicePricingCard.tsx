"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRICING_DISCLAIMER, type ServicePriceRow } from "@/data/pricing";
import { useCurrencyPreference } from "@/lib/useClientPreferences";
import { cn } from "@/lib/utils";

export function ServicePricingCard({
  pricing,
  serviceTitle,
}: {
  pricing: ServicePriceRow;
  serviceTitle: string;
}) {
  const [currency, updateCurrency] = useCurrencyPreference();

  return (
    <div className="rounded-2xl border border-[#168BFF]/25 bg-[#F3FBFF] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-2 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B5FC7]">
            Typical Investment
          </span>
          <span className="rounded-md bg-white border border-[#06162D]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#06162D]/75">
            {pricing.billing === "monthly" ? "Monthly Retainer" : "Fixed-Scope Project"}
          </span>
        </div>
        <p className="font-display text-2xl sm:text-3xl font-semibold text-[#06162D]">
          Starting from {pricing.price[currency]}
        </p>
        <p className="text-xs sm:text-sm text-[#06162D]/75">{PRICING_DISCLAIMER}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
        <div
          role="group"
          aria-label="Currency selector"
          className="inline-flex rounded-lg border border-[#06162D]/15 bg-white p-1 self-start sm:self-auto"
        >
          {(["PKR", "USD"] as const).map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={currency === code}
              onClick={() => updateCurrency(code)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                currency === code
                  ? "bg-[#06162D] text-white"
                  : "text-[#06162D]/75 hover:text-[#06162D]"
              )}
            >
              {code}
            </button>
          ))}
        </div>

        <Link
          href={`/contact?service=${encodeURIComponent(serviceTitle)}#project-inquiry`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#06162D]"
        >
          Get a Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/pricing"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#06162D]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#06162D] transition-colors hover:border-[#168BFF] hover:text-[#168BFF]"
        >
          Full Pricing
        </Link>
      </div>
    </div>
  );
}
