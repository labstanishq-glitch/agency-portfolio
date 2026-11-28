import type { MetadataRoute } from "next";
import { coreServices } from "@/lib/data";

const base = "https://valtrexstudios.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/contact",
    "/faq",
    "/work",
    "/services",
    "/services/app-development",
    ...coreServices.map((service) => `/services/${service.slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, base).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services/") ? 0.6 : 0.8,
  }));
}
