"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { site } from "@/lib/data";
import { openProjectQualifier } from "@/lib/projectQualifier";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const trustPoints = [
  { icon: "⚡", label: "3x Faster Delivery" },
  { icon: "🤖", label: "Built-in AI Agents & Automation" },
  { icon: "☁️", label: "Managed Cloud Hosting" },
] as const;

export function Hero() {
  const reduced = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.11,
        delayChildren: reduced ? 0 : 0.05,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.52, ease: easeEditorial },
    },
  };

  const headlineItem = {
    hidden: { opacity: 0, y: reduced ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.58, ease: easeEditorial },
    },
  };

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pb-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[8%] h-[min(78vw,520px)] w-[min(96vw,720px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,109,31,0.09)_0%,rgba(255,109,31,0.025)_42%,transparent_70%)]" />
        <div className="absolute left-[18%] top-[18%] h-[min(42vw,320px)] w-[min(42vw,320px)] rounded-full bg-[radial-gradient(circle,rgba(140,160,255,0.06)_0%,transparent_68%)] blur-2xl" />
        <div className="absolute right-[-4%] top-[24%] hidden h-[min(32vw,280px)] w-[min(32vw,280px)] rounded-full border border-border/45 lg:block" />
        <div className="absolute bottom-[12%] right-[8%] hidden h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.05)_0%,transparent_72%)] lg:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)] lg:items-center lg:gap-14">
          <motion.div
            variants={container}
            initial={reduced ? "visible" : "hidden"}
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div
              variants={item}
              className="mb-4 flex items-center gap-2.5 sm:mb-5 sm:gap-3"
            >
              <Logo
                size="md"
                linked={false}
                showWordmark={false}
                imageAlt="Valtrex Studios logo"
              />
              <p className="wordmark text-[clamp(0.78rem,2vw,0.875rem)] tracking-[0.14em] text-light-cream min-[360px]:tracking-[0.16em] sm:tracking-[0.18em]">
                {site.name}
              </p>
            </motion.div>

            <motion.p variants={item} className="mb-7 sm:mb-8">
              <span className="inline-flex items-center rounded-full border border-accent/25 bg-surface/50 px-3.5 py-1.5 text-[0.6875rem] font-medium tracking-[0.14em] text-light-cream uppercase shadow-[0_0_24px_rgba(255,109,31,0.08)] backdrop-blur-sm sm:text-xs sm:tracking-[0.16em]">
                AI-Native Web &amp; Software Engineering
              </span>
            </motion.p>

            <motion.h1
              variants={headlineItem}
              className="font-display text-[clamp(2.125rem,5.2vw,3.65rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-light-cream text-pretty"
            >
              We build AI-powered websites, custom software &amp; growth systems
              that work{" "}
              <span className="bg-gradient-to-r from-accent via-[#ffb347] to-accent bg-clip-text text-transparent">
                24/7.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="reading-width mt-7 max-w-xl text-[0.9375rem] leading-[1.68] text-muted sm:mt-8 sm:text-base"
            >
              Ship 3x faster with AI-native engineering. We build high-converting
              websites, smart e-commerce stores, and custom web apps with built-in
              AI sales agents &amp; workflow automation.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col gap-4 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <Button
                type="button"
                onClick={openProjectQualifier}
                className="w-full px-6 shadow-[0_0_0_1px_rgba(255,109,31,0.25)] hover:shadow-[0_8px_28px_rgba(255,109,31,0.22)] sm:w-auto"
              >
                Start a Project
              </Button>
              <Button
                href="#services"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Explore AI Solutions
              </Button>
            </motion.div>

            <motion.ul
              variants={item}
              className="mt-10 flex flex-col gap-3 border-t border-border/60 pt-8 sm:mt-11 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3"
              aria-label="Key capabilities"
            >
              {trustPoints.map((point) => (
                <li
                  key={point.label}
                  className="flex items-center gap-2.5 text-[0.8125rem] font-medium tracking-wide text-light-cream/90 sm:text-sm"
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    {point.icon}
                  </span>
                  {point.label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            className="relative mt-14 hidden min-h-[220px] lg:block"
            aria-hidden
            initial={reduced ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: easeEditorial }}
          >
            <div className="absolute inset-y-10 right-6 w-full max-w-[240px] border border-border/40 shadow-[inset_0_0_48px_rgba(255,109,31,0.04)]" />
            <div className="absolute inset-y-16 right-12 w-full max-w-[200px] border border-accent/15" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}