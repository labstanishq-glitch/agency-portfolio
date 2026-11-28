import type { MetadataRoute } from "next";
import {
  disallowedPaths,
  ragCrawlerUserAgents,
  trainingCrawlerUserAgents,
} from "@/lib/aiCrawlers";
import { absoluteUrl } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  const rules: MetadataRoute.Robots["rules"] = [
    ...trainingCrawlerUserAgents.map((userAgent) => ({
      userAgent,
      disallow: ["/"],
    })),
    ...ragCrawlerUserAgents.map((userAgent) => ({
      userAgent,
      allow: ["/"],
      disallow: [...disallowedPaths],
    })),
    {
      userAgent: "*",
      allow: ["/"],
      disallow: [...disallowedPaths],
    },
  ];

  return {
    rules,
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}