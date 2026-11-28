"use client";

import { useLayoutEffect, useState } from "react";
import { SITE_INTRO_EVENT, isSiteIntroPlaying } from "@/lib/siteIntro";

/** Keeps the homepage hero paused until the entry overlay lifts. */
export function useSiteIntroHold(): boolean {
  const [hold, setHold] = useState(false);

  useLayoutEffect(() => {
    if (!isSiteIntroPlaying()) return;

    setHold(true);
    const release = () => setHold(false);
    window.addEventListener(SITE_INTRO_EVENT, release);
    const timeout = window.setTimeout(release, 2000);

    return () => {
      window.removeEventListener(SITE_INTRO_EVENT, release);
      window.clearTimeout(timeout);
    };
  }, []);

  return hold;
}
