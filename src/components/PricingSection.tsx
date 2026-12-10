import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfacePanel } from "@/components/ui/SurfacePanel";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function PricingSection() {
  return (
    <section id="discuss" className="section-feature scroll-mt-24 border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SurfacePanel className="rounded-2xl p-8 sm:p-10 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:p-12">
            <SectionHeading
              title="Tell us the scope"
              subtitle="We quote after a short conversation. You get deliverables, timeline and investment — not a one-size package grid."
              className="mb-0 lg:max-w-xl"
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Button href="#book" className="w-full sm:w-auto">
                Book a discovery call
              </Button>
              <Button
                variant="secondary"
                className="w-full sm:w-auto"
                projectQualifier
              >
                Get a Quote
              </Button>
            </div>
          </SurfacePanel>
        </Reveal>
      </div>
    </section>
  );
}
