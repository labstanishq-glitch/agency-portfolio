import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/TextLink";

export function AboutSection() {
  return (
    <section id="about" className="section-quiet scroll-mt-24 border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow mb-4">About</p>
              <h2 className="section-title">
                Small team.
                <br />
                Big execution.
              </h2>
            </div>
            <div className="border-l border-border pl-6 lg:pl-8">
              <p className="reading-width text-[0.9375rem] leading-[1.65] text-muted sm:text-base">
                We work with ambitious businesses to turn ideas into polished
                digital products, websites and automation systems — with direct
                access to the people doing the work.
              </p>
              <TextLink href="#book" className="mt-6">
                Book a discovery call →
              </TextLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
