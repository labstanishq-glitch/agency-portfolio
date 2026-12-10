"use client";

import { motion, type Variants } from "framer-motion";
import { principles } from "@/lib/data";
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
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeEditorial },
  },
};

export function PrinciplesList() {
  const reduced = useReducedMotion();

  return (
    <motion.ul
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
      variants={reduced ? undefined : listVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      {principles.map((item) => (
        <motion.li key={item.title} variants={reduced ? undefined : cardVariants}>
          <article className="glass-card grid h-full gap-3 rounded-xl p-6 transition-all duration-300 hover:border-orange-500/40 sm:grid-cols-[minmax(0,10.5rem)_1fr] sm:gap-8 sm:p-7">
            <h3 className="font-display text-[0.9375rem] font-semibold tracking-tight text-light-cream sm:text-base">
              {item.title}
            </h3>
            <p className="text-[0.875rem] leading-relaxed text-zinc-400 sm:text-[0.9375rem]">
              {item.description}
            </p>
          </article>
        </motion.li>
      ))}
    </motion.ul>
  );
}