import type { BlogPost } from "@/lib/blog";
import type { CoreService, FaqItem, Project } from "@/lib/data";
import { site } from "@/lib/data";
import { absoluteUrl, siteOrigin } from "@/lib/siteUrl";

export const organizationId = `${siteOrigin}/#organization`;

export function globalSiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: "Valtrex Studios",
        url: siteOrigin,
        email: site.email,
        telephone: site.phone,
        image: absoluteUrl("/branding/valtrex-logo.jpg"),
        logo: absoluteUrl("/branding/valtrex-logo.jpg"),
        areaServed: ["IN", "Worldwide"],
        description: site.description,
      },
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        url: siteOrigin,
        name: "Valtrex Studios",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function faqPageGraph(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbGraph(
  items: { label: string; href: string }[],
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function servicePageGraph(
  service: CoreService,
  path: string,
  breadcrumb: { label: string; href: string }[],
) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph(breadcrumb),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.metaDescription,
        provider: { "@id": organizationId },
        url,
        areaServed: ["IN", "Worldwide"],
      },
    ],
  };
}

export function blogPostGraph(post: BlogPost, path: string) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog" },
        { label: post.title, href: path },
      ]),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        author: { "@type": "Organization", name: post.author },
        image: absoluteUrl("/opengraph-image"),
        publisher: { "@id": organizationId },
        mainEntityOfPage: url,
        url,
        keywords: post.tags.join(", "),
      },
    ],
  };
}

export function caseStudyGraph(project: Project, path: string) {
  const url = absoluteUrl(path);
  const description = project.caseStudy?.challenge ?? project.description;
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Work", href: "/work" },
        { label: project.name, href: path },
      ]),
      {
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        name: `${project.name} — case study`,
        description,
        url,
        image: project.image ? absoluteUrl(project.image.src) : undefined,
        creator: { "@id": organizationId },
      },
    ],
  };
}