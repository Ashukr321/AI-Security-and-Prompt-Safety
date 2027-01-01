import type { MetadataRoute } from "next";
import { getDocsData } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const { docs } = getDocsData();
  const baseUrl = siteConfig.url.replace(/\/+$/, "");

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...docs.map((doc) => ({
      url: `${baseUrl}${doc.url}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
