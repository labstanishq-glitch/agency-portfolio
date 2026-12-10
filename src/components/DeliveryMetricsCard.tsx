"use client";

import { motion } from "framer-motion";
import { Activity, Bot, Zap } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const metrics = [
  {
    icon: Zap,
    label: "48h Prototype Turnaround",
    detail: "From brief to clickable prototype",
    pulse: true,
  },
  {
    icon: Activity,
    label: "99.9% Edge Uptime",
    detail: "Vercel + managed hosting stack",
    pulse: true,
  },
  {
    icon: Bot,
    label: "24/7 AI Lead Engine",
    detail: "Qualify & route enquiries automatically",
    pulse: true,
  },
] as const;

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function DeliveryMetricsCard({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.aside
      className={`glass-card relative overflow-hidden p-5 sm:p-6 ${className}`}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.28, ease: easeEditorial }}
      aria-label="Agency delivery signals"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12)_0%,transparent_55%)]"
        aria-hidden
      />
      <motion.div
        className="moving-shine pointer-events-none"
        aria-hidden
        animate={reduced ? undefined : { opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative">
        <motion.p
          className="flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.14em] text-zinc-400 uppercase"
          initial={false}
        >
          <span className="relative flex h-2 w-2" aria-hidden>
            <span
              className={`absolute inline-flex h-full w-full rounded-full bg-emerald-400/80 ${reduced ? "" : "animate-ping opacity-60"}`}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live delivery metrics
        </motion.p>
        <p className="mt-2 font-display text-lg font-semibold tracking-tight text-light-cream sm:text-xl">
          AI-native studio signals
        </p>

        <ul className="mt-5 space-y-3">
          {metrics.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.label}
                className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-zinc-950/40 px-3.5 py-3 transition-colors duration-300 hover:border-orange-500/25"
                initial={reduced ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.38 + index * 0.08,
                  ease: easeEditorial,
                }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-orange-500/20 bg-orange-500/10 text-orange-400">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium tracking-tight text-light-cream">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-zinc-400">
                    {item.detail}
                  </span>
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </motion.aside>
  );
}

export function DeliveryMetricsStrip({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3 ${className}`}
      aria-label="Agency delivery signals"
    >
      {metrics.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="glass-card flex items-center gap-2.5 px-3.5 py-3 sm:flex-col sm:items-start sm:gap-2 sm:p-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-orange-500/20 bg-orange-500/10 text-orange-400 sm:h-9 sm:w-9">
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
            </span>
            <span className="min-w-0 text-[0.8125rem] font-medium leading-snug tracking-tight text-light-cream sm:text-sm">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}