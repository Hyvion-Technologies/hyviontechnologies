import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const DEFAULT_OG_IMAGE = "/og-image.png";

export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_CONFIG.name}`;
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = canonicalPath === "/" ? SITE_URL : `${SITE_URL}${canonicalPath}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      url: fullUrl,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
