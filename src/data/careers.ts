export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  isPlaceholder: boolean;
  summary: string;
  responsibilities: string[];
  skills: string[];
}

export const CAREER_BENEFITS = [
  {
    title: "Craft-Driven Engineering Culture",
    description:
      "Work on modern web architectures, custom e-commerce builds, and thoughtful digital systems without cutting corners.",
  },
  {
    title: "Collaborative & Flexible Environment",
    description:
      "Clear communication, focused deep-work blocks, and collaborative design-engineering reviews.",
  },
  {
    title: "Continuous Learning & Growth",
    description:
      "Exposure to full-lifecycle projects spanning Next.js, Shopify, WordPress, technical SEO, and growth systems.",
  },
  {
    title: "Ownership & Meaningful Impact",
    description:
      "Every contributor sees their design, code, or strategy launch cleanly and help real businesses grow.",
  },
] as const;

export const PLACEHOLDER_OPENINGS: JobOpening[] = [
  {
    id: "frontend-engineer-placeholder",
    title: "Frontend Engineer (React / Next.js)",
    department: "Web Engineering",
    location: "Remote / Hybrid [Placeholder]",
    type: "Full-Time [Sample Role]",
    isPlaceholder: true,
    summary:
      "Placeholder role template: Help architect responsive websites, interactive UI components, and high-performance Next.js applications.",
    responsibilities: [
      "Build reusable, accessible React and TypeScript interfaces with Tailwind CSS.",
      "Collaborate with designers to deliver smooth, performance-conscious animations.",
      "Optimize Core Web Vitals and semantic structure across client builds.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "shopify-wordpress-developer-placeholder",
    title: "Shopify & WordPress Developer",
    department: "Commerce & CMS",
    location: "Remote / Hybrid [Placeholder]",
    type: "Full-Time [Sample Role]",
    isPlaceholder: true,
    summary:
      "Placeholder role template: Develop custom Shopify Online Store 2.0 themes, Elementor/WordPress builds, and clean store optimizations.",
    responsibilities: [
      "Create modular Liquid sections, metafield architectures, and tailored WordPress templates.",
      "Optimize storefront speed, mobile UX, and checkout readiness.",
      "Support ongoing maintenance, updates, and technical improvements.",
    ],
    skills: ["Shopify Liquid", "WordPress", "Elementor", "HTML/CSS/JS", "E-commerce UX"],
  },
  {
    id: "ui-ux-designer-placeholder",
    title: "UI/UX & Brand Interface Designer",
    department: "Design Studio",
    location: "Remote / Hybrid [Placeholder]",
    type: "Full-Time / Contract [Sample Role]",
    isPlaceholder: true,
    summary:
      "Placeholder role template: Craft modern web design systems, interactive prototypes, and brand-aligned digital experiences.",
    responsibilities: [
      "Translate business goals into clear wireframes, visual systems, and responsive layouts.",
      "Collaborate directly with engineers during implementation and QA.",
      "Maintain high standards for typography, spacing, and visual hierarchy.",
    ],
    skills: ["Figma", "Design Systems", "Responsive UI", "Prototyping", "Visual Craft"],
  },
  {
    id: "seo-digital-marketing-placeholder",
    title: "SEO & Digital Growth Specialist",
    department: "Growth & Marketing",
    location: "Remote / Hybrid [Placeholder]",
    type: "Full-Time [Sample Role]",
    isPlaceholder: true,
    summary:
      "Placeholder role template: Lead technical SEO audits, keyword architectures, and coordinated digital marketing campaigns.",
    responsibilities: [
      "Conduct technical and on-page SEO audits alongside web engineering teams.",
      "Plan and manage structured paid and organic digital growth campaigns.",
      "Deliver transparent analytics reporting tied to meaningful business inquiries.",
    ],
    skills: ["Technical SEO", "GA4 & Search Console", "Paid Media", "Content Strategy"],
  },
];
