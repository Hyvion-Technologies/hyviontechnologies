export const SITE_CONFIG = {
  name: "Hyvion Technologies",
  tagline: "Innovate. Connect. Grow.",
  founder: {
    name: "Muhammad Zain Shabbir",
    role: "CEO & Founder",
    image: "/team/muhammad-zain-shabbir-v2.jpg",
    quote:
      "Good software and web design come down to clarity: listening carefully to how a business actually works, building clean systems that hold up over time, and staying accountable after launch.",
    bio: "As CEO & Founder of Hyvion Technologies, Muhammad Zain Shabbir oversees client partnerships, technical direction, and delivery standards across custom websites, custom-built e-commerce stores, Shopify, WordPress, SEO, and digital marketing.",
  },
  description:
    "Hyvion Technologies is a software development and digital agency building custom websites, bespoke e-commerce stores from scratch, Shopify and WordPress platforms, technical SEO, and digital marketing programs.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hyviontechnologies.example",
  contact: {
    emailPlaceholder: "hello@hyviontechnologies.example",
    phonePlaceholder: "+1 (000) 000-0000 [Placeholder]",
    locationPlaceholder: "Global Remote & Regional Office [Address Placeholder]",
    hoursPlaceholder: "Monday – Friday, 9:00 AM – 6:00 PM [Timezone Placeholder]",
  },
  social: [
    { name: "LinkedIn", href: "https://linkedin.com", placeholder: true },
    { name: "GitHub", href: "https://github.com", placeholder: true },
    { name: "X / Twitter", href: "https://x.com", placeholder: true },
    { name: "Instagram", href: "https://instagram.com", placeholder: true },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We review your business model, customers, existing site or store, and practical goals before writing a single line of code.",
    deliverable: "Project Brief & Scope Outline",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We map out the sitemap, technical stack, content structure, and delivery milestones so expectations are clear from the start.",
    deliverable: "Architecture Plan & Timeline",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We design clean, responsive page layouts and interface components tailored to your brand and easy for visitors to navigate.",
    deliverable: "Interactive Design Prototype",
  },
  {
    number: "04",
    title: "Develop",
    description:
      "We engineer the frontend, integrations, and CMS or storefront templates with clean, maintainable code.",
    deliverable: "Staging Build & Codebase",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "We test across desktop and mobile devices, verify forms, redirects, and SEO metadata, and deploy smoothly to production.",
    deliverable: "QA Sign-Off & Production Release",
  },
  {
    number: "06",
    title: "Grow",
    description:
      "After launch, we support updates, technical maintenance, SEO improvements, and marketing campaigns as your needs evolve.",
    deliverable: "Ongoing Support & Optimization",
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

export const SHOW_TESTIMONIALS = false;

export const PROOF_STRIP_ITEMS = [
  {
    value: "Custom-coded",
    label: "No recycled themes",
  },
  {
    value: "Next.js · Shopify · WordPress",
    label: "One coordinated team",
  },
  {
    value: "Mobile-first",
    label: "Tested on every breakpoint",
  },
  {
    value: "< 24h",
    label: "Response time",
  },
] as const;

export interface TestimonialPlaceholder {
  id: string;
  label: string;
  quote: string;
  authorPlaceholder: string;
  rolePlaceholder: string;
  projectType: string;
}

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: "testimonial-slot-1",
    label: "Client Review Slot 01",
    quote:
      "Verified client feedback for Custom Website Development engagements will be published here once approved by the client.",
    authorPlaceholder: "Client Name (Pending Publication)",
    rolePlaceholder: "Title & Organization",
    projectType: "Custom Website Development",
  },
  {
    id: "testimonial-slot-2",
    label: "Client Review Slot 02",
    quote:
      "Verified client feedback for E-commerce and Shopify Development projects will be published here once approved by the client.",
    authorPlaceholder: "Client Name (Pending Publication)",
    rolePlaceholder: "Title & Organization",
    projectType: "E-commerce & Shopify",
  },
  {
    id: "testimonial-slot-3",
    label: "Client Review Slot 03",
    quote:
      "Verified client feedback for SEO and Digital Marketing partnerships will be published here once approved by the client.",
    authorPlaceholder: "Client Name (Pending Publication)",
    rolePlaceholder: "Title & Organization",
    projectType: "SEO & Digital Marketing",
  },
];
