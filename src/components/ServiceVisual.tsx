import {
  Code2,
  Layers,
  Megaphone,
  Search,
  ShoppingBag,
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
        "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#168BFF]/25 bg-[#E6F7FF] text-[#168BFF]",
        className
      )}
    >
      <Icon className="h-5 w-5 stroke-[1.75]" />
    </span>
  );
}

const SPEC_BLOCKS: Record<
  ServiceItem["visualVariant"],
  {
    header: string;
    meta: string;
    rows: { label: string; value: string }[];
  }
> = {
  code: {
    header: "CUSTOM WEBSITES",
    meta: "Next.js & TypeScript",
    rows: [
      { label: "Stack", value: "Next.js, React & Tailwind" },
      { label: "Screens", value: "Phone, Tablet & Desktop" },
      { label: "Codebase", value: "Clean & Easy to Maintain" },
    ],
  },
  commerce: {
    header: "CUSTOM E-COMMERCE",
    meta: "Storefront + Admin",
    rows: [
      { label: "Storefront", value: "Built From Scratch" },
      { label: "Admin", value: "Orders & Per-Size Stock" },
      { label: "Checkout", value: "COD, JazzCash & Stripe" },
    ],
  },
  shopify: {
    header: "SHOPIFY OS 2.0",
    meta: "Liquid & Metafields",
    rows: [
      { label: "Sections", value: "Editable Custom Blocks" },
      { label: "Speed", value: "No Heavy App Bloat" },
      { label: "Handover", value: "Easy Theme Editor" },
    ],
  },
  wordpress: {
    header: "WORDPRESS & ELEMENTOR",
    meta: "Clean CMS Setup",
    rows: [
      { label: "Styling", value: "Global Colors & Fonts" },
      { label: "Editing", value: "ACF & Reusable Templates" },
      { label: "Care", value: "Updates & Backups" },
    ],
  },
  seo: {
    header: "TECHNICAL & ON-PAGE SEO",
    meta: "Search Visibility",
    rows: [
      { label: "Technical", value: "Sitemaps, Canonicals & Schema" },
      { label: "Pages", value: "Real Buyer Keywords" },
      { label: "Tracking", value: "Search Console Reports" },
    ],
  },
  marketing: {
    header: "DIGITAL MARKETING",
    meta: "Ads & Social Media",
    rows: [
      { label: "Channels", value: "Meta, Google & Social" },
      { label: "Landing Pages", value: "Built for Conversions" },
      { label: "Tracking", value: "GA4, Pixel & CAPI" },
    ],
  },
};

export function ServiceIllustration({
  variant,
  className,
}: {
  variant: ServiceItem["visualVariant"];
  className?: string;
}) {
  const spec = SPEC_BLOCKS[variant];

  return (
    <div
      className={cn(
        "rounded-xl border border-[#8EDBFF]/20 bg-[#06162D] text-white overflow-hidden min-w-0",
        className
      )}
    >
      <div className="flex flex-col gap-0.5 border-b border-[#8EDBFF]/15 px-4 py-3 font-mono min-w-0">
        <span className="text-[10px] uppercase tracking-[0.14em] text-[#8EDBFF]/75 break-words">
          {spec.header}
        </span>
        <span className="text-xs font-medium text-[#00D9FF] break-words">
          {spec.meta}
        </span>
      </div>
      <div className="divide-y divide-[#8EDBFF]/12 px-4">
        {spec.rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3 text-xs min-w-0"
          >
            <span className="text-[#8EDBFF]/65 shrink-0">{row.label}</span>
            <span className="font-medium text-white text-right break-words min-w-0">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
