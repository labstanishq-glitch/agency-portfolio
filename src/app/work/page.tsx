import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SurfacePanel } from "@/components/ui/SurfacePanel";
import { JsonLd } from "@/components/JsonLd";
import { getCaseStudyPath, projects } from "@/lib/data";
import { workIndexGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";
import { bookCallHref } from "@/lib/navigation";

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
        <section className="section-feature relative overflow-hidden border-b border-border !pt-28 sm:!pt-36">
          <div
            className="pointer-events-none absolute inset-0 -z-0"
            aria-hidden="true"
          >
            <div className="absolute right-[-10%] top-[15%] h-[min(55vw,480px)] w-[min(55vw,480px)] rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.06)_0%,transparent_72%)]" />
            <div className="absolute left-[-8%] bottom-[10%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.04)_0%,transparent_70%)]" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="eyebrow mb-4">Our work</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="display-title text-pretty">
                Selected <span className="text-accent">work.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="reading-width mt-6 text-[0.9375rem] leading-[1.65] text-muted sm:mt-7 sm:text-base">
                Case studies and snapshots of websites we have built for brands
                that care about craft and clarity.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section-pad border-b border-border pt-0">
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
          <section className="section-pad border-b border-border pt-0">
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
            <Reveal>
              <SurfacePanel className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14">
                <h2 className="section-title">
                  Need something similar for your brand?
                </h2>
                <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
                  One call to understand the scope. We come back with deliverables
                  and timeline before any build starts.
                </p>
                <div className="mt-9">
                  <Button href={bookCallHref}>Book a discovery call</Button>
                </div>
              </SurfacePanel>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
