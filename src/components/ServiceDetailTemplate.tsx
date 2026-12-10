import Link from "next/link";
import type { CoreService } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { LuxuryQualifierCta } from "@/components/LuxuryQualifierCta";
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
      <section className="section-pad border-b border-white/[0.08] pt-0">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <p className="reading-width text-[0.9375rem] font-medium leading-[1.65] text-light-cream sm:text-base">
                {service.definition}
              </p>
              <p className="reading-width mt-4 text-[0.9375rem] leading-[1.65] text-zinc-400 sm:text-base">
                {service.overview}
              </p>
            </div>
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
      <section className="section-quiet border-b border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="section-title tracking-tight">Related services</h2>
          </Reveal>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {service.relatedSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="glass-card inline-flex min-h-11 items-center rounded-full px-4 py-2.5 text-[0.8125rem] text-zinc-300 transition-all duration-300 hover:border-orange-500/40 hover:text-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
          <LuxuryQualifierCta
            title={service.ctaTitle}
            description={service.ctaDescription}
            align="left"
          />
          <Reveal delay={0.08} className="mt-6">
            <Link
              href={bookCallHref}
              className="text-[0.8125rem] font-medium text-zinc-500 transition-colors hover:text-light-cream"
            >
              Or book a discovery call →
            </Link>
            {" · "}
            <Link
              href="/work"
              className="text-[0.8125rem] font-medium text-zinc-500 transition-colors hover:text-light-cream"
            >
              View our work →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}