export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Facebook";
  href: string;
}

export interface VerifiedTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectType: string;
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://hyviontechnologies.com"
).replace(/\/+$/, "");

export const CONTACT_EMAIL = "hyviontechnologies@gmail.com";

export const SITE_CONFIG = {
  name: "Hyvion Technologies",
  tagline: "Innovate. Connect. Grow.",
  founder: {
    name: "Muhammad Zain Shabbir",
    role: "CEO & Founder",
    image: "/team/muhammad-zain-shabbir-v2.jpg",
    quote:
      "Good software and web design come down to clarity: listening carefully to how a business actually works, building clean systems that hold up over time, and staying accountable after launch.",
    bio: "As CEO & Founder of Hyvion Technologies, Muhammad Zain Shabbir oversees client partnerships, technical direction, and delivery standards across custom websites, bespoke e-commerce stores, Shopify, WordPress, SEO, and digital marketing.",
  },
  description:
    "Hyvion Technologies builds custom Next.js websites, e-commerce stores, Shopify & WordPress sites, and technical SEO from Lahore, Pakistan.",
  url: SITE_URL,
  contact: {
    email: CONTACT_EMAIL,
    phone: "+92 315 4909015",
    phoneHref: "tel:+923154909015",
    whatsappNumber: "923154909015",
    whatsappUrl:
      "https://wa.me/923154909015?text=Hi%20Hyvion%2C%20I%27d%20like%20a%20quote%20for%20a%20website.",
    location: "Lahore, Pakistan (Remote)",
    city: "Lahore",
    country: "Pakistan",
    hours: "Monday – Saturday, 10:00 AM – 7:00 PM PKT",
  },
  social: [
    {
      name: "GitHub",
      href: "https://github.com/Hyvion-Technologies",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/hyvion-technologies/",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1KgMDzFwby/",
    },
  ] as readonly SocialLink[],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  footerCompanyLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
  activities: readonly string[];
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We review your business model, target customers, competitors, existing website or store, and commercial goals before proposing a single technical decision.",
    deliverable: "Discovery Brief & Requirement Map",
    activities: [
      "Stakeholder kickoff & goal alignment",
      "Audit of existing site, storefront, or analytics",
      "Clear scope definition and requirement mapping",
    ],
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We translate your goals into a clear sitemap, platform recommendation, SEO URL structure, and milestone schedule so every deliverable is predictable.",
    deliverable: "Sitemap, Tech Stack & Project Roadmap",
    activities: [
      "Information architecture & conversion flow mapping",
      "Tech stack selection (Next.js, Custom E-commerce, Shopify, or WordPress)",
      "SEO structure and milestone timeline",
    ],
  },
  {
    number: "03",
    title: "Design",
    description:
      "We design responsive layouts, typography, and component systems tailored to your brand so visitors can scan, trust, and convert effortlessly on mobile and desktop.",
    deliverable: "Wireframes & High-Fidelity UI Designs",
    activities: [
      "Wireframes for key pages and user journeys",
      "High-fidelity desktop and mobile UI screens",
      "Structured feedback and revision rounds",
    ],
  },
  {
    number: "04",
    title: "Develop",
    description:
      "Our engineers build the frontend, CMS or commerce backend, payment and API integrations, and performance foundations with clean, maintainable code.",
    deliverable: "Staging Build with Weekly Progress Updates",
    activities: [
      "Modular, type-safe frontend & backend engineering",
      "Checkout, CMS, analytics, and third-party integrations",
      "Weekly staging links so you inspect live progress",
    ],
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Before going live, we verify every page across breakpoints, test all forms and checkout paths, check technical SEO metadata, and hand over full documentation.",
    deliverable: "QA Checklist, Deployment & Handover",
    activities: [
      "Cross-browser and mobile breakpoint QA (375px–1440px+)",
      "Technical SEO verification: sitemap, canonicals, schema, redirects",
      "Production deployment, SSL, and team handover walkthrough",
    ],
  },
  {
    number: "06",
    title: "Grow",
    description:
      "After launch, we help your site earn search visibility and inquiries through ongoing technical SEO, performance monitoring, analytics reporting, and maintenance.",
    deliverable: "SEO, Analytics Reports & Ongoing Support",
    activities: [
      "Post-launch monitoring and responsive technical support",
      "Monthly SEO improvements and analytics reporting",
      "Iterative conversion and feature updates as you scale",
    ],
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    id: "client-focused",
    title: "Client-Focused Approach",
    description:
      "We start by understanding how your business operates and how customers buy from you—then tailor the scope to what actually matters.",
    tag: "Partnership",
  },
  {
    id: "modern-tech",
    title: "Modern Technology",
    description:
      "We use proven, maintainable tools—TypeScript, React, Next.js, custom full-stack commerce architectures, Shopify 2.0, and clean WordPress setups—without unnecessary bloat.",
    tag: "Engineering",
  },
  {
    id: "creative-solutions",
    title: "Creative Solutions",
    description:
      "Every layout is designed around your brand and content rather than forcing your company into a recycled theme.",
    tag: "Design",
  },
  {
    id: "quality-development",
    title: "Quality Development",
    description:
      "Responsive testing, accessibility checks, clean code structure, and fast page loads are part of standard delivery.",
    tag: "Standards",
  },
  {
    id: "scalable-experiences",
    title: "Scalable Digital Experiences",
    description:
      "We structure pages, catalogs, and CMS templates so your team can add new products, articles, and services without rebuilding.",
    tag: "Longevity",
  },
  {
    id: "reliable-support",
    title: "Reliable Support",
    description:
      "You get direct communication and dependable post-launch maintenance whenever updates, fixes, or new features are needed.",
    tag: "Support",
  },
] as const;

/**
 * Toggle to true once verified client testimonials are added to VERIFIED_TESTIMONIALS.
 */
export const SHOW_TESTIMONIALS = false;

export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];

export const PROOF_STRIP_ITEMS = [
  {
    value: "Mobile-first",
    label: "Tested on every screen size",
  },
  {
    value: "SEO-ready",
    label: "Clean metadata & schema built in",
  },
  {
    value: "Fast delivery",
    label: "Clear milestones & staging previews",
  },
  {
    value: "Post-launch support",
    label: "Ongoing care after handover",
  },
] as const;
