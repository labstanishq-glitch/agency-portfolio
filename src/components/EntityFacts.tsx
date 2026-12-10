import type { ReactNode } from "react";
import Link from "next/link";
import {
  appDevelopmentService,
  coreServices,
  getCaseStudyPath,
  projects,
  site,
} from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";

const serviceLinks = [...coreServices, appDevelopmentService].map((service) => ({
  href: `/services/${service.slug}`,
  label: service.title,
}));

const caseStudies = projects.filter((project) => project.caseStudy);

const agencyStats = [
  { label: "Prototype turnaround", value: "48 hours" },
  { label: "Edge uptime target", value: "99.9%" },
  { label: "AI lead routing", value: "24/7" },
  { label: "Delivery model", value: "Remote · India & worldwide" },
] as const;

export function EntityFacts() {
  return (
    <section
      id="entity-facts"
      aria-labelledby="entity-facts-heading"
      className="section-quiet border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 id="entity-facts-heading" className="section-title tracking-tight">
            Valtrex Studios at a glance
          </h2>
          <p className="reading-width mt-4 text-[0.9375rem] leading-[1.65] text-zinc-400 sm:text-base">
            {site.entityDefinition}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {agencyStats.map((stat) => (
              <li key={stat.label}>
                <div className="glass-card rounded-xl p-4 sm:p-5">
                  <p className="text-[0.625rem] font-medium tracking-[0.12em] text-zinc-500 uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold tracking-tight text-light-cream">
                    {stat.value}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="glass-card mt-6 grid gap-6 rounded-2xl p-6 sm:grid-cols-2 sm:gap-x-10 sm:p-8">
            <FactRow term="Legal name" value="Valtrex Studios" />
            <FactRow term="Service area" value="India and worldwide (remote delivery)" />
            <FactRow term="Email" value={site.email} href={`mailto:${site.email}`} />
            <FactRow term="Phone" value={site.phone} href={site.phoneTel} />
            <FactRow
              term="Services"
              value={
                <ul className="flex flex-col gap-1.5">
                  {serviceLinks.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-light-cream hover:text-orange-400">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              }
            />
            <FactRow
              term="Published case studies"
              value={
                <ul className="flex flex-col gap-1.5">
                  {caseStudies.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={getCaseStudyPath(project.slug)}
                        className="text-light-cream hover:text-orange-400"
                      >
                        {project.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              }
            />
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function FactRow({
  term,
  value,
  href,
}: {
  term: string;
  value: ReactNode;
  href?: string;
}) {
  return (
    <div>
      <dt className="text-[0.6875rem] font-medium tracking-[0.12em] text-zinc-500 uppercase">
        {term}
      </dt>
      <dd className="mt-2 text-[0.9375rem] text-light-cream">
        {href && typeof value === "string" ? (
          <a href={href} className="hover:text-orange-400">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}