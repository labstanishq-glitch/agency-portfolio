import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { LuxuryQualifierCta } from "@/components/LuxuryQualifierCta";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { getCaseStudyPath, projects } from "@/lib/data";
import { workIndexGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Our Work",
  "Case studies and selected website work by Valtrex Studios — Pattam Café, Calitribe and more.",
  "/work",
);

export default function WorkPage() {
  const featured = projects.slice(0, 2);
  const more = projects.slice(2);
  const caseStudyEntries = projects
    .filter((project) => project.caseStudy)
    .map((project) => ({
      name: project.name,
      path: getCaseStudyPath(project.slug),
    }));

  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={workIndexGraph(caseStudyEntries)} />
        <PageHero
          eyebrow="Our work"
          title="Selected work."
          description="Case studies and snapshots of websites we have built for brands that care about craft, conversion, and clarity — including Calitribe Andaman and Pattam Café."
        />

        <section className="section-pad border-b border-white/[0.08] pt-0">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ul className="grid gap-8 lg:gap-12">
              {featured.map((project, index) => (
                <li key={project.number}>
                  <Reveal delay={index * 0.06}>
                    <ProjectCard project={project} layout="spotlight" />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {more.length > 0 ? (
          <section className="section-pad border-b border-white/[0.08] pt-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                {more.map((project, index) => (
                  <li key={project.number} className="h-full">
                    <Reveal delay={index * 0.06} className="h-full">
                      <ProjectCard project={project} layout="page" />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="section-quiet">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <LuxuryQualifierCta
              title="Need something similar for your brand?"
              description="One short qualifier flow — we reply with scope, timeline, and an AI-native build plan before any build starts."
            />
          </div>
        </section>
      </main>
    </PageShell>
  );
}