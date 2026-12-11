"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Logo } from "@/components/ui/Logo";
import { bookCallHref, mainNavLinks, type SolutionsCategoryId } from "@/lib/navigation";
import { SolutionsMegaMenu } from "@/components/SolutionsMegaMenu";
import { SolutionsMobileNav } from "@/components/SolutionsMobileNav";
import { navCtaClass, navLinkClass } from "@/lib/navUi";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [solutionsCategory, setSolutionsCategory] =
    useState<SolutionsCategoryId>("web");
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const solutionsMenuId = "solutions-mega-menu";
  const headerRef = useRef<HTMLElement>(null);
  const isCurrent = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const solutionsCurrent = pathname.startsWith("/services");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const initialTimer = window.setTimeout(onScroll, 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(initialTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!solutionsOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setSolutionsOpen(false);
      }
    };

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setSolutionsOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [solutionsOpen]);

  const shellClass = scrolled
    ? "nav-editorial-shell--scrolled border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
    : "border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)]";

  const onSolutionsKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSolutionsOpen((value) => !value);
    }
    if (event.key === "Escape") {
      setSolutionsOpen(false);
    }
  };

  const desktopLinks = mainNavLinks.filter((link) => link.label !== "Work");

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="relative mx-auto mt-0 max-w-6xl sm:mt-1">
        <nav
          className={`nav-editorial-shell grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full border bg-[#0F0E0D]/80 px-3 py-2 backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-300 sm:px-4 sm:py-2.5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:px-5 ${shellClass}`}
          aria-label="Main"
        >
          <Logo
            size="sm"
            priority
            markVariant="badge"
            className="min-w-0"
            wordmarkClassName="font-semibold tracking-[0.16em] text-white min-[360px]:tracking-[0.18em] sm:tracking-[0.2em]"
          />

          <ul className="hidden items-center justify-center gap-1 md:flex lg:gap-1.5">
            <li>
              <Link
                href="/work"
                className={navLinkClass(isCurrent("/work"))}
                aria-current={isCurrent("/work") ? "page" : undefined}
              >
                Work
              </Link>
            </li>

            <li className="relative">
              <button
                type="button"
                className={navLinkClass(
                  solutionsCurrent,
                  solutionsOpen && !solutionsCurrent,
                )}
                aria-current={solutionsCurrent ? "page" : undefined}
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
                aria-controls={solutionsMenuId}
                onClick={() => setSolutionsOpen((value) => !value)}
                onKeyDown={onSolutionsKeyDown}
              >
                Solutions
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ease-out ${
                    solutionsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>
            </li>

            {desktopLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={navLinkClass(isCurrent(link.href))}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end md:col-start-3">
            <motion.div
              className="hidden md:block"
              whileHover={reduced ? undefined : { scale: 1.02 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Link href={bookCallHref} className={navCtaClass}>
                Book a Call
                <span aria-hidden>→</span>
              </Link>
            </motion.div>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/5 hover:text-white md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        <SolutionsMegaMenu
          open={solutionsOpen}
          activeCategory={solutionsCategory}
          onCategoryChange={setSolutionsCategory}
          menuId={solutionsMenuId}
        />
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 md:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
          >
            <button
              type="button"
              className="absolute inset-0 bg-[#050505]/65 backdrop-blur-sm"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute inset-x-3 top-[4.75rem] bottom-[max(1rem,env(safe-area-inset-bottom))] flex flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0F0E0D]/88 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-full flex-col overflow-y-auto px-6 pt-8 pb-8">
                <ul className="flex flex-col gap-5">
                  <motion.li
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0, duration: 0.25 }}
                  >
                    <Link
                      href="/work"
                      className="font-display text-[1.5rem] font-semibold tracking-tight text-light-cream transition-colors hover:text-white"
                      aria-current={isCurrent("/work") ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      Work
                    </Link>
                  </motion.li>

                  <SolutionsMobileNav onNavigate={() => setOpen(false)} />

                  {desktopLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={reduced ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (i + 1) * 0.04, duration: 0.25 }}
                    >
                      <Link
                        href={link.href}
                        className="font-display text-[1.5rem] font-semibold tracking-tight text-light-cream transition-colors hover:text-white"
                        aria-current={isCurrent(link.href) ? "page" : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <Link
                  href={bookCallHref}
                  className={`${navCtaClass} mt-10 inline-flex w-fit text-base`}
                  onClick={() => setOpen(false)}
                >
                  Book a Call
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}