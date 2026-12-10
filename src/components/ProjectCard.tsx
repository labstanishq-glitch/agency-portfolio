import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCaseStudyPath, type Project } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { ProjectPreviewPlaceholder } from "@/components/ProjectPreviewPlaceholder";

type ProjectCardLayout = "split" | "page" | "spotlight";

type ProjectCardProps = {
  project: Project;
  className?: string;
  layout?: ProjectCardLayout;
};

export function ProjectCard({
  project,
  className = "",
  layout = "page",
}: ProjectCardProps) {
  const liveHref = project.external && project.href ? project.href : undefined;
  const caseStudyHref = project.caseStudy
    ? getCaseStudyPath(project.slug)
    : undefined;
  const hasImage = Boolean(project.image);
  const isSpotlight = layout === "spotlight";
  const isSplit = layout === "split";

  const imageSizes = isSpotlight
    ? "(min-width: 1024px) 1024px, 100vw"
    : layout === "page"
      ? "(min-width: 1024px) 36rem, 100vw"
      : "(min-width: 1024px) 50vw, 100vw";

  const preview =
    hasImage && project.image ? (
      <div
        className={
          isSpotlight
            ? "relative aspect-[16/10] overflow-hidden sm:aspect-[18/10]"
            : isSplit
              ? "relative aspect-[16/10] overflow-hidden border-b border-border lg:aspect-[5/4] lg:min-h-full lg:border-r lg:border-b-0"
              : "relative aspect-[16/10] overflow-hidden border-b border-border sm:aspect-[16/9]"
        }
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={imageSizes}
          className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
            isSpotlight ? "object-top sm:object-center" : "object-top lg:object-center"
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent ${
            isSpotlight ? "opacity-90" : "opacity-80 lg:opacity-50"
          }`}
        />
      </div>
    ) : (
      <ProjectPreviewPlaceholder project={project} />
    );

  const meta = (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className="eyebrow text-[0.625rem]">{project.number}</span>
        {project.status ? (
          <span className="rounded-sm border border-accent/35 bg-accent/10 px-2 py-1 text-[0.625rem] font-medium uppercase tracking-[0.1em] text-accent">
            {project.status}
          </span>
        ) : null}
      </div>
      <div>
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
          {project.category}
        </p>
        <h3
          className={`mt-3 font-display font-semibold tracking-[-0.02em] text-light-cream ${
            isSpotlight
              ? "text-[clamp(1.5rem,3vw,2.25rem)]"
              : layout === "page"
                ? "text-xl sm:text-2xl"
                : "text-[clamp(1.35rem,2.5vw,1.75rem)]"
          }`}
        >
          {project.name}
        </h3>
        {project.type ? (
          <p className="mt-2 text-[0.8125rem] text-muted/90">{project.type}</p>
        ) : null}
        {project.concept ? (
          <p className="mt-2 text-[0.8125rem] text-cream/80">Concept project</p>
        ) : null}
        <p className="mt-4 text-[0.875rem] leading-[1.65] text-muted sm:text-[0.9375rem]">
          {project.description}
        </p>
        {caseStudyHref || liveHref ? (
          <div
            className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${
              isSpotlight ? "mt-8 lg:mt-10" : "mt-8"
            }`}
          >
            {caseStudyHref ? (
              <Button href={caseStudyHref} variant={liveHref ? "secondary" : "primary"}>
                Read case study
              </Button>
            ) : null}
            {liveHref ? (
              <Button href={liveHref} external variant={caseStudyHref ? "primary" : "primary"}>
                View Live Website
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  );

  const article = (
    <article
      className={`offer-card group relative h-full overflow-hidden rounded-xl ${
        isSplit ? "grid lg:grid-cols-2" : ""
      } ${className}`}
    >
      {liveHref ? (
        <a
          href={liveHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.name} live website`}
          className="relative block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        >
          {preview}
        </a>
      ) : (
        preview
      )}
      <div
        className={
          isSpotlight
            ? "border-t border-border/80 p-6 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:p-10"
            : "flex h-full flex-col justify-between gap-8 p-6 sm:p-8 lg:p-9"
        }
      >
        {meta}
      </div>
    </article>
  );

  if (liveHref || !project.href) {
    return article;
  }

  const focusRing =
    "block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent";

  if (project.external) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={focusRing}
      >
        <span className="sr-only">Open {project.name} in a new tab</span>
        {article}
      </a>
    );
  }

  return (
    <Link href={project.href} className={focusRing}>
      {article}
    </Link>
  );
}
