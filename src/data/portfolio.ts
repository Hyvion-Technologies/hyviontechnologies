export type PortfolioCategory = "All" | "Websites" | "E-commerce";

export interface PortfolioProject {
  slug: string;
  title: string;
  isDemo: boolean;
  demoLabel?: string;
  result?: string;
  image?: string;
  gallery?: { src: string; caption: string }[];
  url?: string;
  repoUrl?: string;
  category: Exclude<PortfolioCategory, "All">;
  shortDescription: string;
  summary: string;
  client: string;
  timeline: string;
  technologies: string[];
  objectives: string[];
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  visualTheme:
    | "saas-platform"
    | "commerce-grid"
    | "shopify-lookbook"
    | "editorial-wp"
    | "analytics-hub"
    | "b2b-portal";
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "E-commerce",
];

/**
 * Delivered client work. Append new shipped projects to this array as they launch.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "rang-e-rosh-ecommerce",
    title: "Rang e Rosh — Online Store & Admin Panel",
    isDemo: false,
    category: "E-commerce",
    shortDescription:
      "Custom online store and admin dashboard for a Pakistani stitched ladies' clothing (Pret) brand with per-size stock limits, COD/bank checkout, and WhatsApp order confirmation.",
    summary:
      "Built a full-stack online store and admin console for Rang e Rosh, a Pakistani ladies' Pret clothing brand. Customers can browse stitched suits by collection and size, add items with live stock limits, and check out via COD or bank transfer with WhatsApp confirmation. The admin panel manages products, orders, per-size stock history, and Meta/TikTok ad tracking.",
    url: "https://rangeroshecommercestore.vercel.app",
    repoUrl: "https://github.com/zainshabbir04/rangeroshecommercestore",
    image: "/portfolio/rang-e-rosh-ecommerce.png",
    gallery: [
      {
        src: "/portfolio/rang-e-rosh/01_home.png",
        caption: "Storefront Homepage",
      },
      {
        src: "/portfolio/rang-e-rosh/02_shop.png",
        caption: "Pret Catalog & Filters",
      },
      {
        src: "/portfolio/rang-e-rosh/03_product.png",
        caption: "Product Page with Per-Size Stock",
      },
      {
        src: "/portfolio/rang-e-rosh/04_cart_drawer.png",
        caption: "Cart Drawer with Live Stock Limits",
      },
      {
        src: "/portfolio/rang-e-rosh/05_checkout.png",
        caption: "COD & Bank Transfer Checkout",
      },
      {
        src: "/portfolio/rang-e-rosh/06_admin_dashboard.png",
        caption: "Admin Sales & Stock Overview",
      },
      {
        src: "/portfolio/rang-e-rosh/07_admin_orders.png",
        caption: "Order Workflow & WhatsApp Confirmation",
      },
      {
        src: "/portfolio/rang-e-rosh/09_admin_inventory.png",
        caption: "Per-Size Inventory Management",
      },
    ],
    client: "Rang e Rosh (rangerosh.com)",
    timeline: "Full-Stack Storefront + Admin Panel",
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Node.js / Express",
      "SQLite / Cloudflare Workers",
      "Meta CAPI & TikTok Pixel",
    ],
    objectives: [
      "Build a fast custom clothing store without paying ongoing Shopify plugin fees.",
      "Track stock separately per size (XS to XL) so sold-out sizes cannot be over-ordered.",
      "Connect COD checkout with WhatsApp confirmation and Meta/TikTok ad pixels.",
    ],
    challenges: [
      "Preventing two shoppers from ordering the last piece in the same size at once.",
      "Making ad tracking accurate on iOS/mobile using server-side Meta Conversions API.",
    ],
    solutions: [
      "Added server-side stock reservation, deduction, and automatic restore on cancelled orders.",
      "Built a JWT-secured admin console with per-size stock logs, CSV catalog feeds, and hashed CAPI events.",
    ],
    outcomes: [
      "Shipped full storefront and admin panel with automated end-to-end checkout tests.",
    ],
    visualTheme: "commerce-grid",
  },
  {
    slug: "zcom-networks",
    title: "Z COM Networks",
    isDemo: false,
    category: "Websites",
    shortDescription:
      "Corporate website for Z COM Networks Private Limited, an ISP offering residential and business fiber internet with 24/7 local support.",
    summary:
      "Designed and coded the corporate website for Z COM Networks Private Limited. The site lays out home fiber packages, corporate bandwidth plans, uptime commitments, and direct support contacts clearly across phone and desktop screens.",
    url: "https://zcomnetworks.com.pk/",
    repoUrl: "https://github.com/zainshabbir04/zcom-networks",
    image: "/portfolio/zcom-networks/04_fiber.jpg",
    gallery: [
      {
        src: "/portfolio/zcom-networks/04_fiber.jpg",
        caption: "Optical Fiber Backbone",
      },
      {
        src: "/portfolio/zcom-networks/02_about.jpg",
        caption: "Corporate Connectivity",
      },
      {
        src: "/portfolio/zcom-networks/03_infrastructure.jpg",
        caption: "Network Infrastructure",
      },
      {
        src: "/portfolio/zcom-networks.png",
        caption: "Live Website (zcomnetworks.com.pk)",
      },
    ],
    client: "Z COM Networks Private Limited",
    timeline: "Live at zcomnetworks.com.pk",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    objectives: [
      "Present home and corporate fiber plans without confusing visitors.",
      "Highlight 99.9% uptime and 24/7 local support clearly.",
      "Make the site load fast on mobile connections.",
    ],
    challenges: [
      "Separating residential packages from enterprise connectivity services cleanly.",
      "Keeping dense technical specs readable on small mobile screens.",
    ],
    solutions: [
      "Built dedicated sections for home and corporate users with direct inquiry paths.",
      "Structured specs into scannable cards with responsive layouts.",
    ],
    outcomes: ["Live production website running at zcomnetworks.com.pk."],
    visualTheme: "saas-platform",
  },
  {
    slug: "earthlink-broadband",
    title: "Earthlink Broadband",
    isDemo: false,
    category: "Websites",
    shortDescription:
      "B2B telecom website for Earthlink Broadband (Pvt.) Ltd. covering Dedicated Internet Access (DIA), dark fiber, MPLS VPNs, and Managed IT.",
    summary:
      "Built the business website for Earthlink Broadband (Pvt.) Ltd. to present carrier-grade optical fiber, symmetrical Dedicated Internet Access (DIA), Point-to-Point links, MPLS VPNs, and Managed IT services for corporate buyers.",
    url: "https://earthlink-psi.vercel.app",
    repoUrl: "https://github.com/zainshabbir04/Earthlink",
    image: "/portfolio/earthlink-broadband.png",
    gallery: [
      {
        src: "/portfolio/earthlink-broadband.png",
        caption: "Homepage — Enterprise Fiber",
      },
      {
        src: "/portfolio/earthlink-broadband/02_about.jpg",
        caption: "Network Overview",
      },
      {
        src: "/portfolio/earthlink-broadband/03_services.jpg",
        caption: "Dedicated Internet Access (DIA)",
      },
      {
        src: "/portfolio/earthlink-broadband/04_cloud.jpg",
        caption: "Cloud & Managed IT",
      },
    ],
    client: "Earthlink Broadband (Pvt.) Ltd.",
    timeline: "Live on Vercel",
    technologies: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    objectives: [
      "Explain technical telecom services clearly for B2B decision-makers.",
      "Cover DIA, Point-to-Point fiber, MPLS VPNs, and Managed IT in one clear site.",
      "Keep navigation fast and predictable on desktop and mobile.",
    ],
    challenges: [
      "Presenting heavy telecom infrastructure details without walls of text.",
      "Maintaining smooth visual performance across devices.",
    ],
    solutions: [
      "Structured each telecom service into its own focused breakdown with direct contact calls to action.",
      "Optimized layout and images for consistent responsiveness.",
    ],
    outcomes: ["Deployed live at earthlink-psi.vercel.app."],
    visualTheme: "b2b-portal",
  },
  {
    slug: "asghar-engineering-works",
    title: "Asghar Engineering Works",
    isDemo: false,
    category: "Websites",
    shortDescription:
      "Industrial website for Asghar Engineering Works showcasing precision machined components, production capabilities, quality inspection, and quote requests.",
    summary:
      "Created a straightforward industrial website for Asghar Engineering Works so B2B buyers can inspect manufacturing capabilities, component categories, quality checks, and request quotations directly.",
    url: "https://asgharengineeringworks.vercel.app",
    repoUrl: "https://github.com/zainshabbir04/asgharengineeringworks",
    image: "/portfolio/asghar-engineering-works.png",
    gallery: [
      {
        src: "/portfolio/asghar-engineering-works.png",
        caption: "Homepage — Industrial Engineering",
      },
      {
        src: "/portfolio/asghar-engineering-works/02_manufacturing.png",
        caption: "Manufacturing Floor",
      },
      {
        src: "/portfolio/asghar-engineering-works/03_products.jpg",
        caption: "Machined Components Catalog",
      },
    ],
    client: "Asghar Engineering Works",
    timeline: "Live on Vercel",
    technologies: ["React", "Vite", "React Router", "Tailwind CSS"],
    objectives: [
      "Give an established manufacturing workshop a credible online presence.",
      "Show product range, machinery, and quality inspection steps clearly.",
      "Make requesting a B2B quote quick from any page.",
    ],
    challenges: [
      "Turning technical workshop capabilities into clear copy for procurement teams.",
      "Keeping quotation paths obvious on mobile screens.",
    ],
    solutions: [
      "Organized capabilities and product photos into clear sections with direct quote links.",
      "Kept the site lightweight so it loads fast on any connection.",
    ],
    outcomes: ["Deployed live at asgharengineeringworks.vercel.app."],
    visualTheme: "editorial-wp",
  },
];

export function getPublishableProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS;
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
