export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  author: string;
  tags: string[];
  blocks: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "business-website-redesign-checklist",
    title: "Business website redesign: what to prepare before you rebuild",
    description:
      "A practical checklist for teams planning a website redesign — goals, content, SEO basics and launch readiness.",
    publishedAt: "2026-03-15",
    author: "Valtrex Studios",
    tags: ["Website", "SEO", "Strategy"],
    blocks: [
      {
        type: "p",
        text: "A redesign fails when the team skips discovery. Before pixels or code, align on why the current site is not working, who it needs to reach, and what a successful launch looks like.",
      },
      {
        type: "h2",
        text: "Start with goals, not pages",
      },
      {
        type: "p",
        text: "List the jobs the site must do: generate enquiries, explain services, support hiring, or sell online. Prioritise two or three outcomes so structure and messaging stay focused.",
      },
      {
        type: "h2",
        text: "Audit what you already have",
      },
      {
        type: "ul",
        items: [
          "Export top landing pages from analytics or Search Console.",
          "Note which URLs rank or bring leads — those paths need redirects after launch.",
          "Collect brand assets, photography and copy that still represent the business.",
        ],
      },
      {
        type: "h2",
        text: "Plan for SEO from day one",
      },
      {
        type: "p",
        text: "Carry forward titles and URLs where they work. Map old URLs to new ones, keep one clear H1 per page, and avoid launching with empty service or location pages. Technical SEO is easier when it is part of the build, not a patch afterward.",
      },
      {
        type: "p",
        text: "If you are weighing a refresh versus a full rebuild, share your current site and goals with us — we will recommend a scope that matches timeline and budget.",
      },
    ],
  },
  {
    slug: "how-long-to-build-a-business-website",
    title: "How long does it take to build a business website?",
    description:
      "Typical timelines for marketing and business websites — what speeds projects up and what adds weeks.",
    publishedAt: "2026-03-01",
    author: "Valtrex Studios",
    tags: ["Website", "Process"],
    blocks: [
      {
        type: "p",
        text: "Timelines depend on scope, not optimism. A focused marketing site with agreed structure and ready content often ships in a few weeks. Larger sites with custom features, integrations or many templates take longer.",
      },
      {
        type: "h2",
        text: "What usually fits a shorter timeline",
      },
      {
        type: "ul",
        items: [
          "Clear sitemap and wireframes signed off early.",
          "Copy and images supplied on schedule.",
          "Fewer third-party integrations.",
          "One decision-maker available for quick feedback.",
        ],
      },
      {
        type: "h2",
        text: "What adds time",
      },
      {
        type: "ul",
        items: [
          "New brand direction still in progress.",
          "E-commerce, bookings or member areas.",
          "Multiple stakeholder review rounds without a single owner.",
          "Migrating a large blog or product catalogue.",
        ],
      },
      {
        type: "p",
        text: "We share milestone dates after discovery so you know when design, build and launch happen. If you have a fixed deadline, mention it upfront — we will say plainly whether the scope fits.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogPostsSorted(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}