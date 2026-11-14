import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";
import type { Attraction } from "@/types";

/**
 * Per-destination metadata, kept in one place so every route stays consistent.
 */
export function attractionMetadata(attraction: Attraction): Metadata {
  return {
    title: attraction.seo.title,
    description: attraction.seo.description,
    alternates: {
      canonical: `/attractions/${attraction.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${attraction.seo.title} | ${siteConfig.name}`,
      description: attraction.seo.description,
      locale: siteConfig.locale,
    },
  };
}
