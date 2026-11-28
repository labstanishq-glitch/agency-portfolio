import type { CoreService } from "@/lib/data";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

type ServiceDetailContentProps = {
  service: CoreService;
};

export function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  return (
    <ServiceDetailTemplate service={service}>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2">
        {service.deliverables.map((item) => (
          <li key={item.title} className="h-full">
            <article className="offer-card h-full p-6 sm:p-7">
              <h2 className="font-display text-lg font-semibold text-light-cream">
                {item.title}
              </h2>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </ServiceDetailTemplate>
  );
}
