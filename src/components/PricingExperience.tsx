"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  CreditCard,
  FilePlus2,
  Layers,
  Megaphone,
  Palette,
  PenLine,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Wrench,
  Zap,
} from "lucide-react";
import {
  EXCHANGE_RATE_NOTE,
  INCLUDED_IN_EVERY_PROJECT,
  PAYMENT_TERMS,
  PRICING_ADDONS,
  PRICING_DISCLAIMER,
  SERVICE_PRICING_TABLE,
  WEBSITE_PACKAGES,
} from "@/data/pricing";
import { useCurrencyPreference } from "@/lib/useClientPreferences";
import { cn } from "@/lib/utils";

export function PricingExperience() {
  const [currency, handleCurrencyChange] = useCurrencyPreference();

  return (
    <div className="space-y-20">
      {/* Currency Toggle Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#06162D]/12 bg-[#F3FBFF] p-5 sm:p-6">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#168BFF]">
            Transparent Ranges · 2026 Market Rates
          </p>
          <p className="text-sm text-[#06162D]/80">{PRICING_DISCLAIMER}</p>
        </div>

        <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
          <div
            role="group"
            aria-label="Select pricing currency"
            className="inline-flex rounded-xl border border-[#06162D]/15 bg-white p-1"
          >
            {(["PKR", "USD"] as const).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCurrencyChange(code)}
                  className={cn(
                    "rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]",
                    active
                      ? "bg-[#06162D] text-white"
                      : "text-[#06162D]/75 hover:text-[#06162D]"
                  )}
                >
                  {code === "PKR" ? "PKR (Rs)" : "USD ($)"}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-[#06162D]/60">
            {EXCHANGE_RATE_NOTE}
          </span>
        </div>
      </div>

      {/* A) Website Packages — 3 Cards */}
      <div className="space-y-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
            Website Packages
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#06162D]">
            Structured Packages for Every Growth Stage
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 items-stretch">
          {WEBSITE_PACKAGES.map((pkg) => {
            const PkgIcon =
              pkg.id === "starter" ? Zap : pkg.id === "business" ? Briefcase : Layers;
            return (
            <article
              key={pkg.id}
              className={cn(
                "relative flex flex-col justify-between rounded-2xl p-7 sm:p-8 border transition-all duration-300",
                pkg.featured
                  ? "bg-[#06162D] text-white border-[#00D9FF]/45 shadow-[0_24px_60px_-24px_rgba(6,22,45,0.6)] lg:-translate-y-2"
                  : "bg-white text-[#06162D] border-[#06162D]/12 hover:border-[#168BFF]/40"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em]",
                      pkg.featured ? "text-[#8EDBFF]" : "text-[#0B5FC7]"
                    )}
                  >
                    <PkgIcon className="h-4 w-4" aria-hidden="true" />
                    {pkg.name}
                  </span>
                  {pkg.badge && (
                    <span className="rounded-full bg-[#00D9FF] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#06162D]">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3
                  className={cn(
                    "mt-3 text-xl font-semibold",
                    pkg.featured ? "text-white" : "text-[#06162D]"
                  )}
                >
                  {pkg.subtitle}
                </h3>

                <div
                  className={cn(
                    "mt-5 border-y py-4",
                    pkg.featured ? "border-[#8EDBFF]/15" : "border-[#06162D]/10"
                  )}
                >
                  <p
                    className={cn(
                      "font-mono text-[11px] uppercase tracking-wider",
                      pkg.featured ? "text-[#8EDBFF]/75" : "text-[#06162D]/60"
                    )}
                  >
                    Starting from
                  </p>
                  <p
                    className={cn(
                      "mt-1 font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight",
                      pkg.featured ? "text-[#00D9FF]" : "text-[#06162D]"
                    )}
                  >
                    {pkg.price[currency]}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-xs",
                      pkg.featured ? "text-[#8EDBFF]/75" : "text-[#06162D]/65"
                    )}
                  >
                    Typical delivery: {pkg.timeline}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "h-4 w-4 shrink-0 mt-0.5",
                          pkg.featured ? "text-[#00D9FF]" : "text-[#168BFF]"
                        )}
                      />
                      <span
                        className={
                          pkg.featured ? "text-[#E6F7FF]/90" : "text-[#06162D]/80"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    pkg.recommendedService
                  )}&package=${encodeURIComponent(pkg.name)}#project-inquiry`}
                  className={cn(
                    "group flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]",
                    pkg.featured
                      ? "bg-[#168BFF] text-white hover:bg-[#00D9FF] hover:text-[#06162D]"
                      : "bg-[#06162D] text-white hover:bg-[#168BFF]"
                  )}
                >
                  Request {pkg.name} Quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
            );
          })}
        </div>
      </div>

      {/* B) Service Pricing Table */}
      <div className="space-y-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
            By Service
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#06162D]">
            Service Pricing Overview
          </h2>
          <p className="mt-2 text-sm text-[#06162D]/75">
            Starting-from ranges across all development, e-commerce, SEO, marketing, and maintenance services.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#06162D]/12 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#06162D]/12 bg-[#06162D] text-white">
                  <th scope="col" className="px-6 py-4 text-xs font-mono uppercase tracking-wider">
                    Service
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-mono uppercase tracking-wider">
                    Billing
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-mono uppercase tracking-wider">
                    Starting From ({currency})
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-mono uppercase tracking-wider text-right">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#06162D]/10 text-sm">
                {SERVICE_PRICING_TABLE.map((row) => {
                  const RowIcon =
                    row.slug === "custom-website-development"
                      ? Code2
                      : row.slug === "ecommerce-development"
                        ? ShoppingBag
                        : row.slug === "shopify-development"
                          ? Store
                          : row.slug === "wordpress-development"
                            ? Layers
                            : row.slug === "seo"
                              ? Search
                              : row.slug === "digital-marketing"
                                ? Megaphone
                                : Wrench;
                  return (
                  <tr
                    key={row.name}
                    className="hover:bg-[#F3FBFF]/75 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E6F7FF] text-[#0B5FC7] mt-0.5">
                          <RowIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-semibold text-[#06162D]">{row.name}</p>
                          {row.note && (
                            <p className="mt-0.5 text-xs text-[#06162D]/65">{row.note}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-md bg-[#E6F7FF] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-[#0B5FC7]">
                        {row.billing === "monthly" ? "Monthly" : "One-time"}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-display font-semibold text-[#06162D] whitespace-nowrap">
                      {row.price[currency]}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      {row.slug ? (
                        <Link
                          href={`/services/${row.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#168BFF] hover:text-[#06162D]"
                        >
                          View Service
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <Link
                          href="/contact#project-inquiry"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#168BFF] hover:text-[#06162D]"
                        >
                          Inquire
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add-ons Grid */}
        <div className="space-y-4 pt-4">
          <h3 className="text-xl font-semibold text-[#06162D]">Optional Add-ons</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_ADDONS.map((addon, idx) => {
              const AddonIcon = [Palette, FilePlus2, CreditCard, PenLine][idx] ?? Palette;
              return (
              <div
                key={addon.name}
                className="rounded-xl border border-[#06162D]/12 bg-[#F3FBFF]/70 p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-[#168BFF]/20 text-[#0B5FC7]">
                    <AddonIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="font-semibold text-sm text-[#06162D]">{addon.name}</p>
                  <p className="text-xs leading-relaxed text-[#06162D]/70">
                    {addon.detail}
                  </p>
                </div>
                <p className="font-mono text-xs font-semibold text-[#0B5FC7]">
                  Starting from {addon.price[currency]}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* C) What's Included + Payment Terms + Consultation CTA */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#06162D]/12 bg-white p-7 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5 text-[#168BFF]">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-xl sm:text-2xl font-semibold text-[#06162D]">
              What&apos;s Included in Every Project
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 text-sm text-[#06162D]/82">
            {INCLUDED_IN_EVERY_PROJECT.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#168BFF] mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#8EDBFF]/20 bg-[#06162D] p-7 sm:p-8 text-white flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#00D9FF]">
              <CreditCard className="h-5 w-5" />
              <h2 className="text-xl font-semibold text-white">Payment Terms</h2>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-[#8EDBFF]/85">
              <li>
                <strong className="text-white">Fixed Projects:</strong>{" "}
                {PAYMENT_TERMS.project}
              </li>
              <li>
                <strong className="text-white">Monthly Services:</strong>{" "}
                {PAYMENT_TERMS.monthly}
              </li>
              <li>
                <strong className="text-white">Payment Methods:</strong>{" "}
                {PAYMENT_TERMS.methods}
              </li>
            </ul>
          </div>

          <div className="border-t border-[#8EDBFF]/15 pt-5 space-y-3">
            <p className="text-sm font-medium text-white">
              Not sure which plan fits your goals?
            </p>
            <Link
              href="/contact#project-inquiry"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
            >
              Not sure which plan? Get a free consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
