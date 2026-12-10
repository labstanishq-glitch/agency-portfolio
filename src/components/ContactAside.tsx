import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { site, isInstagramConfigured, isWhatsAppConfigured } from "@/lib/data";
import { Button } from "@/components/ui/Button";

const channelCardClass =
  "glass-card flex items-start gap-3 rounded-xl p-4 transition-all duration-300 hover:border-orange-500/40 sm:p-5";

export function ContactAside() {
  return (
    <aside className="space-y-4">
      <div className="surface-panel rounded-2xl p-6 sm:p-8">
        <p className="eyebrow text-[0.625rem]">Connect</p>
        <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-light-cream">
          Prefer a direct conversation?
        </h2>
        <p className="mt-3 text-[0.875rem] leading-relaxed text-zinc-400">
          Share your project through the enquiry form, or reach us on the channels
          below. We&apos;ll respond with clear next steps — scope is discussed
          with you directly.
        </p>
      </div>
      <ul className="grid gap-3">
        <li>
          <a href={`mailto:${site.email}`} className={channelCardClass}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-orange-500/20 bg-orange-500/10 text-orange-400">
              <Mail className="h-4 w-4" aria-hidden />
            </span>
            <span>
              <span className="block text-[0.6875rem] font-medium tracking-[0.12em] text-zinc-500 uppercase">
                Email
              </span>
              <span className="mt-1 block text-sm font-medium text-light-cream">
                {site.email}
              </span>
            </span>
          </a>
        </li>
        <li>
          <a href={site.phoneTel} className={channelCardClass}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-orange-500/20 bg-orange-500/10 text-orange-400">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <span>
              <span className="block text-[0.6875rem] font-medium tracking-[0.12em] text-zinc-500 uppercase">
                Phone
              </span>
              <span className="mt-1 block text-sm font-medium text-light-cream">
                {site.phone}
              </span>
            </span>
          </a>
        </li>
        {isWhatsAppConfigured() ? (
          <li>
            <div className="glass-card rounded-xl p-4 sm:p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-orange-500/20 bg-orange-500/10 text-orange-400">
                <MessageCircle className="h-4 w-4" aria-hidden />
              </span>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-zinc-400">
                Fastest for quick scope questions and file shares.
              </p>
              <Button
                href={site.whatsapp}
                external
                variant="primary"
                className="mt-4 w-full sm:w-auto"
              >
                Message on WhatsApp
              </Button>
            </div>
          </li>
        ) : null}
      </ul>
      <p className="text-[0.8125rem] leading-relaxed text-zinc-500">
        Explore our{" "}
        <Link href="/services" className="text-zinc-300 hover:text-orange-400">
          services
        </Link>
        ,{" "}
        <Link href="/work" className="text-zinc-300 hover:text-orange-400">
          work
        </Link>
        , or{" "}
        <Link href="/faq" className="text-zinc-300 hover:text-orange-400">
          FAQ
        </Link>
        .
        {isInstagramConfigured() ? (
          <>
            {" "}
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-orange-400"
            >
              Instagram →
            </a>
          </>
        ) : null}
      </p>
    </aside>
  );
}