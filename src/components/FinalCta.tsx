import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SurfacePanel } from "@/components/ui/SurfacePanel";

export function FinalCta() {
  return (
    <section className="section-quiet border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SurfacePanel className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14">
            <h2 className="section-title">Your next digital project starts here.</h2>
            <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              One conversation to understand the scope. No pressure, no generic
              pitch deck.
            </p>
            <div className="mt-9">
              <Button href="#book">Book a Call</Button>
            </div>
          </SurfacePanel>
        </Reveal>
      </div>
    </section>
  );
}
