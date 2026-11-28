"use client";

import Link from "next/link";
import { useId, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  bookCallHref,
  servicesIndexHref,
  solutionsCategories,
  type SolutionsCategoryId,
} from "@/lib/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SolutionsMegaMenuProps = {
  open: boolean;
  activeCategory: SolutionsCategoryId;
  onCategoryChange: (id: SolutionsCategoryId) => void;
  menuId: string;
};

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function SolutionsMegaMenu({
  open,
  activeCategory,
  onCategoryChange,
  menuId,
}: SolutionsMegaMenuProps) {
  const reduced = useReducedMotion();
  const baseId = useId();
  const active =
    solutionsCategories.find((c) => c.id === activeCategory) ??
    solutionsCategories[0];

  if (!active) {
    return null;
  }

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
      return;
    }
    event.preventDefault();
    const delta = event.key === "ArrowDown" ? 1 : -1;
    const next =
      solutionsCategories[
        (index + delta + solutionsCategories.length) %
          solutionsCategories.length
      ];
    if (next) {
      onCategoryChange(next.id);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id={menuId}
          role="region"
          aria-label="Solutions"
          className="absolute left-0 right-0 top-full z-50 hidden pt-4 md:block"
          initial={reduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.32, ease: easeEditorial }}
        >
          <div className="nav-editorial-surface overflow-hidden">
            <div className="flex flex-col lg:min-h-[min(26rem,50vh)] lg:flex-row">
              <div
                className="px-7 py-9 sm:px-9 lg:w-[min(100%,18.5rem)] lg:shrink-0 lg:py-11"
                role="tablist"
                aria-orientation="vertical"
                aria-label="Solution categories"
              >
                <p className="eyebrow text-[0.625rem]">Explore</p>
                <ul className="mt-8 space-y-7">
                  {solutionsCategories.map((category, index) => {
                    const isActive = category.id === activeCategory;
                    return (
                      <li key={category.id}>
                        <button
                          type="button"
                          role="tab"
                          id={`${baseId}-tab-${category.id}`}
                          aria-selected={isActive}
                          aria-controls={`${baseId}-panel`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onCategoryChange(category.id)}
                          onKeyDown={(event) => onTabKeyDown(event, index)}
                          className={`group flex w-full gap-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                            isActive ? "text-light-cream" : "text-muted"
                          }`}
                        >
                          <span
                            className={`eyebrow pt-1.5 text-[0.625rem] transition-colors ${
                              isActive ? "text-accent" : ""
                            }`}
                          >
                            {category.number}
                          </span>
                          <span className="block min-w-0">
                            <span
                              className={`nav-editorial-category-label transition-colors ${
                                isActive
                                  ? "text-light-cream"
                                  : "group-hover:text-light-cream/88"
                              }`}
                            >
                              {category.label}
                            </span>
                            <span
                              className={`mt-2.5 block h-px transition-all duration-300 ${
                                isActive
                                  ? "w-12 bg-accent"
                                  : "w-6 bg-editorial-separator group-hover:w-9 group-hover:bg-light-cream/20"
                              }`}
                              aria-hidden
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-12 hidden lg:block">
                  <Link
                    href={servicesIndexHref}
                    className="nav-editorial-link inline-block"
                  >
                    View all services
                  </Link>
                </p>
              </div>

              <div
                className="nav-editorial-divider hidden lg:block"
                aria-hidden
              />

              <div
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${activeCategory}`}
                className="flex flex-1 flex-col justify-center border-t border-editorial-separator px-7 py-11 sm:px-11 lg:border-t-0 lg:px-14 lg:py-14"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: easeEditorial }}
                    className="max-w-[28rem]"
                  >
                    <p className="eyebrow text-[0.625rem] text-accent">
                      {active.number}
                    </p>
                    <h3 className="mt-4 font-display text-[clamp(1.875rem,3.4vw,3rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-light-cream">
                      <Link href={active.href} className="transition-colors hover:text-accent">
                        {active.label}
                      </Link>
                    </h3>
                    <ul className="mt-8 space-y-3">
                      {active.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="inline-flex items-center gap-2 text-[0.9375rem] text-light-cream/88 transition-colors duration-200 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div
                className="nav-editorial-divider hidden lg:block"
                aria-hidden
              />

              <aside className="flex flex-col justify-between border-t border-editorial-separator px-7 py-9 sm:px-9 lg:w-[min(100%,15.5rem)] lg:shrink-0 lg:border-t-0 lg:py-11">
                <div>
                  <p className="eyebrow text-[0.625rem]">Featured</p>
                  <p className="mt-6 font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-light-cream">
                    Start a conversation
                  </p>
                  <p className="mt-4 text-[0.8125rem] leading-[1.65] text-muted">
                    Share what you are building and we will follow up with clear
                    next steps.
                  </p>
                </div>
                <div className="mt-10 space-y-5">
                  <Link
                    href={bookCallHref}
                    className="nav-cta-editorial inline-flex items-center gap-1.5"
                  >
                    Contact us
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <p className="lg:hidden">
                    <Link
                      href={servicesIndexHref}
                      className="nav-editorial-link inline-block text-[0.8125rem]"
                    >
                      View all services
                    </Link>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}