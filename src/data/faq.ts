import type { ServiceFAQ } from "./services";

export const GENERAL_FAQS: ServiceFAQ[] = [
  {
    question: "How long does it take to build a website or online store?",
    answer:
      "A Starter 1–3 page website typically takes 7–10 business days, a Business 5–10 page site takes 2–4 weeks, and a Premium custom Next.js web application or full-stack e-commerce store takes 4–8 weeks depending on integrations and content readiness.",
  },
  {
    question: "How do your payment terms work?",
    answer:
      "For fixed-scope website and store builds, we take 50% advance to start discovery and design, and the remaining 50% upon staging approval right before production launch. Monthly SEO, digital marketing, and maintenance retainers are billed in advance.",
  },
  {
    question: "How many revision rounds are included?",
    answer:
      "Starter websites include 1 structured revision round, Business websites include 2–3 revision rounds, and Premium builds include unlimited design-phase revisions before code freeze so every layout matches your brand.",
  },
  {
    question: "Do your prices include domain name and hosting?",
    answer:
      "No. Domain registration, web hosting, paid ad spend, and paid third-party apps or plugins are billed directly to your accounts so you retain full ownership and direct billing control. We help you choose and configure the best provider (such as Vercel, Cloudflare, Shopify, or managed WordPress hosting) at no extra setup charge.",
  },
  {
    question: "Do you work with international clients outside Pakistan?",
    answer:
      "Yes. While our team operates remotely from Lahore, Pakistan, we work with businesses across the UK, US, UAE, Europe, and Australia. We quote clearly in PKR or USD and schedule calls across convenient overlapping time slots.",
  },
  {
    question: "Will I own 100% of the code, design, and content?",
    answer:
      "Yes. Once final payment is settled, you receive full ownership of the custom codebase, Git repository, design assets, and website content with zero lock-in.",
  },
  {
    question: "What kind of support do you provide after launch?",
    answer:
      "Business packages include 1 month and Premium packages include 3 months of free post-launch bug fixes and guidance. After that, you can either manage the site in-house or opt into our monthly Website Maintenance & Support plan (starting from PKR 5,000 / $18 per month).",
  },
  {
    question: "Can I update text, images, products, or blog posts myself?",
    answer:
      "Yes. For WordPress, Shopify, and CMS-powered Next.js builds, we structure clean admin panels and provide a handover walkthrough so your team can publish pages, update prices, or add products without touching code.",
  },
];

export function buildFaqJsonLd(faqs: ServiceFAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
