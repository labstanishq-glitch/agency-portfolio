import type { FaqItem } from "@/lib/data";
import { ChevronDown } from "lucide-react";

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details
          key={item.id}
          open
          className="group border-l-2 border-accent pl-4 transition-colors open:border-accent sm:pl-5"
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 py-6 text-left marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-7 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-base font-semibold text-light-cream sm:text-lg">
              {item.question}
            </span>
            <ChevronDown
              className="mt-0.5 h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="pb-6 sm:pb-7">
            <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-muted">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}