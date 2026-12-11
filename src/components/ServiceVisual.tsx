import {
  Code2,
  Globe,
  Layers,
  Megaphone,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceIconBadge({
  variant,
  className,
}: {
  variant: ServiceItem["visualVariant"];
  className?: string;
}) {
  const Icon = {
    code: Code2,
    commerce: ShoppingBag,
    shopify: Store,
    wordpress: Layers,
    seo: Search,
    marketing: Megaphone,
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#168BFF] to-[#00D9FF] text-white shadow-[0_10px_28px_-8px_rgba(22,139,255,0.65)]",
        className
      )}
    >
      <Icon className="h-5 w-5" />
    </span>
  );
}

export function ServiceIllustration({
  variant,
  className,
}: {
  variant: ServiceItem["visualVariant"];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#8EDBFF]/25 bg-[#06162D] p-5 text-white",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#168BFF]/30 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#00D9FF]/20 blur-2xl"
      />

      {variant === "code" && (
        <div className="relative space-y-3 font-mono text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#8EDBFF]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#168BFF]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]" />
            <span className="ml-2 text-[10px] text-[#8EDBFF]/70">hyvion.architecture.tsx</span>
          </div>
          <div className="space-y-1.5 rounded-xl bg-[#0B2242]/90 p-3 border border-[#8EDBFF]/15">
            <p className="text-[#8EDBFF]">
              <span className="text-[#00D9FF]">export const</span> Platform = () =&gt; &#123;
            </p>
            <p className="pl-3 text-white/90">stack: [&quot;Next.js&quot;, &quot;TypeScript&quot;],</p>
            <p className="pl-3 text-[#8EDBFF]">responsive: true, scalable: true</p>
            <p className="text-[#8EDBFF]">&#125;;</p>
          </div>
        </div>
      )}

      {variant === "commerce" && (
        <div className="relative space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8EDBFF]">
            <span className="font-medium">Storefront Merchandising</span>
            <span className="rounded-full bg-[#00D9FF]/15 px-2.5 py-0.5 text-[10px] text-[#00D9FF]">
              Checkout Ready
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-2.5"
              >
                <div className="mb-2 h-10 rounded-lg bg-gradient-to-br from-[#168BFF]/35 to-[#00D9FF]/20" />
                <div className="h-1.5 w-3/4 rounded-full bg-[#8EDBFF]/60" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#00D9FF]/80" />
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === "shopify" && (
        <div className="relative space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8EDBFF]">
              <Store className="h-3.5 w-3.5 text-[#00D9FF]" />
              Shopify OS 2.0 Theme
            </span>
            <span className="text-[10px] text-[#00D9FF]">Liquid + Metafields</span>
          </div>
          <div className="rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-2 w-24 rounded-full bg-white/80" />
              <div className="h-5 w-16 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF]" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="h-12 rounded-lg border border-[#00D9FF]/25 bg-[#168BFF]/15" />
              <div className="h-12 rounded-lg border border-[#8EDBFF]/20 bg-[#8EDBFF]/10" />
            </div>
          </div>
        </div>
      )}

      {variant === "wordpress" && (
        <div className="relative space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8EDBFF]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Layers className="h-3.5 w-3.5 text-[#00D9FF]" />
              WordPress + Elementor System
            </span>
            <span className="text-[10px] text-[#8EDBFF]/80">Global Tokens</span>
          </div>
          <div className="space-y-2 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-3">
            <div className="flex gap-2">
              <div className="h-14 w-1/3 rounded-lg bg-[#168BFF]/25 border border-[#168BFF]/40" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-2 w-4/5 rounded-full bg-white/85" />
                <div className="h-1.5 w-full rounded-full bg-[#8EDBFF]/45" />
                <div className="h-1.5 w-2/3 rounded-full bg-[#00D9FF]/60" />
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "seo" && (
        <div className="relative space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8EDBFF]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Globe className="h-3.5 w-3.5 text-[#00D9FF]" />
              Search Visibility Architecture
            </span>
            <span className="text-[10px] text-[#00D9FF]">Schema &amp; Crawl</span>
          </div>
          <div className="flex items-end gap-2 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-3 h-24">
            {[28, 42, 38, 56, 70, 82, 94].map((val, idx) => (
              <div
                key={idx}
                style={{ height: `${val}%` }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-[#168BFF] to-[#00D9FF]"
              />
            ))}
          </div>
        </div>
      )}

      {variant === "marketing" && (
        <div className="relative space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8EDBFF]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
              Connected Growth Funnel
            </span>
            <span className="text-[10px] text-[#8EDBFF]/80">Omnichannel</span>
          </div>
          <div className="space-y-2 rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-3">
            {[
              { label: "Brand Discovery", width: "95%" },
              { label: "Audience Engagement", width: "78%" },
              { label: "Qualified Inquiries", width: "62%" },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-[10px] text-[#8EDBFF]">
                  <span>{row.label}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#06162D]">
                  <div
                    style={{ width: row.width }}
                    className="h-full rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
