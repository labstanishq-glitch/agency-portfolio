import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HomeBuildItem } from "@/lib/homeBuild";

type WhatWeBuildCardProps = {
  item: HomeBuildItem;
};

export function WhatWeBuildCard({ item }: WhatWeBuildCardProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className="group block h-full min-h-[11.75rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent sm:min-h-[12.25rem]"
    >
      <article className="offer-card flex h-full flex-col rounded-xl p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-zinc-950/50 text-orange-400 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-300 group-hover:border-orange-500/40 group-hover:bg-orange-500/10 group-hover:shadow-[0_0_20px_rgba(249,115,22,0.12)]">
            <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden />
          </span>
          <span className="eyebrow text-[0.625rem] text-muted/90">{item.number}</span>
        </div>
        <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-light-cream sm:text-xl">
          <span className="inline-flex items-start gap-2">
            <span className="text-pretty">{item.title}</span>
            <ArrowUpRight
              className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden
            />
          </span>
        </h3>
        <p className="mt-3 flex-1 text-[0.875rem] leading-[1.6] text-pretty text-zinc-400 sm:text-[0.9375rem]">
          {item.description}
        </p>
      </article>
    </Link>
  );
}
