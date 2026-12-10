import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/data";
import { bookCallHref } from "@/lib/navigation";

export function FinalCta() {
  return (
    <section className="section-quiet border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl bg-accent px-6 py-14 text-center shadow-[0_24px_64px_rgba(249,115,22,0.28)] sm:px-12 sm:py-16 lg:py-20">
            <h2 className="font-[family-name:var(--font-syne)] text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-background">
              Planning a site or app?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-background/85 sm:text-base">
              Share the project. We reply with scope, timeline and clear next steps.
            </p>
            <Reveal delay={0.1} className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button
                href={bookCallHref}
                className="w-full min-h-11 bg-background text-light-cream hover:bg-background/90 hover:translate-y-px sm:w-auto"
              >
                Book a discovery call
              </Button>
              <Button
                href={site.whatsapp}
                external
                variant="secondary"
                className="w-full min-h-11 border border-background/35 bg-background/10 text-background hover:border-background/55 hover:bg-background/18 sm:w-auto"
              >
                WhatsApp Us
              </Button>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}