export const SITE_INTRO_KEY = "valtrex-intro";
export const SITE_INTRO_EVENT = "valtrex-intro-done";
export const SITE_INTRO_HOLD_MS = 550;
export const SITE_INTRO_EXIT_MS = 750;

let playing = false;

export function shouldPlaySiteIntro(): boolean {
  if (typeof window === "undefined") return false;

  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (window.matchMedia("(max-width: 767px)").matches) return false;
    if (window.sessionStorage.getItem(SITE_INTRO_KEY) === "1") return false;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (connection?.saveData) return false;
    return window.location.pathname === "/";
  } catch {
    return false;
  }
}

/** Marks this document as the one homepage entry for the tab. Safe to call more than once. */
export function claimSiteIntro(): boolean {
  if (playing) return true;
  if (!shouldPlaySiteIntro()) return false;

  playing = true;
  try {
    window.sessionStorage.setItem(SITE_INTRO_KEY, "1");
  } catch {
    /* The animation can still play if storage is blocked. */
  }
  return true;
}

export function isSiteIntroPlaying(): boolean {
  return playing;
}
