import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { destinations } from "@/features/destinations/destination-data";
import { countryTravelServices } from "@/features/visa/country-service-data";
import { editorialPages } from "@/features/editorial/page-content";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/hajj-umrah", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/destinations", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/our-story", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/booking", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" as const },
];

function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url!).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.url) return [];
  return [
    ...staticRoutes.map(({ path, priority, changeFrequency }) => ({
      url: absoluteUrl(path),
      changeFrequency,
      priority,
    })),
    ...Object.keys(editorialPages).map((slug) => ({
      url: absoluteUrl(`/${slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...destinations.map((destination) => ({
      url: absoluteUrl(`/destinations/${destination.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...countryTravelServices.map((country) => ({
      url: absoluteUrl(`/country-services/${country.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}
