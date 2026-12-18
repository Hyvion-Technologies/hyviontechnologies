export const SITE_CONFIG = {
  name: "Hyvion Technologies",
  tagline: "Innovate. Connect. Grow.",
  founder: {
    name: "Muhammad Zain Shabbir",
    role: "Founder",
    image: "/team/muhammad-zain-shabbir-v2.jpg",
    quote:
      "Most clients don't want jargon. They want a site that loads fast, looks credible, brings in leads, and doesn't break three months after launch.",
    bio: "Muhammad Zain Shabbir founded Hyvion Technologies in Lahore to help businesses build custom websites, online stores, Shopify and WordPress sites, and practical SEO without dealing with three separate agencies.",
  },
  description:
    "Hyvion Technologies is a Lahore-based remote web agency building custom Next.js websites, online stores, Shopify and WordPress sites, and technical SEO.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://hyviontechnologies.vercel.app",
  contact: {
    email: "hyviontechnologies@gmail.com",
    phoneDisplay: "+92 315 4909015",
    phoneRaw: "+923154909015",
    whatsappNumber: "923154909015",
    whatsappPrefill: "Hi Hyvion, I'd like a quote for a website.",
    location: "Lahore, Pakistan (Remote)",
    city: "Lahore",
    country: "PK",
    hours: "Monday – Saturday, 10:00 AM – 7:00 PM PKT (UTC+5)",
  },
  social: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/hyvion-technologies/",
    },
    {
      name: "GitHub",
      href: "https://github.com/Hyvion-Technologies",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1KgMDzFwby/",
    },
  ],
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
    { label: "Our Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
  SITE_CONFIG.contact.whatsappPrefill
)}`;

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
  activities: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We talk through your business, customers, current website or store, and what you actually need the new site to do.",
    deliverable: "Discovery Brief & Requirement Map",
    activities: [
      "Kickoff call to clarify goals and pages needed",
      "Review of your existing site, store, or competitors",
      "Written scope list so nothing is ambiguous",
    ],
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We map out the pages, pick the right platform (Next.js, Shopify, or WordPress), plan URLs for SEO, and set weekly milestones.",
    deliverable: "Sitemap, Tech Stack & Project Roadmap",
    activities: [
      "Page sitemap and user navigation flow",
      "Platform and tech stack choice based on budget and editing needs",
      "URL plan and delivery schedule",
    ],
  },
  {
    number: "03",
    title: "Design",
    description:
      "We design clean mobile and desktop layouts around your brand and real copy so visitors can find what they need quickly.",
    deliverable: "Wireframes & High-Fidelity UI Designs",
    activities: [
      "Page wireframes for desktop and mobile",
      "Typography, colors, and component styling",
      "Revision rounds before development begins",
    ],
  },
  {
    number: "04",
    title: "Develop",
    description:
      "We write the code, connect forms, payments, or CMS fields, and share staging links every week so you see real progress.",
    deliverable: "Staging Build with Weekly Progress Updates",
    activities: [
      "Clean frontend and backend build",
      "Payment gateways, WhatsApp, CMS, or Shopify/WordPress setup",
      "Weekly staging preview links for feedback",
    ],
  },
  {
    number: "05",
    title: "Launch",
    description:
      "We test every form, button, link, and phone screen size, verify SEO tags and speed, connect your domain, and hand over full access.",
    deliverable: "QA Checklist, Deployment & Handover",
    activities: [
      "Desktop, tablet, and phone QA across real screen widths",
      "Meta tags, sitemap, canonical URLs, and analytics check",
      "Domain connection, SSL check, and admin walkthrough",
    ],
  },
  {
    number: "06",
    title: "Grow",
    description:
      "After launch, we stay available for bug fixes, updates, monthly SEO work, and campaign landing pages as your business grows.",
    deliverable: "SEO, Analytics Reports & Ongoing Support",
    activities: [
      "Post-launch bug fixes and routine maintenance",
      "Search Console tracking and monthly SEO updates",
      "New pages or features whenever you expand",
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "direct-communication",
    title: "Direct communication",
    description:
      "You talk directly with the people designing and coding your project over WhatsApp, email, or calls, not a middleman account manager.",
    tag: "Direct",
  },
  {
    id: "right-platform",
    title: "Right tool for the job",
    description:
      "We recommend Next.js for custom speed and web apps, Shopify for quick retail ops, and WordPress when your team publishes frequently.",
    tag: "Practical",
  },
  {
    id: "no-bloated-themes",
    title: "No bloated themes",
    description:
      "Layouts are built around your actual services and products instead of cramming your business into a slow recycled template.",
    tag: "Custom",
  },
  {
    id: "tested-before-handover",
    title: "Tested on real screen sizes",
    description:
      "Every page, form, and checkout flow is checked on mobile and desktop widths before we push anything live.",
    tag: "QA",
  },
  {
    id: "you-own-everything",
    title: "Full ownership",
    description:
      "Once the final invoice is paid, you own the code repository, domain, hosting accounts, and content with zero lock-in.",
    tag: "Ownership",
  },
  {
    id: "after-launch-support",
    title: "Support after launch",
    description:
      "We don't disappear after deployment. Included support windows and optional monthly maintenance keep your site running smoothly.",
    tag: "Support",
  },
] as const;

export const PROOF_STRIP_ITEMS = [
  {
    value: "Mobile-first",
    label: "Tested on every screen size",
  },
  {
    value: "SEO-ready",
    label: "Clean metadata & schema",
  },
  {
    value: "Weekly previews",
    label: "See real progress live",
  },
  {
    value: "Post-launch support",
    label: "Direct help when needed",
  },
] as const;

/**
 * Toggle to true once verified client testimonials are added to CLIENT_TESTIMONIALS.
 */
export const SHOW_TESTIMONIALS = false;

export interface ClientTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  projectType: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [];
