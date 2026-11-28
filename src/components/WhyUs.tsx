import { Reveal } from "@/components/motion/Reveal";
import { PrinciplesList } from "@/components/PrinciplesList";

export function WhyUs() {
  return (
    <section className="section-quiet border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="section-title max-w-2xl text-pretty">
            One team. One point of contact.{" "}
            <span className="text-cream">You talk to the people shipping the work.</span>
          </h2>
        </Reveal>
        <div className="mt-12 sm:mt-14">
          <PrinciplesList />
        </div>
      </div>
    </section>
  );
}
