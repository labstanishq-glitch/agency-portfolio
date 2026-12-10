import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/motion/Reveal";
import { SurfacePanel } from "@/components/ui/SurfacePanel";
import { site } from "@/lib/data";

const contactOptionClass =
  "inline-flex text-[0.875rem] text-light-cream/90 transition-colors hover:text-accent";

export function BookCallSection() {
  return (
    <section id="book" className="section-feature scroll-mt-24 border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SurfacePanel className="p-6 sm:p-10 lg:p-12">
          <Reveal>
            <div className="mb-10 max-w-2xl sm:mb-12">
              <p className="eyebrow mb-4">Book a call</p>
              <h2 className="section-title">
                Share what you&apos;re building
              </h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                New build, redesign, app, or SEO and maintenance. The first call
                is a fit check: goals, timeline and who signs off decisions.
              </p>
              <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
                <li>
                  <a href={`mailto:${site.email}`} className={contactOptionClass}>
                    Email — {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.phoneTel} className={contactOptionClass}>
                    Phone — {site.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactOptionClass}
                  >
                    WhatsApp Business →
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <BookingForm />
          </Reveal>
        </SurfacePanel>
      </div>
    </section>
  );
}
