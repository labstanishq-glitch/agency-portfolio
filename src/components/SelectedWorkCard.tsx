"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { ProjectPreviewPlaceholder } from "@/components/ProjectPreviewPlaceholder";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SelectedWorkCardProps = {
  project: Project;
  className?: string;
  layout?: "split" | "spotlight";
};

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function SelectedWorkCard({
  project,
  className = "",
  layout = "split",
}: SelectedWorkCardProps) {
  const reduced = useReducedMotion();
  const liveHref = project.external && project.href ? project.href : undefined;
  const hasImage = Boolean(project.image);
  const isSpotlight = layout === "spotlight";

  const imageSizes = isSpotlight
    ? "(min-width: 1024px) 1024px, 100vw"
    : "(min-width: 1024px) 50vw, 100vw";

  const preview = hasImage && project.image ? (
    <motion.div
      className={
        isSpotlight
          ? "relative aspect-[16/10] overflow-hidden sm:aspect-[18/10]"
          : "relative aspect-[16/10] overflow-hidden border-b border-border lg:aspect-[5/4] lg:min-h-full lg:border-r lg:border-b-0"
      }
      whileHover={reduced ? undefined : { scale: 1.01 }}
      transition={{ duration: 0.45, ease: easeEditorial }}
    >
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={imageSizes}
        priority={isSpotlight}
        className={`object-cover transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
          isSpotlight ? "object-top sm:object-center" : "object-top lg:object-center"
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent ${
          isSpotlight ? "opacity-90" : "opacity-80 lg:opacity-50"
        }`}
      />
    </motion.div>
  ) : (
    <ProjectPreviewPlaceholder project={project} />
  );

  const metaBlock = (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className="eyebrow text-[0.625rem]">{project.number}</span>
        {project.status ? (
          <span className="rounded-sm border border-accent/35 bg-accent/10 px-2 py-1 text-[0.625rem] font-medium uppercase tracking-[0.1em] text-accent">
            {project.status}
          </span>
        ) : null}
      </div>

      <div className={isSpotlight ? "w-full" : undefined}>
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
          {project.category}
        </p>
        <h3
          className={`mt-3 font-display font-semibold tracking-[-0.02em] text-light-cream ${
            isSpotlight
              ? "text-[clamp(1.5rem,3vw,2.25rem)]"
              : "text-[clamp(1.35rem,2.5vw,1.75rem)]"
          }`}
        >
          {project.name}
        </h3>
        {project.type ? (
          <p className="mt-2 text-[0.8125rem] text-muted/90">{project.type}</p>
        ) : null}
        <p
          className={`mt-4 text-[0.875rem] leading-[1.65] text-muted sm:text-[0.9375rem] ${
            isSpotlight ? "max-w-2xl" : ""
          }`}
        >
          {project.description}
        </p>

        {liveHref ? (
          <div className={isSpotlight ? "mt-8 lg:mt-10" : "mt-8"}>
            <Button
              href={liveHref}
              external
              className="min-h-11 shadow-[0_0_0_1px_rgba(255,109,31,0.2)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(255,109,31,0.18)]"
            >
              View Live Website
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Button>
          </div>
        ) : null}
      </div>
    </>
  );

  if (isSpotlight) {
    return (
      <motion.article
        className={`group relative mx-auto max-w-5xl overflow-hidden border border-border/90 bg-gradient-to-b from-surface/25 to-background/40 transition-[border-color,box-shadow] duration-300 hover:border-accent/45 hover:shadow-[0_16px_52px_rgba(255,109,31,0.09),0_0_0_1px_rgba(255,109,31,0.1)] ${className}`}
        whileHover={reduced ? undefined : { y: -4 }}
        transition={{ duration: 0.32, ease: easeEditorial }}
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
          <div className="relative">{preview}</div>
        )}

        <div className="border-t border-border/80 p-6 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:p-10">
          {metaBlock}
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      className={`group relative grid h-full overflow-hidden border border-border/90 bg-gradient-to-b from-surface/25 to-background/40 transition-[border-color,box-shadow] duration-300 hover:border-accent/45 hover:shadow-[0_14px_48px_rgba(255,109,31,0.08),0_0_0_1px_rgba(255,109,31,0.1)] lg:grid-cols-2 ${className}`}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.32, ease: easeEditorial }}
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
        <div className="relative">{preview}</div>
      )}

      <div className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8 lg:p-9">
        {metaBlock}
      </div>
    </motion.article>
  );
}