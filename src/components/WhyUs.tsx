import { Reveal } from "@/components/motion/Reveal";
import { PrinciplesList } from "@/components/PrinciplesList";

export function WhyUs() {
  return (
    <section className="section-quiet border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="eyebrow mb-4">Why Valtrex</p>
          <h2 className="section-title max-w-2xl tracking-tight text-pretty">
            One team. One point of contact.{" "}
            <span className="text-zinc-300">
              You talk to the people shipping the work.
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base">
            No handoffs through account layers — senior builders stay on your
            thread from kickoff to launch.
          </p>
        </Reveal>
        <div className="mt-12 sm:mt-14">
          <PrinciplesList />
        </div>
      </div>
    </section>
  );
}
