export interface BlogArticle {
  slug: string;
  title: string;
  category: "Web Engineering" | "E-commerce & Shopify" | "SEO & Growth" | "WordPress" | "Digital Strategy";
  readTime: string;
  publishedAt: string;
  featured?: boolean;
  excerpt: string;
  author: string;
  tags: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_CATEGORIES = [
  "All",
  "Web Engineering",
  "E-commerce & Shopify",
  "SEO & Growth",
  "WordPress",
  "Digital Strategy",
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "architecting-modern-business-websites-for-speed-and-scale",
    title: "Architecting Modern Business Websites for Speed, Clarity, and Long-Term Scale",
    category: "Web Engineering",
    readTime: "6 min read",
    publishedAt: "2026-10-15",
    featured: true,
    excerpt:
      "Why modular component architecture, semantic HTML, and thoughtful motion design separate high-performing digital platforms from fragile templates.",
    author: "Hyvion Engineering Team",
    tags: ["Next.js", "Web Architecture", "Core Web Vitals", "UI/UX"],
    sections: [
      {
        heading: "Why Architecture Matters Before Visual Polish",
        paragraphs: [
          "Many organizations start a website redesign by focusing exclusively on surface aesthetics. While visual craft is essential for brand credibility, lasting digital performance begins with underlying architecture: clean URLs, reusable design tokens, semantic landmarks, and disciplined asset loading.",
          "When your frontend is built on modular components—rather than copy-pasted page blocks—every future landing page, product launch, or brand update becomes faster and more consistent to ship.",
        ],
      },
      {
        heading: "Designing Motion That Enhances, Not Distracts",
        paragraphs: [
          "Subtle scroll choreography, interactive 3D focal points, and tactile hover states can elevate how visitors perceive technical sophistication. However, animation should always serve hierarchy and orientation.",
        ],
        bullets: [
          "Animate transform and opacity properties to keep frame rates smooth across laptops and mobile devices.",
          "Honor the prefers-reduced-motion media query so visitors sensitive to motion experience a calm interface.",
          "Lazy-load heavier 3D canvases and provide crisp static fallbacks so headlines render immediately.",
        ],
      },
      {
        heading: "Building for Maintainability From Day One",
        paragraphs: [
          "A website is a living system, not a one-time brochure. Pairing TypeScript safety, structured content modules, and clear SEO metadata ensures your engineering and marketing teams can iterate with confidence long after launch.",
        ],
      },
    ],
  },
  {
    slug: "shopify-online-store-2-custom-themes-vs-app-bloat",
    title: "Shopify Online Store 2.0: Choosing Custom Sections Over Third-Party App Bloat",
    category: "E-commerce & Shopify",
    readTime: "5 min read",
    publishedAt: "2026-10-02",
    excerpt:
      "How native Liquid sections and structured metafields keep Shopify storefronts fast, brand-consistent, and easier for commerce teams to manage.",
    author: "Hyvion Commerce Team",
    tags: ["Shopify", "E-commerce", "Performance", "Liquid"],
    sections: [
      {
        heading: "The Hidden Cost of Stacking Storefront Apps",
        paragraphs: [
          "It is tempting to solve every merchandising request by installing another Shopify app. Over time, however, overlapping third-party scripts increase page weight, introduce layout shifts, and create visual inconsistencies across your storefront.",
        ],
      },
      {
        heading: "Where Native Shopify 2.0 Shines",
        paragraphs: [
          "Modern Shopify themes support JSON templates, flexible section schemas, and native metafields. Features like product specification accordions, custom announcement bars, lookbook grids, and slide-out cart upsells can often be engineered cleanly inside your theme.",
        ],
        bullets: [
          "Faster mobile product page loads with fewer external network requests.",
          "Complete visual alignment with your brand typography and color system.",
          "Lower recurring monthly app overhead as your catalog expands.",
        ],
      },
      {
        heading: "When Apps Still Make Sense",
        paragraphs: [
          "Specialized backend capabilities—such as ERP synchronization, complex subscription billing, or advanced email automation—are great candidates for vetted Shopify apps. The key is keeping your storefront presentation layer lean.",
        ],
      },
    ],
  },
  {
    slug: "technical-seo-checklist-before-launching-a-new-website",
    title: "A Practical Technical SEO Checklist Before Launching Your New Website",
    category: "SEO & Growth",
    readTime: "7 min read",
    publishedAt: "2026-09-18",
    excerpt:
      "Protect existing search equity and establish clean crawlability on day one with this structured pre-launch technical SEO guide.",
    author: "Hyvion Growth & SEO Team",
    tags: ["Technical SEO", "Sitemap", "Structured Data", "Website Launch"],
    sections: [
      {
        heading: "Crawlability and Indexation Essentials",
        paragraphs: [
          "Even the best-designed website struggles to grow organically if search engines cannot reliably crawl and categorize its pages. Before pushing to production, verify that robots.txt allows public routes, canonical URLs are self-consistent, and an up-to-date XML sitemap is generated automatically.",
        ],
      },
      {
        heading: "Core Technical Checks Every Team Should Run",
        paragraphs: [
          "Treat technical SEO as part of launch QA alongside responsive testing and form validation:",
        ],
        bullets: [
          "Unique, intent-aligned title tags and meta descriptions on every indexable page.",
          "Logical single-H1 heading hierarchy without skipping semantic structure.",
          "301 redirect mapping for any legacy URLs that changed during a redesign.",
          "Valid JSON-LD structured data for Organization, Service, and Article entities.",
          "Optimized image dimensions, descriptive alt text, and clean Core Web Vitals.",
        ],
      },
      {
        heading: "Post-Launch Verification",
        paragraphs: [
          "Immediately after deployment, submit the XML sitemap in Google Search Console, inspect key landing pages for rendering parity, and monitor server logs or crawl reports for unexpected 404 responses.",
        ],
      },
    ],
  },
  {
    slug: "keeping-wordpress-and-elementor-websites-fast-and-secure",
    title: "Keeping WordPress & Elementor Websites Fast, Clean, and Maintainable",
    category: "WordPress",
    readTime: "5 min read",
    publishedAt: "2026-09-04",
    excerpt:
      "Practical engineering habits that turn WordPress and Elementor into a disciplined, high-performing publishing platform.",
    author: "Hyvion CMS Practice",
    tags: ["WordPress", "Elementor", "Maintenance", "Security"],
    sections: [
      {
        heading: "Design Systems Inside Elementor",
        paragraphs: [
          "Most messy WordPress builds suffer from one-off inline styling applied page by page. Defining global typography, spacing, and brand color tokens before building templates keeps every future page cohesive and significantly reduces CSS bloat.",
        ],
      },
      {
        heading: "Maintenance as a Competitive Advantage",
        paragraphs: [
          "A reliable WordPress site requires consistent care—not emergency fixes after something breaks.",
        ],
        bullets: [
          "Audit and remove unused plugins and inactive themes regularly.",
          "Test major WordPress and Elementor updates on a staging copy before production.",
          "Automate off-site backups and verify restoration procedures periodically.",
          "Pair page caching with modern image formats for crisp mobile performance.",
        ],
      },
    ],
  },
  {
    slug: "aligning-paid-campaigns-with-conversion-focused-landing-pages",
    title: "Aligning Digital Marketing Campaigns With Conversion-Focused Landing Pages",
    category: "Digital Strategy",
    readTime: "5 min read",
    publishedAt: "2026-08-21",
    excerpt:
      "Why connecting ad messaging, landing page clarity, and clean analytics tracking unlocks stronger returns from every digital marketing channel.",
    author: "Hyvion Digital Strategy Team",
    tags: ["Digital Marketing", "Conversion UX", "Landing Pages", "Analytics"],
    sections: [
      {
        heading: "Message Match Reduces Friction Immediately",
        paragraphs: [
          "When a visitor clicks a search or social campaign promising a specific solution, landing on a generic homepage forces them to hunt for relevance. Dedicated, message-matched landing pages mirror the visitor's intent in the headline, supporting visual, and primary call-to-action.",
        ],
      },
      {
        heading: "Closing the Loop Between Web Engineering and Marketing",
        paragraphs: [
          "Because Hyvion Technologies operates across both software engineering and digital marketing, we structure landing pages with clean event tracking, fast mobile load times, and clear inquiry forms—so campaign optimization is guided by reliable data.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
