import type { Metadata, Viewport } from "next";
import { DM_Sans, Sora, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AnalyticsWithConsent } from "@/components/AnalyticsWithConsent";
import { SITE_CONFIG } from "@/data/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06162D",
  width: "device-width",
  initialScale: 1,
};

const DEFAULT_OG_TITLE = `${SITE_CONFIG.name} | Custom Websites, Shopify & SEO Agency`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: "./",
  },
  title: {
    default: DEFAULT_OG_TITLE,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "64x64" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  description: SITE_CONFIG.description,
  keywords: [
    "Hyvion Technologies",
    "Web Development Agency Pakistan",
    "Custom Website Development",
    "Next.js Development Agency",
    "E-commerce Development",
    "Shopify Development",
    "WordPress Development",
    "Search Engine Optimization",
    "Digital Marketing Agency Lahore",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: DEFAULT_OG_TITLE,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Custom Websites, E-commerce, Shopify & SEO`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_OG_TITLE,
    description: SITE_CONFIG.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/brand/hyvion-logo.png`,
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.phone,
    description: SITE_CONFIG.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.contact.city,
      addressCountry: "PK",
    },
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
      jobTitle: SITE_CONFIG.founder.role,
    },
    sameAs: SITE_CONFIG.social.map((s) => s.href),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
  };

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${sora.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#06162D] selection:bg-[#00D9FF]/30 selection:text-[#06162D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#00D9FF] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#06162D] focus:shadow-lg"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <ScrollProgressBar />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <AnalyticsWithConsent />
      </body>
    </html>
  );
}
