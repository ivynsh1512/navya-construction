import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath =
    path === "/" ? "/" : path.endsWith("/") ? path : `${path.startsWith("/") ? path : `/${path}`}/`;
  const canonicalUrl = `${BUSINESS.siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const imageUrl = image.startsWith("http") ? image : `${BUSINESS.siteUrl}${image}`;

  return {
    title,
    description,
    keywords: [
      "Navya Construction",
      "Construction Company in Haridwar",
      "Construction Company in Rishikesh",
      "Construction Company in Dehradun",
      "Resort Construction Uttarakhand",
      "Hotel Construction Contractor",
      "Residential Construction Uttarakhand",
      "Civil Contractor Haridwar Rishikesh Dehradun",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BUSINESS.name,
      locale: "en_IN",
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
