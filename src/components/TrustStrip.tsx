import { Reveal } from "@/components/motion/Reveal";

export function TrustStrip() {
  return (
    <section className="section-quiet border-y border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl border-l-2 border-accent pl-5 sm:pl-6">
            <p className="section-title text-pretty">
              We don&apos;t just build websites.
            </p>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
              We design and build digital experiences, software and automation
              systems that help businesses operate and grow.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
