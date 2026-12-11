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
import {
  megaMenuCategoryClass,
  megaMenuSublinkClass,
  navCtaClass,
  navGlassPanelClass,
  navLinkClass,
} from "@/lib/navUi";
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
          className="absolute left-0 right-0 top-full z-50 hidden pt-3 md:block"
          initial={reduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.32, ease: easeEditorial }}
        >
          <div className={navGlassPanelClass}>
            <div className="flex flex-col lg:min-h-[min(26rem,50vh)] lg:flex-row">
              <div
                className="px-5 py-8 sm:px-7 lg:w-[min(100%,19rem)] lg:shrink-0 lg:py-9"
                role="tablist"
                aria-orientation="vertical"
                aria-label="Solution categories"
              >
                <p className="px-1 text-[0.625rem] font-medium tracking-[0.16em] text-zinc-500 uppercase">
                  Explore
                </p>
                <ul className="mt-5 space-y-2">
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
                          className={megaMenuCategoryClass(isActive)}
                        >
                          <span
                            className={`pt-0.5 text-[0.625rem] font-medium tracking-[0.14em] uppercase transition-colors ${
                              isActive ? "text-orange-400" : "text-zinc-500"
                            }`}
                          >
                            {category.number}
                          </span>
                          <span className="block min-w-0">
                            <span className="nav-editorial-category-label text-[clamp(1.15rem,2vw,1.45rem)]">
                              {category.label}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-8 hidden px-1 lg:block">
                  <Link
                    href={servicesIndexHref}
                    className={navLinkClass(false)}
                  >
                    View all services
                  </Link>
                </p>
              </div>

              <div
                className="hidden w-px shrink-0 self-stretch bg-white/[0.06] lg:block"
                aria-hidden
              />

              <div
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${activeCategory}`}
                className="flex flex-1 flex-col justify-center border-t border-white/[0.06] px-5 py-10 sm:px-8 lg:border-t-0 lg:px-10 lg:py-12"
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
                    <p className="text-[0.625rem] font-medium tracking-[0.16em] text-orange-400 uppercase">
                      {active.number}
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-light-cream">
                      <Link
                        href={active.href}
                        className="rounded-lg transition-colors hover:text-orange-400"
                      >
                        {active.label}
                      </Link>
                    </h3>
                    <ul className="mt-6 space-y-1">
                      {active.links.map((link) => (
                        <li key={link.label}>
                          <Link href={link.href} className={megaMenuSublinkClass}>
                            {link.label}
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-orange-400"
                              aria-hidden
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div
                className="hidden w-px shrink-0 self-stretch bg-white/[0.06] lg:block"
                aria-hidden
              />

              <aside className="flex flex-col justify-between border-t border-white/[0.06] px-5 py-8 sm:px-7 lg:w-[min(100%,15.5rem)] lg:shrink-0 lg:border-t-0 lg:py-9">
                <div>
                  <p className="text-[0.625rem] font-medium tracking-[0.16em] text-zinc-500 uppercase">
                    Featured
                  </p>
                  <p className="mt-5 font-display text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-light-cream">
                    Start a conversation
                  </p>
                  <p className="mt-3 text-[0.8125rem] leading-[1.65] text-zinc-400">
                    Share what you are building and we will follow up with clear
                    next steps.
                  </p>
                </div>
                <div className="mt-8 space-y-4">
                  <Link href={bookCallHref} className={navCtaClass}>
                    Contact us
                    <span aria-hidden>→</span>
                  </Link>
                  <p className="lg:hidden">
                    <Link
                      href={servicesIndexHref}
                      className={navLinkClass(false)}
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