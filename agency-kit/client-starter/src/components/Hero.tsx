import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
          {site.tagline}
        </p>
        <h1 className="mt-4 text-balance text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.08] tracking-tight">
          Grow online with a site built to{" "}
          <span className="text-accent">convert.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
          {site.description}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:mx-auto sm:max-w-md sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-6 text-sm font-medium text-[#0b0d0f] transition-colors hover:bg-accent-hover"
          >
            Start a project
          </a>
          <a
            href="#services"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            View services
          </a>
        </div>
      </div>
    </section>
  );
}