import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
          {site.tagline}
        </p>
        <h1 className="mt-4 text-balance text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.08] tracking-tight">
          Refined skin care by{" "}
          <span className="text-accent">Dr. Preeti Chaubey</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
          {site.description}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:mx-auto sm:max-w-md sm:flex-row sm:justify-center">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Book on WhatsApp
          </a>
          <a
            href="#services"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-gold/40 px-6 text-sm font-medium text-foreground transition-colors hover:border-gold"
          >
            Explore treatments
          </a>
        </div>
        <p className="mt-6 text-xs text-muted">
          {site.location} · {site.phone}
        </p>
      </div>
    </section>
  );
}