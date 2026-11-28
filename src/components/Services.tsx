"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { WhatWeBuildCard } from "@/components/WhatWeBuildCard";
import {
  homeAppBuildItems,
  homeBuildModes,
  homeWebBuildItems,
  type HomeBuildMode,
} from "@/lib/homeBuild";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.03,
    },
  },
  exit: {
    transition: { staggerChildren: 0.03, staggerDirection: -1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easeEditorial },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.24, ease: easeEditorial },
  },
};

const gridByMode: Record<HomeBuildMode, string> = {
  web: "grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-4",
  app: "grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3",
};

const panelMinHeight = "min-h-[22rem] sm:min-h-[26rem] lg:min-h-[24rem]";

export function Services() {
  const baseId = useId();
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<HomeBuildMode>("web");

  const items = mode === "web" ? homeWebBuildItems : homeAppBuildItems;

  const onModeKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    current: HomeBuildMode,
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = current === "web" ? "app" : "web";
      setMode(next);
      const nextId = `${baseId}-mode-${next}`;
      requestAnimationFrame(() => {
        document.getElementById(nextId)?.focus();
      });
    }
  };

  return (
    <section
      id="services"
      className="section-feature relative scroll-mt-24 overflow-x-hidden border-t border-border"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[6%] h-[min(85vw,620px)] w-[min(110vw,900px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,109,31,0.08)_0%,rgba(255,109,31,0.02)_40%,transparent_68%)]" />
        <div className="absolute -left-[12%] top-[30%] h-[min(48vw,400px)] w-[min(48vw,400px)] rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.05)_0%,transparent_70%)]" />
        <div className="absolute bottom-[8%] right-[-8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.04)_0%,transparent_72%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mx-auto max-w-2xl text-center">
          <Reveal delay={0}>
            <h2 className="section-title text-pretty">What We Build</h2>
          </Reveal>
          <Reveal delay={0.09}>
            <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-[1.68] text-muted text-pretty sm:mt-6 sm:text-base">
              From high-converting websites to powerful mobile applications, we
              build digital experiences that help businesses move forward.
            </p>
          </Reveal>
        </header>

        <Reveal delay={0.14}>
          <div
            role="tablist"
            aria-label="Development focus"
            className="relative mx-auto mt-10 flex w-full max-w-lg flex-col gap-1.5 rounded-sm border border-border/90 bg-background/55 p-1.5 shadow-[inset_0_1px_0_rgba(250,243,225,0.04)] sm:mt-14 sm:max-w-md sm:flex-row sm:gap-0"
          >
            {homeBuildModes.map((option) => {
              const isActive = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-mode-${option.id}`}
                  aria-selected={isActive}
                  aria-controls={`${baseId}-build-panel`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setMode(option.id)}
                  onKeyDown={(e) => onModeKeyDown(e, option.id)}
                  className={`relative z-10 min-h-11 flex-1 rounded-sm px-5 py-3.5 text-[0.875rem] font-medium tracking-wide transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-4 sm:text-[0.9375rem] ${
                    isActive ? "text-[#0B0D0F]" : "text-muted hover:text-light-cream"
                  }`}
                >
                  {isActive && reduced ? (
                    <span
                      className="absolute inset-0 rounded-sm bg-accent shadow-[0_0_0_1px_rgba(255,109,31,0.35)]"
                      aria-hidden
                    />
                  ) : null}
                  {isActive && !reduced ? (
                    <motion.span
                      layoutId={`${baseId}-build-mode-indicator`}
                      className="absolute inset-0 rounded-sm bg-accent shadow-[0_0_0_1px_rgba(255,109,31,0.4),0_8px_24px_rgba(255,109,31,0.16)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden
                    />
                  ) : null}
                  <span className="relative">{option.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          id={`${baseId}-build-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-mode-${mode}`}
          className={`mt-10 sm:mt-12 ${panelMinHeight}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={mode}
              className={`grid gap-4 sm:gap-5 ${gridByMode[mode]}`}
              variants={reduced ? undefined : listVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {items.map((item) => (
                <motion.li
                  key={`${mode}-${item.number}`}
                  variants={reduced ? undefined : cardVariants}
                  className="h-full"
                >
                  <WhatWeBuildCard item={item} />
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}