"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSiteIntroHold } from "@/hooks/useSiteIntroHold";
import { site } from "@/lib/data";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const introHold = useSiteIntroHold();
  const revealed = !introHold;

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
        <div className="absolute left-1/2 top-[10%] h-[min(72vw,480px)] w-[min(92vw,680px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,109,31,0.075)_0%,rgba(255,109,31,0.02)_46%,transparent_72%)]" />
        <div className="absolute right-[-4%] top-[24%] hidden h-[min(32vw,280px)] w-[min(32vw,280px)] rounded-full border border-border/45 lg:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)] lg:items-center lg:gap-14">
          <motion.div
            variants={container}
            initial="hidden"
            animate={revealed ? "visible" : "hidden"}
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

            <motion.p
              variants={item}
              className="brand-tagline mb-7 text-pretty sm:mb-8"
            >
              {site.tagline.replace(" Our Code.", "")}{" "}
              <span className="text-accent">Our Code.</span>
            </motion.p>

            <motion.h1
              variants={headlineItem}
              className="font-display text-[clamp(2.25rem,5.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-light-cream text-pretty"
            >
              We build digital systems that move businesses{" "}
              <span className="text-accent">forward.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="reading-width mt-7 max-w-xl text-[0.9375rem] leading-[1.68] text-muted sm:mt-8 sm:text-base"
            >
              Websites, mobile apps, web apps, SEO and maintenance — built around
              how your business actually works.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col gap-4 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <Button
                href="#book"
                className="w-full px-6 shadow-[0_0_0_1px_rgba(255,109,31,0.25)] hover:shadow-[0_8px_28px_rgba(255,109,31,0.22)] sm:w-auto"
              >
                Book a Call
              </Button>
              <Button href="/work" variant="secondary" className="w-full sm:w-auto">
                View Our Work
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mt-14 hidden min-h-[220px] lg:block"
            aria-hidden
            initial={reduced ? false : { opacity: 0, x: 12 }}
            animate={
              revealed
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: reduced ? 0 : 12 }
            }
            transition={{ duration: 0.65, delay: 0.35, ease: easeEditorial }}
          >
            <div className="absolute inset-y-10 right-6 w-full max-w-[240px] border border-border/40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}