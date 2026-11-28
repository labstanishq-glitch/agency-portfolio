import Image from "next/image";
import type { Project } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

type CaseStudyDetailProps = {
  project: Project;
};

export function CaseStudyDetail({ project }: CaseStudyDetailProps) {
  const study = project.caseStudy;
  const liveHref = project.external && project.href ? project.href : undefined;

  return (
    <>
      {project.image ? (
        <section className="border-b border-border">
          <CaseStudyPreview project={project} />
        </section>
      ) : null}

      <section className="section-pad border-b border-border pt-0">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {study ? (
            <div className="space-y-12">
              <Reveal>
                <CaseStudySection title="The challenge" body={study.challenge} />
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="font-display text-lg font-semibold text-light-cream">
                  Our approach
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                  {study.approach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display text-lg font-semibold text-light-cream">
                  Outcomes
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                  {study.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
                  Services
                </p>
                <p className="mt-2 text-[0.9375rem] text-light-cream/90">
                  {study.services.join(" · ")}
                </p>
              </Reveal>
            </div>
          ) : (
            <Reveal>
              <p className="reading-width text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>
            </Reveal>
          )}

          {liveHref ? (
            <Reveal delay={0.18}>
              <div className="mt-12">
                <Button href={liveHref} external>
                  View live website
                </Button>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  );
}

function CaseStudySection({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="font-display text-lg font-semibold text-light-cream">
        {title}
      </h2>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
        {body}
      </p>
    </div>
  );
}

function CaseStudyPreview({ project }: { project: Project }) {
  if (!project.image) return null;
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[18/10]">
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        priority
        sizes="(min-width: 1024px) 1024px, 100vw"
        className="object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/15 to-transparent" />
    </div>
  );
}