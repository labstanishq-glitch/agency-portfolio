import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/CaseStudyDetail";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import {
  getCaseStudyPath,
  getProjectBySlug,
  projects,
} from "@/lib/data";
import { caseStudyGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects
    .filter((project) => project.caseStudy)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return pageMetadata("Work", "Case studies from Valtrex Studios.", "/work");
  }
  return pageMetadata(
    `${project.name} case study`,
    `${project.description} — how Valtrex Studios approached ${project.name}.`,
    getCaseStudyPath(slug),
  );
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project?.caseStudy) {
    notFound();
  }

  const path = getCaseStudyPath(slug);

  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={caseStudyGraph(project, path)} />
        <PageHero
          eyebrow={project.category}
          title={project.name}
          description={project.type ?? project.description}
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Work", href: "/work" },
            { label: project.name, href: path },
          ]}
        />
        <CaseStudyDetail project={project} />
        <section className="section-quiet">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal>
              <Link href="/work" className="text-[0.9375rem] text-light-cream hover:text-accent">
                ← Back to all work
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}