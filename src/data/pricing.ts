export type CurrencyCode = "PKR" | "USD";

export const PRICING_STORAGE_KEY = "hyvion_preferred_currency";
export const EXCHANGE_RATE_NOTE = "Approximate 2026 conversion at Rs 280 = $1 USD";
export const PRICING_DISCLAIMER =
  "Final quote depends on scope. Prices exclude domain, hosting, paid ad spend and third-party app/plugin costs.";

export interface WebsitePackage {
  id: "starter" | "business" | "premium";
  name: string;
  subtitle: string;
  featured?: boolean;
  badge?: string;
  price: {
    PKR: string;
    USD: string;
  };
  timeline: string;
  features: string[];
  recommendedService: string;
}

export interface ServicePriceRow {
  slug?: string;
  name: string;
  billing: "project" | "monthly";
  note?: string;
  price: {
    PKR: string;
    USD: string;
  };
}

export interface PricingAddon {
  name: string;
  detail: string;
  price: {
    PKR: string;
    USD: string;
  };
}

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: "starter",
    name: "Starter",
    subtitle: "Landing page / 1–3 pages",
    price: {
      PKR: "PKR 25,000 – 60,000",
      USD: "$90 – $215",
    },
    timeline: "7–10 days",
    features: [
      "Mobile-first responsive design",
      "Working contact form with spam protection",
      "Direct WhatsApp chat button",
      "Basic on-page SEO & meta tags",
      "1 revision round",
      "7–10 business days delivery",
    ],
    recommendedService: "Custom Website Development",
  },
  {
    id: "business",
    name: "Business",
    subtitle: "5–10 page website",
    featured: true,
    badge: "Most Popular",
    price: {
      PKR: "PKR 60,000 – 180,000",
      USD: "$215 – $640",
    },
    timeline: "2–4 weeks",
    features: [
      "Custom brand-aligned UI/UX design",
      "CMS / blog setup for easy content edits",
      "Speed & Core Web Vitals optimization",
      "Google Analytics + Search Console setup",
      "Basic JSON-LD structured schema",
      "2–3 revision rounds",
      "2–4 weeks delivery",
      "1 month free post-launch support",
    ],
    recommendedService: "Custom Website Development",
  },
  {
    id: "premium",
    name: "Premium",
    subtitle: "Custom Next.js website / web app",
    price: {
      PKR: "PKR 180,000 – 500,000+",
      USD: "$640 – $1,800+",
    },
    timeline: "4–8 weeks",
    features: [
      "Fully custom UI/UX & interactive animations",
      "Custom API & third-party integrations",
      "Dedicated admin panel / dashboard",
      "Advanced technical SEO & schema markup",
      "Unlimited revisions during design phase",
      "4–8 weeks delivery",
      "3 months free post-launch support",
    ],
    recommendedService: "Custom Website Development",
  },
];

export const SERVICE_PRICING_TABLE: ServicePriceRow[] = [
  {
    slug: "custom-website-development",
    name: "Custom Website Development",
    billing: "project",
    note: "Next.js, React, corporate sites & custom web apps",
    price: {
      PKR: "PKR 60,000 – 500,000+",
      USD: "$215 – $1,800+",
    },
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development (custom / WooCommerce)",
    billing: "project",
    note: "Full-stack stores, checkout, inventory & admin",
    price: {
      PKR: "PKR 100,000 – 400,000",
      USD: "$360 – $1,430",
    },
  },
  {
    slug: "shopify-development",
    name: "Shopify Store Development",
    billing: "project",
    note: "Shopify OS 2.0 custom sections, setup & speed",
    price: {
      PKR: "PKR 80,000 – 350,000",
      USD: "$285 – $1,250",
    },
  },
  {
    slug: "wordpress-development",
    name: "WordPress / Elementor Website",
    billing: "project",
    note: "Clean Elementor/ACF builds with caching & security",
    price: {
      PKR: "PKR 40,000 – 200,000",
      USD: "$145 – $715",
    },
  },
  {
    slug: "seo",
    name: "SEO (monthly retainer)",
    billing: "monthly",
    note: "Technical audits, on-page SEO, content & Search Console",
    price: {
      PKR: "PKR 15,000 – 80,000 /month",
      USD: "$55 – $285 /month",
    },
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing / Social Media Management",
    billing: "monthly",
    note: "Monthly management (excludes paid ad spend)",
    price: {
      PKR: "PKR 25,000 – 120,000 /month",
      USD: "$90 – $430 /month",
    },
  },
  {
    name: "Website Maintenance & Support",
    billing: "monthly",
    note: "Updates, backups, uptime monitoring & minor edits",
    price: {
      PKR: "PKR 5,000 – 25,000 /month",
      USD: "$18 – $90 /month",
    },
  },
];

export const PRICING_ADDONS: PricingAddon[] = [
  {
    name: "Logo & Brand Kit",
    detail: "Primary logo, color palette, typography & usage assets",
    price: {
      PKR: "PKR 10,000 – 40,000",
      USD: "$35 – $145",
    },
  },
  {
    name: "Extra Page",
    detail: "Additional custom-designed responsive page",
    price: {
      PKR: "PKR 3,000 – 8,000",
      USD: "$10 – $30",
    },
  },
  {
    name: "Payment Gateway Integration",
    detail: "JazzCash, Easypaisa, PayFast, or Stripe checkout integration",
    price: {
      PKR: "PKR 15,000 – 40,000",
      USD: "$55 – $145",
    },
  },
  {
    name: "Content Writing (Per Page)",
    detail: "SEO-friendly web copy structured for readability and conversion",
    price: {
      PKR: "PKR 1,500 – 5,000",
      USD: "$5 – $18",
    },
  },
];

export const INCLUDED_IN_EVERY_PROJECT: string[] = [
  "Mobile-first responsive testing across phone, tablet, and desktop widths",
  "Clean semantic HTML, SSL/HTTPS readiness, and security headers",
  "On-page SEO essentials (titles, descriptions, canonicals, sitemap)",
  "Direct WhatsApp & email communication with weekly progress updates",
  "Full ownership of your codebase, domain, and content upon final payment",
  "Handover guide so your team knows how to manage updates smoothly",
];

export const PAYMENT_TERMS = {
  project:
    "50% advance payment to kick off discovery and design, and 50% upon staging approval before final production launch.",
  monthly:
    "Monthly SEO, digital marketing, and maintenance retainers are billed in advance at the start of each billing cycle.",
  methods:
    "Local Pakistani bank transfer (IBFT), Raast, JazzCash/Easypaisa for add-ons, and international wire / Wise / Payoneer for overseas clients.",
} as const;

export const CONTACT_BUDGET_OPTIONS = [
  "PKR 25,000 – 60,000 ($90 – $215)",
  "PKR 60,000 – 180,000 ($215 – $640)",
  "PKR 180,000 – 500,000+ ($640 – $1,800+)",
  "Monthly Retainer — PKR 15,000 – 120,000/mo ($55 – $430/mo)",
  "Not sure yet — Need a recommendation",
] as const;

export function getServicePricingBySlug(slug: string): ServicePriceRow | undefined {
  return SERVICE_PRICING_TABLE.find((row) => row.slug === slug);
}
