import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogPostBody } from "@/components/BlogPostBody";
import { BlogPostEndCta } from "@/components/BlogPostEndCta";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { PageAmbient } from "@/components/ui/PageAmbient";
import { Reveal } from "@/components/motion/Reveal";
import { getBlogPost, blogPosts } from "@/lib/blog";
import { blogPostGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";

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
        <section className="relative overflow-hidden border-b border-white/[0.08] pt-28 pb-12 sm:pt-36 sm:pb-16">
          <PageAmbient variant="subtle" />
          <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <p className="eyebrow mb-4">Blog</p>
                <time
                  dateTime={post.publishedAt}
                  className="text-[0.6875rem] font-medium tracking-[0.12em] text-zinc-500 uppercase"
                >
                  {new Intl.DateTimeFormat("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }).format(new Date(post.publishedAt))}
                </time>
                <h1 className="mt-4 display-title tracking-tight text-pretty">{post.title}</h1>
                <p className="mt-6 text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base">
                  {post.description}
                </p>
                <p className="mt-4 text-[0.8125rem] text-zinc-500">
                  {post.tags.join(" · ")}
                </p>
              </div>
            </Reveal>
          </div>
        </section>
        <section className="section-pad border-b border-white/[0.08] pt-0">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <BlogPostBody blocks={post.blocks} />
            </Reveal>
            <BlogPostEndCta />
            <Reveal delay={0.16}>
              <p className="mt-10 text-[0.9375rem] text-zinc-500">
                <Link href="/blog" className="text-zinc-300 hover:text-orange-400">
                  ← All posts
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}