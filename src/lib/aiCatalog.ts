import { blogPosts } from "@/lib/blog";
import {
  appDevelopmentService,
  coreServices,
  getCaseStudyPath,
  projects,
  site,
} from "@/lib/data";
import { products } from "@/lib/products";
import { absoluteUrl } from "@/lib/siteUrl";

export type AiCatalogPage = {
  url: string;
  path: string;
  title: string;
  kind:
    | "home"
    | "about"
    | "contact"
    | "faq"
    | "service"
    | "work"
    | "case-study"
    | "blog"
    | "article"
    | "legal"
    | "product";
  summary?: string;
};

export function buildAiCatalog() {
  const pages: AiCatalogPage[] = [
    {
      path: "/",
      url: absoluteUrl("/"),
      title: site.name,
      kind: "home",
      summary: site.description,
    },
    {
      path: "/about",
      url: absoluteUrl("/about"),
      title: "About Valtrex Studios",
      kind: "about",
      summary: site.entityDefinition,
    },
    {
      path: "/contact",
      url: absoluteUrl("/contact"),
      title: "Contact",
      kind: "contact",
    },
    {
      path: "/faq",
      url: absoluteUrl("/faq"),
      title: "FAQ",
      kind: "faq",
    },
    {
      path: "/services",
      url: absoluteUrl("/services"),
      title: "Services",
      kind: "service",
    },
    {
      path: "/work",
      url: absoluteUrl("/work"),
      title: "Work",
      kind: "work",
    },
    {
      path: "/products",
      url: absoluteUrl("/products"),
      title: "Products",
      kind: "product",
      summary: "Valtrex Gym — gym management software from Valtrex Studios.",
    },
    ...products
      .filter((product) => product.detailPath)
      .map((product) => ({
        path: product.detailPath!,
        url: absoluteUrl(product.detailPath!),
        title: product.name,
        kind: "product" as const,
        summary: product.shortDescription,
      })),
    {
      path: "/blog",
      url: absoluteUrl("/blog"),
      title: "Blog",
      kind: "blog",
    },
    {
      path: "/privacy",
      url: absoluteUrl("/privacy"),
      title: "Privacy",
      kind: "legal",
    },
    ...[...coreServices, appDevelopmentService].map((service) => ({
      path: `/services/${service.slug}`,
      url: absoluteUrl(`/services/${service.slug}`),
      title: service.title,
      kind: "service" as const,
      summary: service.definition ?? service.summary,
    })),
    ...projects
      .filter((project) => project.caseStudy)
      .map((project) => ({
        path: getCaseStudyPath(project.slug),
        url: absoluteUrl(getCaseStudyPath(project.slug)),
        title: `${project.name} case study`,
        kind: "case-study" as const,
        summary: project.description,
      })),
    ...blogPosts.map((post) => ({
      path: `/blog/${post.slug}`,
      url: absoluteUrl(`/blog/${post.slug}`),
      title: post.title,
      kind: "article" as const,
      summary: post.description,
    })),
  ];

  return {
    version: "1.0",
    generated: "2026-11-28",
    name: "Valtrex Studios",
    canonical: absoluteUrl("/"),
    description: site.entityDefinition,
    contact: {
      email: site.email,
      phone: site.phone,
    },
    discovery: {
      llmsTxt: absoluteUrl("/llms.txt"),
      sitemap: absoluteUrl("/sitemap.xml"),
      robots: absoluteUrl("/robots.txt"),
    },
    pages,
  };
}