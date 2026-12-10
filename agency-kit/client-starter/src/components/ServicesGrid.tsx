import { services } from "@/lib/services";

export function ServicesGrid() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-border px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          What we deliver
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
          Pick the starting point — we scope the right build for your goals and timeline.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                className="rounded-sm border border-border bg-foreground/[0.02] p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}