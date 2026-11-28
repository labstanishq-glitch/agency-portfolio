import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessList } from "@/components/ProcessList";

export function ProcessSection() {
  return (
    <section className="section-quiet border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading title="From idea to launch" className="mb-10 sm:mb-14" />
        </Reveal>
        <ProcessList />
      </div>
    </section>
  );
}
