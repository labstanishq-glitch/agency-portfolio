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
  const productsCurrent = pathname.startsWith("/products");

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
    ? "nav-editorial-shell nav-editorial-shell--scrolled"
    : "nav-editorial-shell";

  const onSolutionsKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSolutionsOpen((value) => !value);
    }
    if (event.key === "Escape") {
      setSolutionsOpen(false);
    }
  };

  const desktopLinks = mainNavLinks.filter(
    (link) => link.label !== "Work" && link.label !== "Products",
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="relative mx-auto max-w-6xl">
        <nav
          className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full border px-3 py-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:px-4 sm:py-2.5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:px-5 ${shellClass}`}
          aria-label="Main"
        >
          <Logo size="sm" priority className="min-w-0" />

          <ul className="hidden items-center justify-center gap-5 md:flex lg:gap-8">
            <li>
              <Link
                href="/work"
                className={`nav-editorial-link ${isCurrent("/work") ? "nav-editorial-link--active" : ""}`}
                aria-current={isCurrent("/work") ? "page" : undefined}
              >
                Work
              </Link>
            </li>

            <li>
              <Link
                href="/products"
                className={`nav-editorial-link ${productsCurrent ? "nav-editorial-link--active" : ""}`}
                aria-current={productsCurrent ? "page" : undefined}
              >
                Products
              </Link>
            </li>

            <li className="relative">
              <button
                type="button"
                className={`nav-editorial-link inline-flex items-center gap-1.5 ${
                  solutionsOpen || solutionsCurrent ? "nav-editorial-link--active" : ""
                } ${solutionsOpen ? "nav-editorial-link--accent" : ""}`}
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
                  className={`nav-editorial-link ${isCurrent(link.href) ? "nav-editorial-link--active" : ""}`}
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
            whileHover={reduced ? undefined : { x: 2 }}
            transition={{ duration: 0.22 }}
          >
            <Link href={bookCallHref} className="nav-cta-editorial">
              Book a Call
            </Link>
          </motion.div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center text-light-cream transition-colors hover:text-accent md:hidden"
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
            className="fixed inset-0 z-40 bg-background/97 backdrop-blur-sm md:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex h-full flex-col overflow-y-auto px-6 pt-24 pb-12">
              <ul className="flex flex-col gap-6">
                <motion.li
                  initial={reduced ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0, duration: 0.25 }}
                >
                  <Link
                    href="/work"
                    className="font-display text-[1.65rem] font-semibold tracking-tight text-light-cream"
                    aria-current={isCurrent("/work") ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    Work
                  </Link>
                </motion.li>

                <motion.li
                  initial={reduced ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04, duration: 0.25 }}
                >
                  <Link
                    href="/products"
                    className="font-display text-[1.65rem] font-semibold tracking-tight text-light-cream"
                    aria-current={productsCurrent ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    Products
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
                      className="font-display text-[1.65rem] font-semibold tracking-tight text-light-cream"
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
                className="nav-cta-editorial mt-10 inline-flex text-base"
                onClick={() => setOpen(false)}
              >
                Book a Call
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}