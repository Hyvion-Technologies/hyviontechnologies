export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  shortDescription: string;
  heroDescription: string;
  introduction: string;
  highlights: string[];
  features: {
    title: string;
    description: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
  process: ServiceProcessStep[];
  technologies: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
  visualVariant:
    | "code"
    | "commerce"
    | "shopify"
    | "wordpress"
    | "seo"
    | "marketing";
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "custom-website-development",
    title: "Custom Website Development",
    shortTitle: "Custom Websites",
    category: "Web Development",
    tagline: "Fast business websites and web apps built in Next.js and React.",
    shortDescription:
      "Company websites, landing pages, and custom web apps coded from scratch for speed and easy maintenance.",
    heroDescription:
      "We design and build custom websites and web applications using Next.js, React, and TypeScript so your site loads fast and fits your exact business needs.",
    introduction:
      "Ready-made templates often come loaded with unused scripts and rigid layouts that look like everyone else. We build clean, responsive websites from the ground up with fast load times, clear navigation, and solid technical SEO.",
    highlights: [
      "Business and company websites",
      "Landing pages built for leads",
      "Custom dashboards and web apps",
      "Mobile-first responsive layouts",
    ],
    features: [
      {
        title: "Company & Service Websites",
        description:
          "Clear page structure, sharp typography, and fast-loading pages designed around how your customers evaluate your business.",
      },
      {
        title: "Custom Web Apps & Portals",
        description:
          "Client portals, admin panels, booking forms, and API-connected tools built with TypeScript, React, and Next.js.",
      },
      {
        title: "Responsive Across Every Device",
        description:
          "Layouts tested across phones, tablets, and wide monitors so menus, tables, and forms always work comfortably.",
      },
      {
        title: "Speed & Technical SEO Built In",
        description:
          "Clean HTML headings, optimized images, XML sitemaps, canonical URLs, and fast Core Web Vitals included from day one.",
      },
    ],
    benefits: [
      {
        title: "Stands Out From Templates",
        description:
          "Your site matches your own brand and content instead of looking like a generic theme used by ten competitors.",
      },
      {
        title: "Easy to Extend Later",
        description:
          "Clean component code makes it straightforward to add new pages, calculators, or integrations without rebuilding.",
      },
      {
        title: "Built to Convert Visitors",
        description:
          "Fast load speeds, clear pricing or service pages, and obvious contact/WhatsApp paths turn visitors into real inquiries.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Sitemap & Scope",
        detail: "List every page, form, and integration needed before starting design.",
      },
      {
        step: "02",
        title: "UI Design",
        detail: "Create desktop and mobile layouts aligned with your brand and real copy.",
      },
      {
        step: "03",
        title: "Development",
        detail: "Build the frontend, backend routes, and CMS or API connections with weekly staging links.",
      },
      {
        step: "04",
        title: "Testing & Launch",
        detail: "Verify forms, mobile responsiveness, SEO tags, and deploy to your live domain.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "REST APIs",
    ],
    faqs: [
      {
        question: "How is a custom website different from a pre-built template?",
        answer:
          "A custom site is built specifically around your pages, services, and speed requirements. You avoid heavy unused template scripts and can add custom features whenever your business grows.",
      },
      {
        question: "Will our team be able to edit text and blog posts easily?",
        answer:
          "Yes. We can connect a headless CMS or simple admin setup so your team can update copy, case studies, and blog posts without editing code.",
      },
      {
        question: "Do you handle mobile responsiveness and accessibility?",
        answer:
          "Yes. Every page is tested at mobile, tablet, and desktop widths with proper contrast, keyboard navigation, and alt text.",
      },
    ],
    relatedSlugs: ["ecommerce-development", "wordpress-development", "seo"],
    visualVariant: "code",
  },
  {
    slug: "ecommerce-development",
    title: "Custom E-commerce Development",
    shortTitle: "Custom E-commerce",
    category: "Online Stores",
    tagline: "Custom-coded online stores with full control over checkout and inventory.",
    shortDescription:
      "Full-stack custom online stores or WooCommerce builds with custom product catalogs, inventory controls, and local/international payment gateways.",
    heroDescription:
      "When standard store builders restrict your checkout flow, stock rules, or monthly budget, we build custom online stores with complete control over design, inventory, and orders.",
    introduction:
      "Whether you sell clothing with per-size stock limits, wholesale B2B orders, or local COD and card payments, a custom store gives you exact workflows without stacking expensive monthly plugins.",
    highlights: [
      "Custom-coded storefronts & admin panels",
      "COD, JazzCash, Easypaisa & Stripe checkout",
      "Per-variant inventory & order management",
      "WhatsApp order confirmation & ad pixels",
    ],
    features: [
      {
        title: "Custom Storefront & Filtering",
        description:
          "Fast category pages, size/color filters, slide-out carts, and product pages built for phone shoppers.",
      },
      {
        title: "Inventory & Order Admin",
        description:
          "Manage products, per-size stock counts, order statuses, and sales summaries from one clean admin dashboard.",
      },
      {
        title: "Local & Global Checkout",
        description:
          "Support Cash on Delivery (COD), bank transfers, JazzCash, Easypaisa, PayFast, or Stripe with clear shipping rules.",
      },
      {
        title: "Tracking & Analytics Ready",
        description:
          "Clean setup for GA4, Meta Pixel, server-side Conversions API, and TikTok Pixel so ad reporting stays accurate.",
      },
    ],
    benefits: [
      {
        title: "Faster Mobile Shopping",
        description:
          "Uncluttered product pages and quick checkout steps reduce cart abandonment on mobile data.",
      },
      {
        title: "Lower Monthly Overhead",
        description:
          "Build key features directly into your store instead of paying recurring monthly fees for five different plugins.",
      },
      {
        title: "Fits How You Fulfill Orders",
        description:
          "From WhatsApp order confirmation to stock restoration on cancelled orders, the store matches your actual workflow.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Catalog & Workflow Plan",
        detail: "Map product variants, stock rules, shipping zones, COD/payment options, and order steps.",
      },
      {
        step: "02",
        title: "Storefront Design",
        detail: "Design homepage, shop filters, product pages, cart drawer, and checkout for mobile first.",
      },
      {
        step: "03",
        title: "Store & Admin Build",
        detail: "Code storefront, database, admin dashboard, payment gateways, and tracking pixels.",
      },
      {
        step: "04",
        title: "Order Testing & Launch",
        detail: "Run test orders end to end, verify stock updates and emails, then launch live.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "SQLite / PostgreSQL",
      "Stripe / JazzCash / Easypaisa",
    ],
    faqs: [
      {
        question: "Do you build custom stores without Shopify or WordPress?",
        answer:
          "Yes. Alongside Shopify and WooCommerce, we build 100% custom stores with Next.js/React, a database, an admin panel, and direct payment gateway APIs (like our Rang e Rosh build).",
      },
      {
        question: "Can you integrate Pakistani payment gateways and COD?",
        answer:
          "Yes. We support Cash on Delivery, bank transfer proofs, WhatsApp order confirmations, JazzCash, Easypaisa, PayFast, and Stripe for international buyers.",
      },
      {
        question: "Will I be able to add new products and track stock myself?",
        answer:
          "Yes. Every custom store includes an easy admin panel for adding products, updating prices, managing stock per size/variant, and updating order status.",
      },
    ],
    relatedSlugs: ["shopify-development", "custom-website-development", "digital-marketing"],
    visualVariant: "commerce",
  },
  {
    slug: "shopify-development",
    title: "Shopify Development",
    shortTitle: "Shopify",
    category: "Shopify Stores",
    tagline: "Clean Shopify Online Store 2.0 setups, custom themes, and speed fixes.",
    shortDescription:
      "Full Shopify store setup, custom Liquid sections, theme customization, and removing slow app bloat.",
    heroDescription:
      "We set up and customize Shopify stores with clean Online Store 2.0 sections so your brand looks distinct and your store stays fast on mobile.",
    introduction:
      "Shopify is a dependable platform for retail brands, but default themes look generic and stacked apps quickly slow down product pages. We build clean Liquid sections and configure your store properly so your team can edit banners and launch drops easily.",
    highlights: [
      "Complete Shopify store setup",
      "Custom Online Store 2.0 sections",
      "Theme customization in Liquid",
      "Speed cleanup & app reduction",
    ],
    features: [
      {
        title: "Full Store Setup & Configuration",
        description:
          "Collections, navigation menus, shipping rates, COD/payment setup, policies, and domain connection handled cleanly.",
      },
      {
        title: "Custom Liquid Sections",
        description:
          "Editable Shopify 2.0 sections, metafield tabs, size guides, and announcement bars built directly into your theme.",
      },
      {
        title: "Cart & Merchandising Tweaks",
        description:
          "Slide-out carts, product bundles, cross-sells, and WhatsApp support buttons without heavy third-party widgets.",
      },
      {
        title: "Speed & Mobile Optimization",
        description:
          "Audit installed apps, remove leftover scripts, optimize product images, and speed up mobile page loads.",
      },
    ],
    benefits: [
      {
        title: "Easy Day-to-Day Editing",
        description:
          "Your team can swap banners, add products, and launch sales right from the Shopify theme editor.",
      },
      {
        title: "Fewer Monthly App Bills",
        description:
          "Building simple features in native Liquid avoids paying monthly fees for heavy storefront apps.",
      },
      {
        title: "Consistent Brand Look",
        description:
          "Homepage, collections, product pages, and cart drawer share the same fonts, colors, and clean spacing.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Store & Catalog Plan",
        detail: "Map collections, product attributes, required apps, and shipping/payment settings.",
      },
      {
        step: "02",
        title: "Theme Layout Design",
        detail: "Design homepage, collection grid, product page, and mobile cart flow.",
      },
      {
        step: "03",
        title: "Liquid Implementation",
        detail: "Build custom sections, metafields, and responsive styling using Shopify CLI.",
      },
      {
        step: "04",
        title: "Checkout QA & Handover",
        detail: "Test orders, check mobile speed, verify SEO tags, and walk your team through editing.",
      },
    ],
    technologies: [
      "Shopify OS 2.0",
      "Liquid",
      "Shopify CLI",
      "Metafields",
      "Tailwind CSS",
    ],
    faqs: [
      {
        question: "Should I customize a Shopify theme or build from scratch?",
        answer:
          "For most brands, starting from Shopify's clean Dawn foundation and building custom Liquid sections gives the best mix of speed, budget, and unique look.",
      },
      {
        question: "Can you move our existing products to Shopify?",
        answer:
          "Yes. We migrate products, collections, images, and 301 URL redirects so you don't lose existing search traffic.",
      },
      {
        question: "How do you speed up an existing slow Shopify store?",
        answer:
          "We remove unused apps and orphaned script tags, compress oversized images, lazy-load below-the-fold media, and clean up heavy theme code.",
      },
    ],
    relatedSlugs: ["ecommerce-development", "seo", "digital-marketing"],
    visualVariant: "shopify",
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    shortTitle: "WordPress",
    category: "CMS & Publishing",
    tagline: "Fast, secure WordPress and Elementor websites that are easy to edit.",
    shortDescription:
      "Custom WordPress sites, clean Elementor builds, WooCommerce setup, and ongoing updates and backups.",
    heroDescription:
      "We build clean WordPress and Elementor websites with minimal plugins, proper caching, and locked design styles so your team can publish freely without slowing down the site.",
    introduction:
      "WordPress is great when your team needs to publish pages and blog posts regularly, but messy page-builder setups quickly get slow and insecure. We keep the plugin stack lean, set up global typography and colors, and configure proper backups and caching.",
    highlights: [
      "Custom WordPress business sites",
      "Clean Elementor & ACF builds",
      "WooCommerce store setup",
      "Updates, backups & maintenance",
    ],
    features: [
      {
        title: "Custom Templates & ACF Fields",
        description:
          "Structured post types and clean editing fields for services, portfolios, and blog articles.",
      },
      {
        title: "Lightweight Elementor Builds",
        description:
          "Global color and font styles with reusable headers, footers, and sections so pages stay consistent.",
      },
      {
        title: "Forms, CRM & WooCommerce",
        description:
          "Contact forms with spam protection, WhatsApp links, newsletter signups, and WooCommerce store integration.",
      },
      {
        title: "Security & Monthly Maintenance",
        description:
          "Core and plugin updates, automated off-site backups, caching, and security hardening.",
      },
    ],
    benefits: [
      {
        title: "Edit Content Anytime",
        description:
          "Update copy, swap photos, or publish new articles in minutes without waiting on a developer.",
      },
      {
        title: "Stable & Secure",
        description:
          "Only vetted plugins are installed, reducing conflicts and common WordPress security headaches.",
      },
      {
        title: "Built to Load Fast",
        description:
          "Proper image compression, caching, and clean templates keep your WordPress site responsive on mobile.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Content & Plugin Plan",
        detail: "Define page types, editing needs, and a lean list of required plugins.",
      },
      {
        step: "02",
        title: "Global Styles & Templates",
        detail: "Set up typography, brand colors, header/footer, and key page templates.",
      },
      {
        step: "03",
        title: "Build & Integrations",
        detail: "Build responsive pages, wire forms and analytics, and optimize images.",
      },
      {
        step: "04",
        title: "Security, Caching & Launch",
        detail: "Set up backups, SSL, caching, and walk your team through managing the admin.",
      },
    ],
    technologies: [
      "WordPress",
      "Elementor Pro",
      "ACF",
      "PHP",
      "WooCommerce",
      "Caching & Security",
    ],
    faqs: [
      {
        question: "Do you build with Elementor or custom WordPress themes?",
        answer:
          "Both. Elementor works well when your team wants drag-and-drop page editing; custom block/PHP themes work best when you want minimal code and strict layout control.",
      },
      {
        question: "Can you speed up or clean up an existing WordPress site?",
        answer:
          "Yes. We audit slow plugins, oversized images, and broken layouts to get existing WordPress websites fast and reliable again.",
      },
      {
        question: "What does monthly WordPress maintenance cover?",
        answer:
          "Routine core/theme/plugin updates, automated backups, uptime checks, basic security monitoring, and small text or layout edits.",
      },
    ],
    relatedSlugs: ["custom-website-development", "seo", "ecommerce-development"],
    visualVariant: "wordpress",
  },
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    category: "Search & Organic",
    tagline: "Technical fixes, clean on-page structure, and honest monthly SEO.",
    shortDescription:
      "Technical SEO audits, keyword research, on-page improvements, and monthly Search Console tracking.",
    heroDescription:
      "We fix the technical issues holding your website back, structure your service and product pages around real customer searches, and report clearly on Search Console progress.",
    introduction:
      "Good SEO isn't magic tricks or spammy backlinks. It comes down to making sure Google can crawl and understand your pages cleanly, targeting the terms your customers actually search, and improving content steadily over time.",
    highlights: [
      "Technical SEO audits & fixes",
      "Keyword research by buyer intent",
      "On-page titles, headings & internal links",
      "Monthly Search Console reporting",
    ],
    features: [
      {
        title: "Technical SEO Cleanup",
        description:
          "Fix broken links, duplicate pages, missing canonicals, sitemap errors, slow mobile speed, and JSON-LD schema.",
      },
      {
        title: "Practical Keyword Research",
        description:
          "Identify what local and international buyers actually search for your services or products.",
      },
      {
        title: "On-Page Optimization",
        description:
          "Write clear title tags, meta descriptions, single-H1 heading structures, and helpful internal links.",
      },
      {
        title: "Local & Off-Page Signals",
        description:
          "Google Business Profile optimization, consistent business citations, and link-worthy content guidance.",
      },
    ],
    benefits: [
      {
        title: "Steady Organic Leads",
        description:
          "Unlike ads that stop the day you pause spend, well-ranked service and product pages keep bringing visitors.",
      },
      {
        title: "Better Site Usability",
        description:
          "Faster loads, clearer headings, and fixed broken links make your site easier for real visitors too.",
      },
      {
        title: "Plain-English Reports",
        description:
          "Monthly updates showing real clicks, impressions, indexed pages, and next month's action items.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Technical & Site Audit",
        detail: "Check crawl errors, Search Console issues, mobile speed, and metadata gaps.",
      },
      {
        step: "02",
        title: "Keyword Mapping",
        detail: "Assign clear search topics to existing pages and spot missing high-intent pages.",
      },
      {
        step: "03",
        title: "On-Page & Schema Fixes",
        detail: "Update metadata, headings, schema markup, internal links, and page copy.",
      },
      {
        step: "04",
        title: "Monthly Tracking",
        detail: "Review Search Console & GA4 numbers each month and keep improving top pages.",
      },
    ],
    technologies: [
      "Google Search Console",
      "GA4",
      "JSON-LD Schema",
      "Core Web Vitals",
      "Technical Audits",
    ],
    faqs: [
      {
        question: "Do you guarantee #1 rankings on Google?",
        answer:
          "No honest agency can guarantee a specific Google rank. We commit to clean technical fixes, well-structured pages, and transparent monthly reporting that steadily builds organic traffic.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "Technical fixes and indexing improvements show up within weeks. Competitive keyword rankings typically build over 3 to 6 months of consistent work.",
      },
      {
        question: "Can you include SEO while building our new website?",
        answer:
          "Yes, and that is the best time to do it. Setting up clean URLs, redirects, speed, and schema during the build saves rework later.",
      },
    ],
    relatedSlugs: ["digital-marketing", "custom-website-development", "wordpress-development"],
    visualVariant: "seo",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "Paid & Social",
    tagline: "Focused social media management, paid ads, and landing pages that convert.",
    shortDescription:
      "Social media management, Meta and Google Ads setup, conversion tracking, and dedicated campaign landing pages.",
    heroDescription:
      "We manage social channels, run targeted Meta and Google ad campaigns, and set up accurate conversion tracking so you know what your ad budget is producing.",
    introduction:
      "Even a fast website needs steady traffic to grow. Because we build websites and run campaigns under the same roof, your ads, landing pages, WhatsApp links, and conversion pixels actually line up properly.",
    highlights: [
      "Social media management",
      "Meta (Facebook/Instagram) & Google Ads",
      "Pixel & conversion tracking setup",
      "Campaign landing page alignment",
    ],
    features: [
      {
        title: "Campaign Planning & Setup",
        description:
          "Clear audience targeting, offer angles, and monthly campaign plans built around your actual budget.",
      },
      {
        title: "Social Media Management",
        description:
          "Consistent posting calendars, branded post designs, and clear messaging across Instagram, Facebook, and LinkedIn.",
      },
      {
        title: "Paid Advertising",
        description:
          "Search and social ad campaigns structured for leads or online sales, with regular creative testing and budget checks.",
      },
      {
        title: "Tracking & Clear Reporting",
        description:
          "Set up Meta Pixel, Conversions API, and GA4 events so you see cost per lead or order, not just vanity likes.",
      },
    ],
    benefits: [
      {
        title: "Ads & Website Work Together",
        description:
          "We fix landing page friction and tracking directly instead of blaming the web developer.",
      },
      {
        title: "Disciplined Ad Spend",
        description:
          "Pause what isn't converting and put budget toward audiences and creatives bringing real inquiries.",
      },
      {
        title: "Consistent Brand Presence",
        description:
          "Your social profiles, ads, and website look and sound like the same reliable company.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Offer & Audience Review",
        detail: "Clarify your target buyers, budget, and which channels make the most sense.",
      },
      {
        step: "02",
        title: "Tracking & Creative Prep",
        detail: "Verify pixels/analytics, prepare ad creatives, and check landing page speed.",
      },
      {
        step: "03",
        title: "Campaign Launch",
        detail: "Launch initial test sets with controlled daily budgets and clear conversion goals.",
      },
      {
        step: "04",
        title: "Weekly Tuning & Reports",
        detail: "Review lead/order costs, adjust targeting and creatives, and share plain reports.",
      },
    ],
    technologies: [
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "GA4 & Tag Manager",
      "Meta Conversions API",
    ],
    faqs: [
      {
        question: "Does your monthly fee include ad spend?",
        answer:
          "No. You pay Meta or Google directly from your own ad account so ad spend stays 100% transparent, while our monthly retainer covers strategy, creatives, management, and reporting.",
      },
      {
        question: "How do you measure whether campaigns are working?",
        answer:
          "We track real actions like form inquiries, WhatsApp clicks, and completed store orders rather than vanity reach alone.",
      },
      {
        question: "Can you build dedicated landing pages for our ads?",
        answer:
          "Yes. Sending ad clicks to a fast, focused landing page tailored to that offer almost always converts better than sending traffic to a generic homepage.",
      },
    ],
    relatedSlugs: ["seo", "ecommerce-development", "custom-website-development"],
    visualVariant: "marketing",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
