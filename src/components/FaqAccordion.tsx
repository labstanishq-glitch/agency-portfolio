"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type FaqAccordionProps = {
  items: FaqItem[];
};

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function FaqAccordion({ items }: FaqAccordionProps) {
  const baseId = useId();
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;

        return (
          <div
            key={item.id}
            className={`glass-card rounded-xl transition-all duration-300 ${
              isOpen ? "border-orange-500/35 shadow-[0_0_32px_rgba(249,115,22,0.06)]" : "hover:border-orange-500/40"
            }`}
          >
            <button
              type="button"
              id={buttonId}
              className="flex min-h-11 w-full cursor-pointer items-start justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? "" : item.id)}
            >
              <span className="font-display text-base font-semibold tracking-tight text-light-cream sm:text-lg">
                {item.question}
              </span>
              <ChevronDown
                className={`mt-0.5 h-5 w-5 shrink-0 text-orange-400 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: easeEditorial }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-5 pb-5 text-[0.9375rem] leading-relaxed text-zinc-400 sm:px-6 sm:pb-6">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}