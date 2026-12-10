import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function BlogPostEndCta() {
  return (
    <Reveal delay={0.12} className="mt-14">
      <aside className="glass-card rounded-2xl p-6 sm:p-8">
        <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-orange-400 uppercase">
          AI-native delivery
        </p>
        <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-light-cream sm:text-2xl">
          Planning your next site or app?
        </h2>
        <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-zinc-400">
          Share scope and timeline — we reply with a clear roadmap, quote, and
          AI-native build plan tailored to your business.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button projectQualifier className="w-full sm:w-auto">
            Start a Project
          </Button>
          <Button href="/contact" variant="secondary" className="w-full sm:w-auto">
            Send an enquiry
          </Button>
        </div>
      </aside>
    </Reveal>
  );
}