"use client";

import Link from "next/link";
import { ArrowRight, Check, CreditCard, ShieldCheck } from "lucide-react";
import {
  ADDON_PRICING,
  PRICING_CONFIG,
  SERVICE_PRICING,
  WEBSITE_PACKAGES,
  type Currency,
} from "@/data/pricing";
import { useCurrencyPreference } from "@/lib/useCurrencyPreference";
import { cn } from "@/lib/utils";

function CurrencyToggle({
  currency,
  onChange,
}: {
  currency: Currency;
  onChange: (c: Currency) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Select display currency"
      className="inline-flex items-center rounded-xl border border-[#06162D]/15 bg-[#F3FBFF] p-1"
    >
      {(["PKR", "USD"] as const).map((unit) => {
        const active = currency === unit;
        return (
          <button
            key={unit}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(unit)}
            className={cn(
              "rounded-lg px-4 py-2 font-mono text-xs font-semibold tracking-wider transition-colors",
              active
                ? "bg-[#06162D] text-white"
                : "text-[#06162D]/75 hover:text-[#06162D]"
            )}
          >
            {unit === "PKR" ? "PKR (Rs)" : "USD ($)"}
          </button>
        );
      })}
    </div>
  );
}

export function PricingExperience() {
  const { currency, setCurrency } = useCurrencyPreference();

  const formatPrice = (range: { pkr: string; usd: string }) =>
    currency === "PKR" ? range.pkr : range.usd;

  return (
    <div className="space-y-20">
      {/* Currency Switcher & Transparency Note */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#06162D]/12 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#06162D]">
            Transparent Starting Ranges ({currency})
          </p>
          <p className="text-xs sm:text-sm text-[#06162D]/75">
            {PRICING_CONFIG.disclaimer}{" "}
            <span className="text-[#06162D]/60">{PRICING_CONFIG.exchangeRateNote}</span>
          </p>
        </div>
        <div className="shrink-0">
          <CurrencyToggle currency={currency} onChange={setCurrency} />
        </div>
      </div>

      {/* A) Website Packages (3 Cards, Middle Highlighted) */}
      <div className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
            Website Packages
          </p>
          <h2 className="text-2xl font-semibold text-[#06162D] sm:text-3xl">
            Structured Packages for Every Stage of Growth
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {WEBSITE_PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.popular);
            return (
              <div
                key={pkg.id}
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-all",
                  isPopular
                    ? "border-[#00D9FF]/50 bg-[#06162D] text-white shadow-[0_24px_60px_-24px_rgba(6,22,45,0.65)]"
                    : "border-[#06162D]/12 bg-white text-[#06162D]"
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={cn(
                        "text-2xl font-semibold",
                        isPopular ? "text-white" : "text-[#06162D]"
                      )}
                    >
                      {pkg.name}
                    </h3>
                    {isPopular && (
                      <span className="rounded-full bg-[#00D9FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#06162D]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p
                    className={cn(
                      "mt-1.5 text-sm",
                      isPopular ? "text-[#8EDBFF]" : "text-[#06162D]/70"
                    )}
                  >
                    {pkg.subtitle}
                  </p>

                  <div
                    className={cn(
                      "mt-6 border-y py-5",
                      isPopular ? "border-[#8EDBFF]/15" : "border-[#06162D]/10"
                    )}
                  >
                    <p
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-[0.16em]",
                        isPopular ? "text-[#8EDBFF]/75" : "text-[#06162D]/60"
                      )}
                    >
                      Starting from
                    </p>
                    <p
                      className={cn(
                        "mt-1.5 font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight",
                        isPopular ? "text-white" : "text-[#06162D]"
                      )}
                    >
                      {formatPrice(pkg.price)}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                      <span
                        className={cn(
                          "rounded-md px-2.5 py-1 font-mono",
                          isPopular
                            ? "bg-[#0B2242] text-[#8EDBFF]"
                            : "bg-[#F3FBFF] text-[#06162D]/80"
                        )}
                      >
                        {pkg.timeline}
                      </span>
                      <span
                        className={cn(
                          "rounded-md px-2.5 py-1 font-mono",
                          isPopular
                            ? "bg-[#0B2242] text-[#8EDBFF]"
                            : "bg-[#F3FBFF] text-[#06162D]/80"
                        )}
                      >
                        {pkg.revisions}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            isPopular ? "text-[#00D9FF]" : "text-[#0B5CC2]"
                          )}
                        />
                        <span
                          className={cn(
                            isPopular ? "text-[#8EDBFF]/90" : "text-[#06162D]/82"
                          )}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}#project-inquiry`}
                    className={cn(
                      "group flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold transition-colors",
                      isPopular
                        ? "bg-[#00D9FF] text-[#06162D] hover:bg-white"
                        : "bg-[#06162D] text-white hover:bg-[#0F6FE0]"
                    )}
                  >
                    {pkg.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* B) Service Pricing Table */}
      <div className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
              Service Rates
            </p>
            <h2 className="text-2xl font-semibold text-[#06162D] sm:text-3xl">
              Individual Services &amp; Monthly Retainers
            </h2>
          </div>
          <p className="font-mono text-xs text-[#06162D]/65">
            All ranges shown as Starting from ({currency})
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#06162D]/12 bg-white">
          <div className="hidden md:grid md:grid-cols-12 border-b border-[#06162D]/10 bg-[#F3FBFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#06162D]/70">
            <span className="col-span-5">Service</span>
            <span className="col-span-4">Starting From ({currency})</span>
            <span className="col-span-3 text-right">Details</span>
          </div>
          <div className="divide-y divide-[#06162D]/10">
            {SERVICE_PRICING.map((item) => (
              <div
                key={item.id}
                className="grid gap-3 px-5 py-5 sm:px-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-5 space-y-1">
                  <h3 className="text-base font-semibold text-[#06162D]">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#06162D]/70">
                    {item.detail}
                  </p>
                </div>
                <div className="md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/55 md:hidden">
                    Starting from
                  </p>
                  <p className="font-display text-base font-semibold text-[#06162D]">
                    {formatPrice(item.price)}
                  </p>
                </div>
                <div className="md:col-span-3 flex flex-wrap gap-3 md:justify-end">
                  {item.serviceSlug ? (
                    <Link
                      href={`/services/${item.serviceSlug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B5CC2] hover:text-[#06162D] transition-colors"
                    >
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <Link
                      href="/contact#project-inquiry"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B5CC2] hover:text-[#06162D] transition-colors"
                    >
                      Inquire
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-[#06162D]">Optional Add-ons</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADDON_PRICING.map((addon) => (
              <div
                key={addon.id}
                className="flex flex-col justify-between rounded-xl border border-[#06162D]/12 bg-[#F3FBFF]/70 p-5 space-y-4"
              >
                <div className="space-y-1.5">
                  <h4 className="text-base font-semibold text-[#06162D]">
                    {addon.name}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#06162D]/75">
                    {addon.detail}
                  </p>
                </div>
                <div className="border-t border-[#06162D]/10 pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#06162D]/60">
                    Starting from
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-[#06162D]">
                    {formatPrice(addon.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#06162D]/70">
          * {PRICING_CONFIG.disclaimer}
        </p>
      </div>

      {/* C) What's Included + Payment Terms + Consultation CTA */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#06162D]/12 bg-white p-7 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F7FF] text-[#0B5CC2]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#06162D]">
              What&apos;s Included in Every Project
            </h2>
          </div>
          <ul className="grid gap-3 text-sm text-[#06162D]/82">
            {PRICING_CONFIG.includedInEveryProject.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5CC2]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl border border-[#8EDBFF]/20 bg-[#06162D] p-7 sm:p-8 text-white">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2242] text-[#00D9FF]">
                <CreditCard className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-semibold text-white">Payment Terms</h2>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-[#8EDBFF]/90">
              {PRICING_CONFIG.paymentTerms.map((term) => (
                <li key={term} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#8EDBFF]/15 pt-5 space-y-3">
            <p className="text-sm font-medium text-white">
              Not sure which plan fits your goals?
            </p>
            <Link
              href="/contact#project-inquiry"
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F6FE0] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
            >
              Get a free consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
