export const SITE_CONFIG = {
  name: "Hyvion Technologies",
  tagline: "Innovate. Connect. Grow.",
  founder: {
    name: "Muhammad Zain Shabbir",
    role: "CEO & Founder",
    image: "/team/muhammad-zain-shabbir-v2.jpg",
    quote:
      "At Hyvion Technologies, our goal is simple: combine thoughtful design, reliable software engineering, and clear digital strategy so every business we partner with can innovate with confidence and grow sustainably.",
    bio: "As CEO & Founder of Hyvion Technologies, Muhammad Zain Shabbir leads the agency's vision, client partnerships, and quality standards across custom web development, e-commerce, Shopify, WordPress, SEO, and digital marketing.",
  },
  description:
    "Hyvion Technologies is a modern software development and digital solutions agency building custom websites, e-commerce experiences, Shopify and WordPress platforms, SEO systems, and digital growth strategies.",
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
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the client's business, audience, technical landscape, goals, and functional requirements.",
    deliverable: "Discovery Brief & Requirement Map",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "Create the project roadmap, information architecture, conversion plan, and scalable technical strategy.",
    deliverable: "Technical Architecture & Roadmap",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Develop modern, brand-aligned, and user-friendly interfaces with interactive prototypes and design systems.",
    deliverable: "Interactive UI/UX Prototype",
  },
  {
    number: "04",
    title: "Develop",
    description:
      "Build reliable, high-performance, and scalable digital solutions with clean engineering and best practices.",
    deliverable: "Production-Ready Codebase",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Test across devices, optimize Core Web Vitals and SEO foundations, and launch the final product smoothly.",
    deliverable: "QA Verification & Live Deployment",
  },
  {
    number: "06",
    title: "Grow",
    description:
      "Provide ongoing improvements, analytics-informed iteration, maintenance, and reliable technical support.",
    deliverable: "Continuous Optimization & Support",
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    id: "client-focused",
    title: "Client-Focused Approach",
    description:
      "Every engagement begins with listening. We align architecture, design decisions, and timelines directly with your business objectives.",
    tag: "Partnership First",
  },
  {
    id: "modern-tech",
    title: "Modern Technology",
    description:
      "We build on resilient, future-ready stacks—TypeScript, Next.js, headless commerce, and semantic web standards—without bloated legacy dependencies.",
    tag: "Future-Ready Stack",
  },
  {
    id: "creative-solutions",
    title: "Creative Solutions",
    description:
      "We pair visual craft with pragmatic problem-solving so your digital presence feels distinct, memorable, and effortless to navigate.",
    tag: "Bespoke Craft",
  },
  {
    id: "quality-development",
    title: "Quality Development",
    description:
      "Clean component architecture, responsive precision, accessibility awareness, and rigorous QA are built into every sprint from day one.",
    tag: "Engineering Rigor",
  },
  {
    id: "scalable-experiences",
    title: "Scalable Digital Experiences",
    description:
      "Whether launching a brand site or a high-catalog storefront, we structure systems that expand smoothly as your traffic and product lines grow.",
    tag: "Built to Scale",
  },
  {
    id: "reliable-support",
    title: "Reliable Support",
    description:
      "Launch is only the beginning. We offer structured maintenance, performance monitoring, and responsive guidance long after go-live.",
    tag: "Long-Term Reliability",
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
    label: "Client Testimonial Placeholder 01",
    quote:
      "[Verified client testimonial will be added here once approved for publication. This slot is reserved for feedback on Custom Website Development engagements.]",
    authorPlaceholder: "Client Representative (Placeholder)",
    rolePlaceholder: "Role & Company Name (Pending Approval)",
    projectType: "Custom Website Development",
  },
  {
    id: "testimonial-slot-2",
    label: "Client Testimonial Placeholder 02",
    quote:
      "[Verified client testimonial will be added here once approved for publication. This slot is reserved for feedback on E-commerce & Shopify Development projects.]",
    authorPlaceholder: "Client Representative (Placeholder)",
    rolePlaceholder: "Role & Company Name (Pending Approval)",
    projectType: "E-commerce & Shopify",
  },
  {
    id: "testimonial-slot-3",
    label: "Client Testimonial Placeholder 03",
    quote:
      "[Verified client testimonial will be added here once approved for publication. This slot is reserved for feedback on SEO & Digital Marketing partnerships.]",
    authorPlaceholder: "Client Representative (Placeholder)",
    rolePlaceholder: "Role & Company Name (Pending Approval)",
    projectType: "SEO & Digital Marketing",
  },
];
