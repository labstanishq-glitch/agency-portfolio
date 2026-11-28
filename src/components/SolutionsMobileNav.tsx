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
    <li className="border-b border-editorial-separator pb-5">
      <button
        type="button"
        className="flex w-full items-center justify-between py-1 text-left font-display text-2xl font-semibold tracking-tight text-light-cream"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
      >
        Solutions
        <ChevronDown
          className={`h-5 w-5 text-muted transition-transform duration-300 ease-out ${
            expanded ? "rotate-180 text-accent" : ""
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
              className="mt-5 space-y-4 border-t border-editorial-separator pt-5"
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
                    className={`flex w-full items-start gap-3 text-left ${
                      isActive ? "text-light-cream" : "text-muted"
                    }`}
                  >
                    <span
                      className={`eyebrow pt-0.5 text-[0.625rem] ${
                        isActive ? "text-accent" : ""
                      }`}
                    >
                      {category.number}
                    </span>
                    <span className="font-display text-lg font-semibold tracking-tight">
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {active ? (
              <div role="tabpanel" className="mt-6 border-t border-editorial-separator pt-6">
                <p className="eyebrow text-[0.625rem] text-accent">
                  {active.number}
                </p>
                <Link
                  href={active.href}
                  className="mt-2 inline-flex font-display text-xl font-semibold text-light-cream"
                  onClick={onNavigate}
                >
                  {active.label}
                </Link>
                <ul className="mt-4 space-y-2.5">
                  {active.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[0.875rem] text-light-cream/85 transition-colors hover:text-accent"
                        onClick={onNavigate}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={bookCallHref}
                  className="nav-cta-editorial mt-5 inline-flex"
                  onClick={onNavigate}
                >
                  Contact us
                </Link>
              </div>
            ) : null}

            <Link
              href={servicesIndexHref}
              className="nav-editorial-link mt-5 inline-block text-[0.8125rem]"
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