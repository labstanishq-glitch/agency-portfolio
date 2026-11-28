"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { FaqItem } from "@/lib/data";
import { ChevronDown } from "lucide-react";

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  const focusItem = (id: string | undefined) => {
    if (!id) return;
    buttons.current.get(id)?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const index = items.findIndex((item) => item.id === id);
    if (index < 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusItem(items[Math.min(index + 1, items.length - 1)]?.id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusItem(items[Math.max(index - 1, 0)]?.id);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusItem(items[0]?.id);
    } else if (e.key === "End") {
      e.preventDefault();
      focusItem(items[items.length - 1]?.id);
    }
  };

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;

        return (
          <div
            key={item.id}
            className={`border-l-2 pl-4 transition-colors sm:pl-5 ${
              isOpen ? "border-accent" : "border-transparent"
            }`}
          >
            <h2 className="m-0 text-[length:inherit] font-[inherit]">
              <button
                type="button"
                id={buttonId}
                ref={(node) => {
                  if (node) buttons.current.set(item.id, node);
                  else buttons.current.delete(item.id);
                }}
                className="flex min-h-11 w-full items-start justify-between gap-4 py-6 text-left transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-7"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                onKeyDown={(e) => onKeyDown(e, item.id)}
              >
                <span className="font-display text-base font-semibold text-light-cream sm:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={`mt-0.5 h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden
                />
              </button>
            </h2>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] pb-6 sm:pb-7" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-muted">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
