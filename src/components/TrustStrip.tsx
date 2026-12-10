import { Reveal } from "@/components/motion/Reveal";

export function TrustStrip() {
  return (
    <section className="section-quiet border-y border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="glass-card max-w-3xl rounded-xl border-l-2 border-l-orange-500/80 p-6 pl-6 sm:p-8 sm:pl-8">
            <p className="section-title tracking-tight text-pretty">
              AI-native builds for Pattam Café and Calitribe.
            </p>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base">
              Production websites and growth systems with automation-ready
              foundations—enquiries, bookings, and discovery that keep working
              after launch.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}