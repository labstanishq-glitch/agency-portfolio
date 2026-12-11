"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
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
  navLinkClass,
} from "@/lib/navUi";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SolutionsMobileNavProps = {
  onNavigate: () => void;
};

export function SolutionsMobileNav({ onNavigate }: SolutionsMobileNavProps) {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<SolutionsCategoryId>("web");

  const active =
    solutionsCategories.find((c) => c.id === activeCategory) ??
    solutionsCategories[0];

  return (
    <li className="border-b border-white/[0.08] pb-5">
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-full px-1 py-1 text-left font-display text-[1.5rem] font-semibold tracking-tight text-light-cream transition-colors hover:text-white"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
      >
        Solutions
        <ChevronDown
          className={`h-5 w-5 text-zinc-500 transition-transform duration-300 ease-out ${
            expanded ? "rotate-180 text-orange-400" : ""
          }`}
          aria-hidden
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              role="tablist"
              aria-label="Solution categories"
              className="mt-5 space-y-2 border-t border-white/[0.08] pt-5"
            >
              {solutionsCategories.map((category) => {
                const isActive = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={megaMenuCategoryClass(isActive)}
                  >
                    <span
                      className={`pt-0.5 text-[0.625rem] font-medium tracking-[0.14em] uppercase ${
                        isActive ? "text-orange-400" : "text-zinc-500"
                      }`}
                    >
                      {category.number}
                    </span>
                    <span className="font-display text-base font-semibold tracking-tight">
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {active ? (
              <div
                role="tabpanel"
                className="mt-5 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-5"
              >
                <p className="text-[0.625rem] font-medium tracking-[0.16em] text-orange-400 uppercase">
                  {active.number}
                </p>
                <Link
                  href={active.href}
                  className="mt-2 inline-flex font-display text-xl font-semibold text-light-cream transition-colors hover:text-orange-400"
                  onClick={onNavigate}
                >
                  {active.label}
                </Link>
                <ul className="mt-3 space-y-1">
                  {active.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={megaMenuSublinkClass}
                        onClick={onNavigate}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={bookCallHref}
                  className={`${navCtaClass} mt-5 inline-flex`}
                  onClick={onNavigate}
                >
                  Contact us
                  <span aria-hidden>→</span>
                </Link>
              </div>
            ) : null}

            <Link
              href={servicesIndexHref}
              className={`${navLinkClass(false)} mt-5`}
              onClick={onNavigate}
            >
              View all services
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}