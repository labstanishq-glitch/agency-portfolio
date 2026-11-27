import type { Project } from "@/lib/data";

type ProjectPreviewPlaceholderProps = {
  project: Project;
};

export function ProjectPreviewPlaceholder({
  project,
}: ProjectPreviewPlaceholderProps) {
  return (
    <div
      className="relative flex aspect-[16/10] min-h-[200px] w-full flex-col justify-between overflow-hidden border-b border-border bg-gradient-to-br from-surface/40 via-background to-surface/25 p-6 sm:p-8 lg:aspect-[4/3] lg:border-r lg:border-b-0 lg:p-10"
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,109,31,0.12)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 border border-accent/25" />
      <div className="pointer-events-none absolute right-8 top-8 h-px w-24 bg-border/80" />
      <span className="relative eyebrow text-[0.625rem] text-accent/90">
        {project.number}
      </span>
      <div className="relative">
        <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-light-cream sm:text-3xl">
          {project.name}
        </p>
        <p className="mt-2 max-w-[14rem] text-[0.8125rem] leading-relaxed text-muted">
          Preview forthcoming
        </p>
      </div>
    </div>
  );
}