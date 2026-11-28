"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { ServiceCategoryOption } from "@/lib/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { bookCallHref } from "@/lib/navigation";

type ServiceCategorySelectorProps = {
  categories: ServiceCategoryOption[];
  tablistAriaLabel: string;
  introText: string;
};

export function ServiceCategorySelector({
  categories,
  tablistAriaLabel,
  introText,
}: ServiceCategorySelectorProps) {
  const baseId = useId();
  const reduced = useReducedMotion();
  const tablistRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");

  const activeIndex = categories.findIndex((t) => t.id === activeId);
  const activeType = categories[activeIndex] ?? categories[0];

  const focusTabAt = (index: number) => {
    const type = categories[index];
    if (!type) return;
    setActiveId(type.id);
    const btn = tablistRef.current?.querySelector<HTMLButtonElement>(
      `[data-tab-id="${type.id}"]`,
    );
    btn?.focus();
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      focusTabAt((index + 1) % categories.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusTabAt((index - 1 + categories.length) % categories.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusTabAt(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusTabAt(categories.length - 1);
    }
  };

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;

  if (!activeType) {
    return null;
  }

  return (
    <div className="mt-12 border border-border bg-surface/15 sm:mt-14">
      <p className="border-b border-border px-5 py-4 text-[0.8125rem] leading-relaxed text-muted sm:px-7 sm:py-5">
        {introText}
      </p>

      <div
        ref={tablistRef}
        role="tablist"
        aria-label={tablistAriaLabel}
        className="flex gap-2 overflow-x-auto border-b border-border px-4 py-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((type, index) => {
          const isSelected = activeId === type.id;
          return (
            <button
              key={type.id}
              type="button"
              role="tab"
              id={tabId(type.id)}
              data-tab-id={type.id}
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(type.id)}
              onKeyDown={(e) => onTabKeyDown(e, index)}
              className={`shrink-0 rounded-sm border px-4 py-2.5 text-[0.8125rem] font-medium tracking-wide transition-[color,background-color,border-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isSelected
                  ? "border-accent bg-accent text-[#0B0D0F] shadow-[0_0_0_1px_rgba(255,109,31,0.35)]"
                  : "border-border bg-background/50 text-muted hover:border-light-cream/25 hover:text-light-cream"
              }`}
            >
              {type.label}
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(activeType.id)}
        className="px-5 py-8 sm:px-7 sm:py-10"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeType.id}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-light-cream sm:text-2xl">
              {activeType.label}
            </h2>
            <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
              {activeType.description}
            </p>
            <h3 className="mt-8 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
              Typical capabilities
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {activeType.capabilities.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border border-border/80 bg-background/40 px-4 py-3 text-[0.875rem] leading-relaxed text-light-cream/90"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.8125rem] text-muted">
              Ready to scope {activeType.label}?{" "}
              <Link href={bookCallHref} className="text-light-cream hover:text-accent">
                Contact us
              </Link>{" "}
              — we discuss requirements and investment directly, with no prices
              listed online.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}