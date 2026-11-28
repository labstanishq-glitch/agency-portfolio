import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/motion/Reveal";
import { SurfacePanel } from "@/components/ui/SurfacePanel";

export function BookCallSection() {
  return (
    <section id="book" className="section-feature scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SurfacePanel className="p-6 sm:p-10 lg:p-12">
          <Reveal>
            <div className="mb-10 max-w-2xl sm:mb-12">
              <p className="eyebrow mb-4">Book a call</p>
              <h2 className="section-title">
                Let&apos;s build something worth talking about.
              </h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                Tell us what you&apos;re building, what you&apos;re trying to
                improve, or where your business is getting stuck.
              </p>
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
