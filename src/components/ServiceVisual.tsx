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
    header: "WEB ARCHITECTURE",
    meta: "Next.js / TypeScript",
    rows: [
      { label: "Rendering", value: "SSR, SSG & App Router" },
      { label: "Responsive", value: "Mobile, Tablet & Desktop" },
      { label: "Codebase", value: "Modular & Type-Safe" },
    ],
  },
  commerce: {
    header: "CUSTOM E-COMMERCE",
    meta: "Bespoke Full-Stack",
    rows: [
      { label: "Storefront", value: "Custom-Coded From Scratch" },
      { label: "Operations", value: "Products, Orders & Inventory" },
      { label: "Checkout", value: "Direct Payment & Shipping APIs" },
    ],
  },
  shopify: {
    header: "SHOPIFY OS 2.0",
    meta: "Liquid & Metafields",
    rows: [
      { label: "Themes", value: "Custom Sections & Blocks" },
      { label: "Speed", value: "Minimal Third-Party Bloat" },
      { label: "Handover", value: "Editor-Friendly Admin" },
    ],
  },
  wordpress: {
    header: "WORDPRESS & ELEMENTOR",
    meta: "Editorial CMS",
    rows: [
      { label: "Templates", value: "Global Design Tokens" },
      { label: "Structure", value: "Custom Post Types & ACF" },
      { label: "Care", value: "Updates, Backups & Hardening" },
    ],
  },
  seo: {
    header: "TECHNICAL & ON-PAGE SEO",
    meta: "Organic Visibility",
    rows: [
      { label: "Crawlability", value: "Sitemaps, Canonicals & Schema" },
      { label: "Content", value: "Intent-Mapped Keywords" },
      { label: "Authority", value: "Ethical Off-Page Strategy" },
    ],
  },
  marketing: {
    header: "DIGITAL MARKETING",
    meta: "Acquisition & Brand",
    rows: [
      { label: "Channels", value: "Search, Social & Paid Media" },
      { label: "Landing Pages", value: "Message-Matched Funnels" },
      { label: "Measurement", value: "GA4 & Conversion Attribution" },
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
