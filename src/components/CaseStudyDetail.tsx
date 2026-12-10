import Image from "next/image";
import type { Project } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { LuxuryQualifierCta } from "@/components/LuxuryQualifierCta";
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
        <section className="border-b border-white/[0.08]">
          <CaseStudyPreview project={project} />
        </section>
      ) : null}

      <section className="section-pad border-b border-white/[0.08] pt-0">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {study ? (
            <div className="space-y-6">
              <Reveal>
                <CaseStudyBlock title="The challenge" body={study.challenge} />
              </Reveal>
              <Reveal delay={0.06}>
                <CaseStudyList title="Our approach" items={study.approach} />
              </Reveal>
              <Reveal delay={0.1}>
                <CaseStudyList title="Outcomes" items={study.outcomes} />
              </Reveal>
              <Reveal delay={0.14}>
                <ServicesPills services={study.services} />
              </Reveal>
            </div>
          ) : (
            <Reveal>
              <p className="reading-width text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base">
                {project.description}
              </p>
            </Reveal>
          )}

          {liveHref ? (
            <Reveal delay={0.18}>
              <div className="mt-10">
                <Button href={liveHref} external>
                  View live website
                </Button>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="section-quiet">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <LuxuryQualifierCta
            title={`Need something similar to ${project.name}?`}
            description="Open the project qualifier — we reply with scope, timeline, and an AI-native build plan."
            align="center"
          />
        </div>
      </section>
    </>
  );
}

function CaseStudyBlock({ title, body }: { title: string; body: string }) {
  return (
    <article className="glass-card rounded-xl p-6 sm:p-8">
      <h2 className="font-display text-lg font-semibold tracking-tight text-light-cream">
        {title}
      </h2>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base">
        {body}
      </p>
    </article>
  );
}

function CaseStudyList({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="glass-card rounded-xl p-6 sm:p-8">
      <h2 className="font-display text-lg font-semibold tracking-tight text-light-cream">
        {title}
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function ServicesPills({ services }: { services: string[] }) {
  return (
    <div className="glass-card rounded-xl p-6 sm:p-8">
      <p className="text-[0.6875rem] font-medium tracking-[0.12em] text-zinc-500 uppercase">
        Services
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {services.map((service) => (
          <li
            key={service}
            className="rounded-full border border-white/10 bg-zinc-950/50 px-3 py-1.5 text-[0.8125rem] font-medium text-zinc-300"
          >
            {service}
          </li>
        ))}
      </ul>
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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent" />
    </div>
  );
}