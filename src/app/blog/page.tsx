import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { getBlogPostsSorted } from "@/lib/blog";
import { blogIndexGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Blog",
  "Practical notes on websites, apps, SEO and delivery from the Valtrex Studios team.",
  "/blog",
);

export default function BlogIndexPage() {
  const posts = getBlogPostsSorted();

  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={blogIndexGraph(posts)} />
        <PageHero
          eyebrow="Blog"
          title="Notes from the studio"
          description="Short, practical writing on websites, process and search — written for teams planning their next build."
        />
        <section className="section-pad border-b border-white/[0.08] pt-0">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <ul className="grid gap-4 sm:gap-5">
              {posts.map((post, index) => (
                <li key={post.slug}>
                  <Reveal delay={index * 0.05}>
                    <article className="glass-card rounded-xl p-6 transition-all duration-300 hover:border-orange-500/40 sm:p-8">
                      <time
                        dateTime={post.publishedAt}
                        className="text-[0.6875rem] font-medium tracking-[0.12em] text-zinc-500 uppercase"
                      >
                        {formatDate(post.publishedAt)}
                      </time>
                      <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-light-cream sm:text-2xl">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition-colors hover:text-orange-400"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-3 text-[0.9375rem] leading-relaxed text-zinc-400">
                        {post.description}
                      </p>
                      <p className="mt-4 text-[0.8125rem] text-zinc-500">
                        {post.tags.join(" · ")}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </PageShell>
  );
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}