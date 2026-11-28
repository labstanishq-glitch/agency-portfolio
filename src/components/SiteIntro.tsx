"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { site } from "@/lib/data";
import {
  SITE_INTRO_EVENT,
  SITE_INTRO_EXIT_MS,
  SITE_INTRO_HOLD_MS,
  SITE_INTRO_KEY,
  claimSiteIntro,
} from "@/lib/siteIntro";

const ease = [0.22, 1, 0.36, 1] as const;

type Phase = "off" | "play" | "exit";

export function SiteIntro() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("off");

  useLayoutEffect(() => {
    if (!claimSiteIntro()) {
      try {
        window.sessionStorage.setItem(SITE_INTRO_KEY, "1");
      } catch {
        /* Storage can be unavailable. The page stays usable either way. */
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setPhase("play");

    const release = () => {
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new Event(SITE_INTRO_EVENT));
    };
    const exitTimer = window.setTimeout(() => {
      setPhase("exit");
      release();
    }, SITE_INTRO_HOLD_MS);
    const doneTimer = window.setTimeout(() => setPhase("off"), SITE_INTRO_EXIT_MS);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  useLayoutEffect(() => {
    if (pathname === "/" || phase === "off") return;
    setPhase("off");
    document.body.style.overflow = "";
    window.dispatchEvent(new Event(SITE_INTRO_EVENT));
  }, [pathname, phase]);

  if (phase === "off") return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background px-6"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      transition={{ duration: 0.35, ease }}
      style={{ pointerEvents: phase === "exit" ? "none" : "auto" }}
      aria-hidden="true"
    >
      <div className="flex max-w-full flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease }}
        >
          <Image
            src="/branding/valtrex-logo.jpg"
            alt=""
            width={80}
            height={80}
            priority
            className="h-16 w-16 sm:h-20 sm:w-20"
          />
        </motion.div>
        <motion.p
          className="wordmark mt-6 text-[0.78rem] tracking-[0.18em] text-light-cream sm:text-sm sm:tracking-[0.22em]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.18, ease }}
        >
          {site.name}
        </motion.p>
        <motion.p
          className="mt-3 text-[0.68rem] font-medium tracking-[0.22em] text-cream uppercase sm:text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.32, ease }}
        >
          {site.tagline}
        </motion.p>
        <div className="mt-8 h-px w-28 overflow-hidden sm:w-36">
          <motion.div
            className="h-px w-full origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, ease }}
          />
        </div>
      </div>
    </motion.div>
  );
}
