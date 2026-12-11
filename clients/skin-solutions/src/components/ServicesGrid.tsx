import { services } from "@/lib/services";

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="scroll-mt-28 border-t border-border px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Aesthetic & dermatology services
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
          Evidence-led treatments in a calm, clinical environment — every plan
          begins with a consultation tailored to your skin.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                className="rounded-sm border border-border bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold/30 bg-accent/5 text-accent">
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