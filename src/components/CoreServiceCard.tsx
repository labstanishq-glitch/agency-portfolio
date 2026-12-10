import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CoreService } from "@/lib/data";

type CoreServiceCardProps = {
  service: CoreService;
};

export function CoreServiceCard({ service }: CoreServiceCardProps) {
  const href = `/services/${service.slug}`;

  return (
    <article className="offer-card group flex h-full flex-col rounded-xl p-6 sm:p-7">
      <p className="eyebrow text-[0.625rem]">{service.number}</p>
      <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-light-cream sm:text-2xl">
        <Link
          href={href}
          className="inline-flex items-start gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {service.title}
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-muted transition-[color,transform] duration-200 group-hover:text-accent"
            aria-hidden
          />
        </Link>
      </h2>
      <p className="mt-3 flex-1 text-[0.875rem] leading-relaxed text-zinc-400 sm:text-[0.9375rem]">
        {service.summary}
      </p>
      <Link
        href={href}
        className="mt-6 text-[0.8125rem] font-medium text-light-cream transition-colors hover:text-accent"
      >
        Learn more →
      </Link>
    </article>
  );
}
