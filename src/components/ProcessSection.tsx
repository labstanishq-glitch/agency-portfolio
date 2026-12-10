import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessList } from "@/components/ProcessList";

export function ProcessSection() {
  return (
    <section className="section-quiet border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How we ship"
            title="From idea to launch"
            subtitle="A focused four-step rhythm — discovery through launch — with AI-native tooling at every stage."
            className="mb-10 sm:mb-14"
          />
        </Reveal>
        <ProcessList />
      </div>
    </section>
  );
}
