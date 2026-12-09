import type { BlogPost } from "@/lib/blog";
import {
  isInstagramConfigured,
  isLinkedInConfigured,
  isWhatsAppConfigured,
  type CoreService,
  type FaqItem,
  type Project,
  site,
} from "@/lib/data";
import { shareImageSize } from "@/lib/shareImage";
import { absoluteUrl, siteOrigin } from "@/lib/siteUrl";

export const organizationId = `${siteOrigin}/#organization`;
export const editorialAuthorId = `${siteOrigin}/#editorial-team`;
const websiteId = `${siteOrigin}/#website`;

const ORG_LOGO_PATH = "/branding/valtrex-logo.jpg";
const ORG_LOGO_SIZE = { width: 512, height: 512 };

const BUSINESS_PHONE = "+919434262225";

const areaServed = [
  { "@type": "Country", name: "India" },
  { "@type": "AdministrativeArea", name: "Worldwide" },
];

function isoDateTime(date: string): string {
  return date.includes("T") ? date : `${date}T00:00:00+05:30`;
}

function logoImageObject(url = absoluteUrl(ORG_LOGO_PATH)) {
  return {
    "@type": "ImageObject",
    url,
    width: ORG_LOGO_SIZE.width,
    height: ORG_LOGO_SIZE.height,
  };
}

function imageFromUrl(url: string, width: number, height: number) {
  return {
    "@type": "ImageObject",
    url,
    width,
    height,
  };
}

function organizationSameAs(): string[] {
  const links: string[] = [absoluteUrl("/about")];
  if (isLinkedInConfigured()) links.push(site.linkedin.trim());
  if (isInstagramConfigured()) links.push(site.instagram);
  if (isWhatsAppConfigured()) links.push(site.whatsapp);
  return links;
}

export function editorialAuthorNode(): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": editorialAuthorId,
    name: "Valtrex Studios editorial team",
    jobTitle: "Digital product studio",
    worksFor: { "@id": organizationId },
    knowsAbout: [
      "AI-native web development",
      "AI sales agents and chatbots",
      "Workflow automation",
      "E-commerce development",
      "Custom software and SaaS",
      "Managed cloud hosting",
    ],
  };
}

export function organizationNode(): Record<string, unknown> {
  const sameAs = organizationSameAs();
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId,
    name: "Valtrex Studios",
    url: absoluteUrl("/"),
    email: site.email,
    telephone: BUSINESS_PHONE,
    image: logoImageObject(),
    logo: logoImageObject(),
    areaServed,
    description: site.entityDefinition,
    knowsAbout: [
      "AI-powered business websites",
      "Smart e-commerce stores",
      "Custom web applications and SaaS",
      "AI agents and workflow automation",
      "SEO automation",
      "Managed cloud hosting and AIOps",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.email,
      telephone: BUSINESS_PHONE,
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Hindi"],
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function publisherNode(): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: "Valtrex Studios",
    logo: logoImageObject(),
  };
}

function webPageNode(
  path: string,
  name: string,
  extra: Record<string, unknown> = {},
): Record<string, unknown> {
  const url = absoluteUrl(path);
  return {
    "@type": "WebPage",
    "@id": url,
    url,
    name,
    isPartOf: { "@id": websiteId },
    ...extra,
  };
}

export function globalSiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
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

function itemListGraph(
  id: string,
  name: string,
  entries: { name: string; url: string }[],
) {
  return {
    "@type": "ItemList",
    "@id": id,
    name,
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      url: entry.url,
    })),
  };
}

export function aboutPageGraph() {
  const path = "/about";
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      editorialAuthorNode(),
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "About", href: path },
      ]),
      {
        "@type": "AboutPage",
        "@id": url,
        url,
        name: "About Valtrex Studios",
        description:
          "Valtrex Studios is an AI-native engineering team building websites, e-commerce, custom software, and growth systems with built-in automation and direct client communication.",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        mainEntity: { "@id": organizationId },
      },
    ],
  };
}

export function contactPageGraph() {
  const path = "/contact";
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Contact", href: path },
      ]),
      {
        "@type": "ContactPage",
        "@id": url,
        url,
        name: "Contact Valtrex Studios",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": organizationId },
      },
    ],
  };
}

export function servicesIndexGraph(services: CoreService[]) {
  const path = "/services";
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Services", href: path },
      ]),
      webPageNode(path, "Services — Valtrex Studios"),
      itemListGraph(
        `${url}#service-list`,
        "Valtrex Studios services",
        services.map((service) => ({
          name: service.title,
          url: absoluteUrl(`/services/${service.slug}`),
        })),
      ),
    ],
  };
}

export function blogIndexGraph(posts: BlogPost[]) {
  const path = "/blog";
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Blog", href: path },
      ]),
      webPageNode(path, "Blog — Valtrex Studios"),
      itemListGraph(
        `${url}#posts`,
        "Valtrex Studios blog posts",
        posts.map((post) => ({
          name: post.title,
          url: absoluteUrl(`/blog/${post.slug}`),
        })),
      ),
    ],
  };
}

export function workIndexGraph(
  entries: { name: string; path: string }[],
) {
  const path = "/work";
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Work", href: path },
      ]),
      webPageNode(path, "Our work — Valtrex Studios"),
      itemListGraph(
        `${url}#portfolio`,
        "Valtrex Studios portfolio and case studies",
        entries.map((entry) => ({
          name: entry.name,
          url: absoluteUrl(entry.path),
        })),
      ),
    ],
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
      webPageNode(path, `${service.title} — Valtrex Studios`),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.definition,
        serviceType: service.title,
        provider: { "@id": organizationId },
        url,
        areaServed,
      },
    ],
  };
}

export function blogPostGraph(post: BlogPost, path: string) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(`${path}/opengraph-image`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      editorialAuthorNode(),
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog" },
        { label: post.title, href: path },
      ]),
      webPageNode(path, post.title),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: isoDateTime(post.publishedAt),
        dateModified: isoDateTime(post.updatedAt ?? post.publishedAt),
        author: editorialAuthorNode(),
        image: imageFromUrl(
          imageUrl,
          shareImageSize.width,
          shareImageSize.height,
        ),
        publisher: publisherNode(),
        mainEntityOfPage: { "@id": url },
        url,
        articleSection: post.tags[0] ?? "Blog",
        about: post.tags.map((tag) => ({ "@type": "Thing", name: tag })),
      },
    ],
  };
}

export function caseStudyGraph(project: Project, path: string) {
  const url = absoluteUrl(path);
  const description = project.caseStudy?.challenge ?? project.description;
  const published = project.caseStudyPublishedAt ?? "2026-09-01";
  const modified = project.caseStudyUpdatedAt ?? published;
  const imageUrl = project.image
    ? absoluteUrl(project.image.src)
    : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbGraph([
        { label: "Home", href: "/" },
        { label: "Work", href: "/work" },
        { label: project.name, href: path },
      ]),
      webPageNode(path, `${project.name} case study`),
      {
        "@type": "Article",
        "@id": `${url}#case-study`,
        headline: `${project.name} case study`,
        description,
        url,
        articleSection: "Case study",
        datePublished: isoDateTime(published),
        dateModified: isoDateTime(modified),
        author: editorialAuthorNode(),
        publisher: publisherNode(),
        mainEntityOfPage: { "@id": url },
        ...(imageUrl
          ? {
              image: imageFromUrl(imageUrl, 1200, 630),
            }
          : {}),
        about: {
          "@type": "Organization",
          name: project.name,
        },
      },
    ],
  };
}