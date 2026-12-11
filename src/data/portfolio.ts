export type PortfolioCategory =
  | "All"
  | "Websites"
  | "E-commerce"
  | "Shopify"
  | "WordPress"
  | "Digital Solutions";

export interface PortfolioProject {
  slug: string;
  title: string;
  isDemo: boolean;
  demoLabel: string;
  category: Exclude<PortfolioCategory, "All">;
  shortDescription: string;
  summary: string;
  clientPlaceholder: string;
  timelinePlaceholder: string;
  technologies: string[];
  objectives: string[];
  challenges: string[];
  solutions: string[];
  outcomesPlaceholder: string[];
  visualTheme: "saas-platform" | "commerce-grid" | "shopify-lookbook" | "editorial-wp" | "analytics-hub" | "b2b-portal";
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "E-commerce",
  "Shopify",
  "WordPress",
  "Digital Solutions",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "enterprise-cloud-platform-demo",
    title: "Enterprise Cloud Architecture Platform",
    isDemo: true,
    demoLabel: "Demo Concept Showcase",
    category: "Websites",
    shortDescription:
      "A high-clarity B2B software showcase demonstrating modular design systems, interactive architecture diagrams, and responsive storytelling.",
    summary:
      "This concept showcase illustrates how Hyvion Technologies structures enterprise corporate websites—combining fast Next.js rendering, accessible typography, and interactive product previews.",
    clientPlaceholder: "Demo Showcase — Replace with verified client name",
    timelinePlaceholder: "Concept Blueprint (Replace with actual duration)",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
    objectives: [
      "Present complex technical capabilities with clear visual hierarchy.",
      "Deliver smooth, lightweight motion that respects reduced-motion preferences.",
      "Structure pages for semantic SEO and instant mobile navigation.",
    ],
    challenges: [
      "Balancing futuristic 3D visual depth with fast First Contentful Paint.",
      "Organizing multi-product navigation without overwhelming first-time visitors.",
    ],
    solutions: [
      "Implemented a structured mega-menu paired with progressive WebGL loading.",
      "Designed a modular component library using consistent spacing and contrast tokens.",
    ],
    outcomesPlaceholder: [
      "[Actual project outcome metrics will be published here once a verified client case study is provided.]",
      "[Replace this placeholder with approved Core Web Vitals, conversion, or engagement data.]",
    ],
    visualTheme: "saas-platform",
  },
  {
    slug: "modular-commerce-storefront-demo",
    title: "Next-Gen Modular E-commerce Storefront",
    isDemo: true,
    demoLabel: "Demo Concept Showcase",
    category: "E-commerce",
    shortDescription:
      "A conversion-focused storefront architecture featuring instant catalog filtering, variant previews, and a streamlined slide-out cart.",
    summary:
      "Built as a reference blueprint for modern online retail, this demo highlights clean product merchandising, responsive grid adaptability, and distraction-free checkout ergonomics.",
    clientPlaceholder: "Demo Showcase — Replace with verified client name",
    timelinePlaceholder: "Concept Blueprint (Replace with actual duration)",
    technologies: ["Next.js", "Headless Commerce API", "TypeScript", "Tailwind CSS", "Stripe Integration Ready"],
    objectives: [
      "Enable effortless filtering across multi-variant product catalogs.",
      "Reduce friction between product discovery and cart review on mobile devices.",
      "Prepare clean structured product schema for organic search discovery.",
    ],
    challenges: [
      "Keeping rich product media crisp without slowing down mobile connections.",
      "Maintaining clear variant stock visibility inside compact mobile cards.",
    ],
    solutions: [
      "Engineered adaptive image delivery with responsive aspect containers.",
      "Created an intuitive quick-select drawer with real-time cart state clarity.",
    ],
    outcomesPlaceholder: [
      "[Actual e-commerce performance results will be inserted here when a live client project is approved.]",
      "[No fabricated revenue, conversion, or traffic numbers are displayed.]",
    ],
    visualTheme: "commerce-grid",
  },
  {
    slug: "shopify-brand-flagship-demo",
    title: "Bespoke Shopify 2.0 Brand Flagship",
    isDemo: true,
    demoLabel: "Demo Concept Showcase",
    category: "Shopify",
    shortDescription:
      "A custom Shopify Online Store 2.0 theme architecture with reusable merchandising sections, bundle logic, and metafield product specs.",
    summary:
      "This Shopify demonstration blueprint shows how bespoke Liquid sections give retail teams full editorial control while maintaining lightweight storefront performance.",
    clientPlaceholder: "Demo Showcase — Replace with verified client name",
    timelinePlaceholder: "Concept Blueprint (Replace with actual duration)",
    technologies: ["Shopify Online Store 2.0", "Liquid", "Metafields", "Tailwind CSS", "Shopify CLI"],
    objectives: [
      "Replace rigid default theme layouts with modular, brand-consistent sections.",
      "Minimize reliance on heavy third-party apps for core merchandising features.",
      "Empower non-technical store managers to launch seasonal drops quickly.",
    ],
    challenges: [
      "Avoiding script bloat commonly introduced by stacked third-party Shopify apps.",
      "Presenting detailed product specifications cleanly on small mobile viewports.",
    ],
    solutions: [
      "Engineered native Liquid metafield tabs and an integrated upsell cart drawer.",
      "Structured reusable JSON templates for landing pages and product collections.",
    ],
    outcomesPlaceholder: [
      "[Verified Shopify client outcomes will replace this placeholder upon project approval.]",
      "[Reserved for real storefront launch results and client feedback.]",
    ],
    visualTheme: "shopify-lookbook",
  },
  {
    slug: "wordpress-editorial-corporate-demo",
    title: "Modern WordPress & Elementor Corporate Hub",
    isDemo: true,
    demoLabel: "Demo Concept Showcase",
    category: "WordPress",
    shortDescription:
      "A cleanly architected WordPress & Elementor publishing platform featuring custom post types, global design tokens, and hardened security.",
    summary:
      "Designed to demonstrate disciplined WordPress engineering, this concept illustrates how marketing and editorial teams can publish freely without sacrificing speed or brand consistency.",
    clientPlaceholder: "Demo Showcase — Replace with verified client name",
    timelinePlaceholder: "Concept Blueprint (Replace with actual duration)",
    technologies: ["WordPress", "Elementor Pro", "ACF", "Semantic SEO", "Caching & Hardening"],
    objectives: [
      "Establish locked global typography and brand color tokens for editors.",
      "Support structured resources, service pages, and blog publishing effortlessly.",
      "Keep plugin footprint lean for straightforward long-term maintenance.",
    ],
    challenges: [
      "Preventing layout drift when multiple team members publish new pages.",
      "Maintaining fast server response times on content-rich WordPress sites.",
    ],
    solutions: [
      "Built reusable Elementor template parts paired with structured ACF fields.",
      "Configured clean asset loading, image optimization, and backup workflows.",
    ],
    outcomesPlaceholder: [
      "[Approved WordPress client metrics and maintenance milestones will be added here.]",
      "[Placeholder content maintained until live client case studies are supplied.]",
    ],
    visualTheme: "editorial-wp",
  },
  {
    slug: "digital-growth-analytics-portal-demo",
    title: "Connected Digital Growth & SEO Command Hub",
    isDemo: true,
    demoLabel: "Demo Concept Showcase",
    category: "Digital Solutions",
    shortDescription:
      "A unified web portal concept demonstrating technical SEO monitoring, campaign landing page systems, and analytics clarity.",
    summary:
      "This digital solution blueprint illustrates how Hyvion Technologies connects web engineering with technical SEO and digital marketing measurement into a cohesive growth workflow.",
    clientPlaceholder: "Demo Showcase — Replace with verified client name",
    timelinePlaceholder: "Concept Blueprint (Replace with actual duration)",
    technologies: ["Next.js", "TypeScript", "GA4 & Search Console Architecture", "JSON-LD", "Tailwind CSS"],
    objectives: [
      "Unify technical SEO signals, landing page templates, and campaign attribution.",
      "Provide clear, jargon-free visibility into organic and paid funnel health.",
      "Enable rapid deployment of message-matched campaign landing pages.",
    ],
    challenges: [
      "Aligning marketing campaign velocity with consistent engineering quality.",
      "Ensuring structured data and tracking remain accurate across frequent updates.",
    ],
    solutions: [
      "Created schema-validated page templates with built-in SEO metadata controls.",
      "Designed clean visual reporting layouts focused on actionable conversion steps.",
    ],
    outcomesPlaceholder: [
      "[Actual client growth outcomes will be documented here once verified.]",
      "[No synthetic growth percentages or unverified claims are used.]",
    ],
    visualTheme: "analytics-hub",
  },
  {
    slug: "b2b-client-workflow-webapp-demo",
    title: "Custom B2B Client Portal & Workflow App",
    isDemo: true,
    demoLabel: "Demo Concept Showcase",
    category: "Digital Solutions",
    shortDescription:
      "An interactive web application concept for client onboarding, project milestone tracking, and structured document exchange.",
    summary:
      "Showcasing custom web application engineering, this demo outlines how service and technology firms can replace fragmented email threads with a branded digital workspace.",
    clientPlaceholder: "Demo Showcase — Replace with verified client name",
    timelinePlaceholder: "Concept Blueprint (Replace with actual duration)",
    technologies: ["React", "Next.js App Router", "TypeScript", "REST APIs", "Role-Ready Architecture"],
    objectives: [
      "Centralize client communication, deliverables, and approval workflows.",
      "Deliver an intuitive interface that works seamlessly on desktop and tablet.",
      "Architect clean API boundaries ready for CRM or ERP integration.",
    ],
    challenges: [
      "Designing dense workflow tables and status timelines without visual clutter.",
      "Ensuring responsive usability for stakeholders reviewing updates on mobile.",
    ],
    solutions: [
      "Applied progressive disclosure cards and crisp status indicators.",
      "Structured modular TypeScript interfaces for predictable state management.",
    ],
    outcomesPlaceholder: [
      "[Verified client workflow improvements will be added here upon completion of live projects.]",
      "[Demo showcase provided solely to illustrate technical capability.]",
    ],
    visualTheme: "b2b-portal",
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
