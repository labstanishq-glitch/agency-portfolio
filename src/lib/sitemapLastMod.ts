import { blogPosts } from "@/lib/blog";
import { coreServices, getCaseStudyPath, projects } from "@/lib/data";

/** Last meaningful content update for mostly static marketing pages. */
export const STATIC_CONTENT_UPDATED = new Date("2026-11-28");

const staticPageDates: Record<string, Date> = {
  "/": STATIC_CONTENT_UPDATED,
  "/about": new Date("2026-10-01"),
  "/blog": STATIC_CONTENT_UPDATED,
  "/contact": new Date("2026-09-01"),
  "/faq": new Date("2026-10-15"),
  "/privacy": new Date("2026-08-01"),
  "/work": STATIC_CONTENT_UPDATED,
  "/services": STATIC_CONTENT_UPDATED,
  "/services/app-development": new Date("2026-10-20"),
};

export function lastModifiedForPath(path: string): Date {
  if (staticPageDates[path]) {
    return staticPageDates[path];
  }

  const blogPost = blogPosts.find((post) => path === `/blog/${post.slug}`);
  if (blogPost) {
    return new Date(blogPost.updatedAt ?? blogPost.publishedAt);
  }

  for (const project of projects) {
    if (project.caseStudy && path === getCaseStudyPath(project.slug)) {
      return new Date(
        project.slug === "calitribe" ? "2026-11-20" : "2026-09-10",
      );
    }
  }

  const service = coreServices.find((item) => path === `/services/${item.slug}`);
  if (service) {
    return new Date("2026-10-01");
  }

  return STATIC_CONTENT_UPDATED;
}