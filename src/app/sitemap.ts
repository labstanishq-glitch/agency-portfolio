import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { coreServices, getCaseStudyPath, projects } from "@/lib/data";
import { absoluteUrl } from "@/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/blog",
    "/contact",
    "/faq",
    "/privacy",
    "/work",
    "/services",
    "/services/app-development",
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...projects
      .filter((project) => project.caseStudy)
      .map((project) => getCaseStudyPath(project.slug)),
    ...coreServices.map((service) => `/services/${service.slug}`),
  ];
  const uniquePaths = [...new Set(paths)];
  const lastModified = new Date();

  return uniquePaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services/") ? 0.6 : 0.8,
  }));
}
