export const navLinkBase =
  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-zinc-400 transition-all hover:bg-white/5 hover:text-white";

export const navCtaClass =
  "inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-1.5 text-sm font-semibold text-black shadow-[0_0_20px_rgba(249,115,22,0.3)] transition hover:scale-[1.02] active:scale-[0.98]";

export const navGlassPanelClass =
  "overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0F0E0D]/88 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(249,115,22,0.14)]";

export function navLinkClass(active: boolean, accent = false) {
  if (accent) {
    return `${navLinkBase} text-orange-400 hover:text-orange-300`;
  }
  if (active) {
    return `${navLinkBase} bg-white/[0.06] text-white`;
  }
  return navLinkBase;
}

export const megaMenuCategoryClass = (active: boolean) =>
  `group flex w-full items-start gap-3 rounded-2xl px-4 py-3.5 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500/50 ${
    active
      ? "border border-orange-500/25 bg-white/[0.06] text-white shadow-[0_0_24px_rgba(249,115,22,0.08)]"
      : "border border-transparent text-zinc-400 hover:border-white/[0.06] hover:bg-white/[0.04] hover:text-zinc-200"
  }`;

export const megaMenuSublinkClass =
  "group inline-flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2 text-[0.9375rem] font-medium text-zinc-300 transition-all hover:bg-white/5 hover:text-white";