import Link from "next/link";
import type { CoreService } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SurfacePanel } from "@/components/ui/SurfacePanel";
import { bookCallHref } from "@/lib/navigation";

type ServiceDetailTemplateProps = {
  service: CoreService;
  children?: React.ReactNode;
};

export function ServiceDetailTemplate({
  service,
  children,
}: ServiceDetailTemplateProps) {
  return (
    <>
      <section className="section-pad border-b border-border pt-0">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="reading-width text-[0.9375rem] font-medium leading-[1.65] text-light-cream sm:text-base">
              {service.definition}
            </p>
            <p className="reading-width mt-4 text-[0.9375rem] leading-[1.65] text-muted sm:text-base">
              {service.overview}
            </p>
          </Reveal>
          {children}
        </div>
      </section>
      <ServiceDetailFooter service={service} />
    </>
  );
}

function ServiceDetailFooter({ service }: { service: CoreService }) {
  return (
    <>
      <section className="section-quiet border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="section-title">Related services</h2>
          </Reveal>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {service.relatedSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="inline-flex min-h-11 items-center border border-border px-4 py-2.5 text-[0.8125rem] text-light-cream/90 transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {service.relatedLabels[slug]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-quiet">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <SurfacePanel className="p-8 sm:p-10">
              <h2 className="section-title">
                {service.ctaTitle}
              </h2>
              <p className="mt-3 max-w-xl text-[0.9375rem] text-muted">
                {service.ctaDescription}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href={bookCallHref}>Contact us</Button>
                <Link
                  href="/work"
                  className="text-[0.8125rem] font-medium text-muted transition-colors hover:text-light-cream"
                >
                  View our work →
                </Link>
              </div>
            </SurfacePanel>
          </Reveal>
        </div>
      </section>
    </>
  );
}
