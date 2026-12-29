import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  image?: string;
};

export function createPageMetadata({ title, description, path, keywords, image = "/media/hero/italian-coast-blue-hour.webp" }: PageSeo): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const imageUrl = siteConfig.url ? new URL(image, siteConfig.url).toString() : undefined;

  return {
    title,
    description,
    keywords,
    publisher: siteConfig.brandName,
    creator: siteConfig.brandName,
    alternates: siteConfig.url ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: siteConfig.brandName,
      title: `${title} | ${siteConfig.brandName}`,
      description,
      url: siteConfig.url ? new URL(canonical, siteConfig.url).toString() : undefined,
      images: imageUrl ? [{ url: imageUrl, alt: `${siteConfig.brandName} travel planning` }] : undefined,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: `${title} | ${siteConfig.brandName}`,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}
