import Link from "next/link";
import { isInstagramConfigured, isWhatsAppConfigured, site } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";
import { bookCallHref, footerNavLinks } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo size="sm" />
            <p className="brand-tagline mt-3 sm:mt-3.5">
              {site.tagline.replace(" Our Code.", "")}{" "}
              <span className="text-accent">Our Code.</span>
            </p>
            <p className="mt-4 max-w-sm text-[0.875rem] leading-relaxed text-muted">
              Digital products, websites and automation for businesses that
              want clarity, craft and systems that actually work.
            </p>
          </div>
          <div className="lg:col-span-3">
            <p className="eyebrow text-[0.625rem]">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {footerNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.875rem] text-light-cream/85 transition-colors duration-200 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Link
                href={bookCallHref}
                className="text-[0.875rem] font-medium text-accent transition-colors hover:text-accent-hover"
              >
                Book a discovery call
              </Link>
            </p>
          </div>
          <div className="lg:col-span-4">
            <p className="eyebrow text-[0.625rem]">Connect</p>
            <ul className="mt-4 space-y-2.5 text-[0.875rem]">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-light-cream/85 transition-colors duration-200 hover:text-accent"
                >
                  {site.email}
                </a>
              </li>
              {isInstagramConfigured() ? (
                <li>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light-cream/85 transition-colors duration-200 hover:text-accent"
                  >
                    Instagram
                  </a>
                </li>
              ) : null}
              {isWhatsAppConfigured() ? (
                <li>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light-cream/85 transition-colors duration-200 hover:text-accent"
                  >
                    WhatsApp
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-border pt-6 text-xs text-muted/90">
          © {site.year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
