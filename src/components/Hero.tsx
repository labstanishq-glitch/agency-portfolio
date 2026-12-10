"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import {
  DeliveryMetricsCard,
  DeliveryMetricsStrip,
} from "@/components/DeliveryMetricsCard";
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
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="hero-ambient-spotlight absolute inset-0" />
        <div className="hero-micro-grid absolute inset-0" />
        <div className="hero-noise absolute inset-0" />
        <div className="absolute left-1/2 top-[6%] h-[min(82vw,540px)] w-[min(98vw,760px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.11)_0%,rgba(249,115,22,0.03)_45%,transparent_72%)]" />
        <div className="absolute left-[12%] top-[22%] hidden h-[min(38vw,300px)] w-[min(38vw,300px)] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.06)_0%,transparent_68%)] blur-2xl md:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] lg:items-start lg:gap-12 xl:gap-14">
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
              <span className="inline-flex items-center rounded-full border border-orange-500/25 bg-zinc-900/50 px-3.5 py-1.5 text-[0.6875rem] font-medium tracking-[0.14em] text-zinc-300 uppercase shadow-[0_0_28px_rgba(249,115,22,0.1)] backdrop-blur-md sm:text-xs sm:tracking-[0.16em]">
                AI-Native Web &amp; Software Engineering
              </span>
            </motion.p>

            <motion.h1
              variants={headlineItem}
              className="font-display text-[clamp(2.125rem,5.2vw,3.65rem)] font-semibold leading-[1.07] tracking-tight text-light-cream text-pretty"
            >
              We build AI-powered websites, custom software &amp; growth systems
              that work{" "}
              <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                24/7.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="reading-width mt-7 max-w-xl text-[0.9375rem] leading-[1.68] text-zinc-400 sm:mt-8 sm:text-base"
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
                className="w-full sm:w-auto"
              >
                Start a Project
              </Button>
              <Button
                href="#services"
                variant="secondary"
                className="w-full border-white/10 bg-zinc-900/30 backdrop-blur-sm hover:border-white/20 sm:w-auto"
              >
                Explore AI Solutions
              </Button>
            </motion.div>

            <motion.div variants={item} className="mt-8 lg:hidden">
              <DeliveryMetricsStrip />
            </motion.div>

            <motion.ul
              variants={item}
              className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-8 sm:mt-11 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3"
              aria-label="Key capabilities"
            >
              {trustPoints.map((point) => (
                <li
                  key={point.label}
                  className="flex items-center gap-2.5 text-[0.8125rem] font-medium tracking-wide text-zinc-300 sm:text-sm"
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    {point.icon}
                  </span>
                  {point.label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <div className="relative mt-12 hidden lg:mt-4 lg:block">
            <DeliveryMetricsCard className="lg:sticky lg:top-28" />
          </div>
        </div>
      </div>
    </section>
  );
}