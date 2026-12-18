export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | "Web Development"
    | "E-commerce & Shopify"
    | "SEO"
    | "WordPress";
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
  "Web Development",
  "E-commerce & Shopify",
  "SEO",
  "WordPress",
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "why-most-business-websites-feel-slow",
    title: "Why Most Business Websites Feel Slow (And How We Fix Them)",
    category: "Web Development",
    readTime: "4 min read",
    publishedAt: "2026-10-15",
    featured: true,
    excerpt:
      "Heavy images, unused theme scripts, and unoptimized fonts slow down mobile visitors. Here is what actually makes a site load fast.",
    author: "Muhammad Zain Shabbir",
    tags: ["Next.js", "Performance", "Core Web Vitals"],
    sections: [
      {
        heading: "Start With Images and Fonts",
        paragraphs: [
          "Nine times out of ten, a slow website isn't caused by the server. It's a 4 MB uncompressed hero banner, six Google Font weights loading at once, or a page builder shipping megabytes of CSS for elements that aren't even on the page.",
          "Before tweaking advanced caching, fix the basics: resize images to the dimensions they actually render at, serve WebP/AVIF formats, and load only the font weights you use.",
        ],
      },
      {
        heading: "Keep Client-Side JavaScript Lean",
        paragraphs: [
          "On mid-range Android phones, heavy client-side scripts delay tapping buttons and scrolling. With Next.js App Router, keep most sections as Server Components and lazy-load interactive widgets only where needed.",
        ],
        bullets: [
          "Only mark priority loading on the main above-the-fold hero image.",
          "Defer heavy third-party widgets (chat popups, sliders, 3D canvases) until after initial paint.",
          "Test your site on a real 375px phone screen over throttled 4G before calling it done.",
        ],
      },
    ],
  },
  {
    slug: "shopify-themes-vs-too-many-apps",
    title: "Shopify Themes vs. Too Many Apps: What Slows Down a Store",
    category: "E-commerce & Shopify",
    readTime: "4 min read",
    publishedAt: "2026-10-02",
    excerpt:
      "Installing a new Shopify app for every small storefront tweak adds script bloat and monthly bills. Here is what belongs in your theme instead.",
    author: "Hyvion Team",
    tags: ["Shopify", "Liquid", "Store Speed"],
    sections: [
      {
        heading: "Why Stacked Apps Hurt Mobile Sales",
        paragraphs: [
          "It's easy to install an app for an announcement bar, another for a size chart, another for sticky add-to-cart, and another for product tabs. Each one injects its own CSS and JavaScript on every page load, pushing mobile checkout speed down.",
        ],
      },
      {
        heading: "Build Simple UI Features Directly in Liquid",
        paragraphs: [
          "Shopify Online Store 2.0 supports custom Liquid sections and native metafields. Moving simple storefront UI into your theme removes recurring fees and makes the store look cleaner.",
        ],
        bullets: [
          "Size guides, fabric care tabs, and FAQs work cleanly with Shopify metafields.",
          "Announcement bars, WhatsApp buttons, and custom collection banners need zero paid apps.",
          "Save paid apps for backend jobs like courier integration, accounting sync, or email automation.",
        ],
      },
    ],
  },
  {
    slug: "pre-launch-seo-checklist",
    title: "Pre-Launch SEO Checklist: 7 Things to Check Before Going Live",
    category: "SEO",
    readTime: "5 min read",
    publishedAt: "2026-09-18",
    excerpt:
      "Simple technical checks to run before connecting your domain so Google indexes every important page cleanly on day one.",
    author: "Hyvion Team",
    tags: ["Technical SEO", "Sitemap", "Search Console"],
    sections: [
      {
        heading: "What to Verify Before Launch",
        paragraphs: [
          "Most SEO problems happen right at launch: a staging noindex tag gets left on, old URLs 404 without redirects, or every page shares the same generic title.",
        ],
        bullets: [
          "Unique title tag and meta description on every public page.",
          "Exactly one H1 heading per page, followed by logical H2 and H3 subheadings.",
          "Working /robots.txt and /sitemap.xml pointing to your real production domain.",
          "301 redirects for any old page URLs that changed during a redesign.",
          "Clean Organization, Service, and FAQ JSON-LD structured data.",
          "Descriptive alt text on every meaningful image.",
          "Submit your sitemap in Google Search Console immediately after going live.",
        ],
      },
    ],
  },
  {
    slug: "keeping-wordpress-and-elementor-fast",
    title: "How to Keep a WordPress & Elementor Site Fast Without Breaking It",
    category: "WordPress",
    readTime: "4 min read",
    publishedAt: "2026-09-04",
    excerpt:
      "Practical habits for keeping WordPress sites clean, backed up, and quick to load without fighting plugin conflicts.",
    author: "Hyvion Team",
    tags: ["WordPress", "Elementor", "Maintenance"],
    sections: [
      {
        heading: "Set Global Styles First",
        paragraphs: [
          "Most bloated Elementor sites happen when fonts, paddings, and colors are styled manually on every individual widget. Define your global colors and heading sizes once in Site Settings so every new page stays light and consistent.",
        ],
      },
      {
        heading: "Monthly Maintenance Basics",
        paragraphs: [
          "A ten-minute monthly routine prevents almost all WordPress emergencies:",
        ],
        bullets: [
          "Delete unused plugins and inactive themes rather than leaving them disabled.",
          "Run automated off-site backups before updating WordPress core or WooCommerce.",
          "Compress uploaded photos before adding them to the media library.",
          "Keep page caching and SSL headers enabled.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
