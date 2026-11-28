import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogPostBody } from "@/components/BlogPostBody";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { getBlogPost, blogPosts } from "@/lib/blog";
import { blogPostGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";
import { bookCallHref } from "@/lib/navigation";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return pageMetadata("Blog", "Valtrex Studios blog.", "/blog");
  }
  return pageMetadata(post.title, post.description, `/blog/${post.slug}`);
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const path = `/blog/${post.slug}`;

  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={blogPostGraph(post, path)} />
        <section className="border-b border-border pt-28 pb-12 sm:pt-36 sm:pb-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <p className="eyebrow mb-4">Blog</p>
              <time
                dateTime={post.publishedAt}
                className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted"
              >
                {new Intl.DateTimeFormat("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }).format(new Date(post.publishedAt))}
              </time>
              <h1 className="mt-4 display-title text-pretty">{post.title}</h1>
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                {post.description}
              </p>
            </Reveal>
          </div>
        </section>
        <section className="section-pad border-b border-border pt-0">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <BlogPostBody blocks={post.blocks} />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-12 text-[0.9375rem] text-muted">
                <Link href="/blog" className="text-light-cream hover:text-accent">
                  ← All posts
                </Link>
                {" · "}
                <Link href={bookCallHref} className="text-light-cream hover:text-accent">
                  Book a discovery call
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}