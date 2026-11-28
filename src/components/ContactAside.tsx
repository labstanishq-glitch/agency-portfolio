import Link from "next/link";
import { site, isInstagramConfigured, isWhatsAppConfigured } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function ContactAside() {
  return (
    <aside className="surface-panel p-6 sm:p-8">
      <p className="eyebrow text-[0.625rem]">Connect</p>
      <h2 className="mt-4 font-display text-xl font-semibold text-light-cream">
        Prefer a direct conversation?
      </h2>
      <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
        Share your project through the enquiry form, or reach us on the channels
        below. We&apos;ll respond with clear next steps — no package pricing
        listed online; scope is discussed with you directly.
      </p>
      <ul className="mt-6 space-y-3 text-[0.875rem]">
        <li>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex text-light-cream/90 transition-colors hover:text-accent"
          >
            {site.email}
          </a>
        </li>
        <li>
          <a
            href={site.phoneTel}
            className="inline-flex text-light-cream/90 transition-colors hover:text-accent"
          >
            {site.phone}
          </a>
        </li>
        {isWhatsAppConfigured() ? (
          <li>
            <Button href={site.whatsapp} external variant="primary" className="w-full sm:w-auto">
              Message on WhatsApp
            </Button>
          </li>
        ) : null}
        {isInstagramConfigured() ? (
          <li>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-light-cream/90 transition-colors hover:text-accent"
            >
              Instagram →
            </a>
          </li>
        ) : null}
      </ul>
      <p className="mt-8 text-[0.8125rem] leading-relaxed text-muted/90">
        Explore our{" "}
        <Link href="/services" className="text-light-cream/90 hover:text-accent">
          services
        </Link>
        ,{" "}
        <Link href="/work" className="text-light-cream/90 hover:text-accent">
          work
        </Link>
        , or{" "}
        <Link href="/faq" className="text-light-cream/90 hover:text-accent">
          FAQ
        </Link>
        .
      </p>
    </aside>
  );
}