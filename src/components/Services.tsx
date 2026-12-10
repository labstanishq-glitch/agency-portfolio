"use client";

import { motion, type Variants } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { WhatWeBuildCard } from "@/components/WhatWeBuildCard";
import { homeAiServiceItems } from "@/lib/homeBuild";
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
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easeEditorial },
  },
};

const panelMinHeight = "min-h-[20rem] sm:min-h-[22rem]";

export function Services() {
  const reduced = useReducedMotion();

  return (
    <section
      id="services"
      className="section-feature relative scroll-mt-24 overflow-x-hidden border-t border-white/[0.08]"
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
            <p className="eyebrow mb-4">AI-native services</p>
            <h2 className="section-title text-pretty">Solutions That Ship Faster</h2>
          </Reveal>
          <Reveal delay={0.09}>
            <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-[1.68] text-muted text-pretty sm:mt-6 sm:text-base">
              Four high-value bundles — each combines modern engineering with
              built-in AI agents, automation, and managed infrastructure.
            </p>
          </Reveal>
        </header>

        <div className={`mt-10 sm:mt-14 ${panelMinHeight}`}>
          <motion.ul
            className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 xl:grid-cols-4"
            variants={reduced ? undefined : listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {homeAiServiceItems.map((item) => (
              <motion.li
                key={item.number}
                variants={reduced ? undefined : cardVariants}
                className="h-full"
              >
                <WhatWeBuildCard item={item} />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}