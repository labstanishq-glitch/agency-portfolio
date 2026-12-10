"use client";

import { motion, type Variants } from "framer-motion";
import { processSteps } from "@/lib/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeEditorial },
  },
};

export function ProcessList() {
  const reduced = useReducedMotion();

  return (
    <motion.ol
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
      variants={reduced ? undefined : listVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      {processSteps.map((step) => (
        <motion.li key={step.number} variants={reduced ? undefined : cardVariants}>
          <article className="glass-card flex h-full flex-col rounded-xl p-6 transition-all duration-300 hover:border-orange-500/40 sm:p-7">
            <span className="inline-flex w-fit items-center rounded-md border border-orange-500/20 bg-orange-500/10 px-2 py-1 text-[0.625rem] font-medium tracking-[0.12em] text-orange-400 uppercase">
              {step.number}
            </span>
            <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-light-cream sm:text-lg">
              {step.title}
            </h3>
            <p className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-zinc-400 sm:text-[0.9375rem]">
              {step.description}
            </p>
          </article>
        </motion.li>
      ))}
    </motion.ol>
  );
}