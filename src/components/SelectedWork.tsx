import { getHomeFeaturedProjects } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { SelectedWorkCard } from "@/components/SelectedWorkCard";
import { TextLink } from "@/components/ui/TextLink";

export function SelectedWork() {
  const featured = getHomeFeaturedProjects();

  return (
    <section
      id="work"
      className="section-feature relative scroll-mt-24 overflow-hidden border-t border-white/[0.08]"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        aria-hidden="true"
      >
        <div className="absolute right-[-10%] top-[15%] h-[min(55vw,480px)] w-[min(55vw,480px)] rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.06)_0%,transparent_72%)]" />
        <div className="absolute left-[-8%] bottom-[10%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,109,31,0.04)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mx-auto max-w-2xl text-center">
          <Reveal delay={0}>
            <p className="eyebrow mb-4">Our Work</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="section-title text-pretty">Selected Work.</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-[1.68] text-muted text-pretty sm:mt-6 sm:text-base">
              Pattam Café and Calitribe: responsive sites built for hospitality
              and fitness, with case studies on how we approached each launch.
            </p>
          </Reveal>
        </header>

        {featured.length > 0 ? (
          <ul className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6">
            {featured.map((project) => (
              <li key={project.number} className="h-full">
                <SelectedWorkCard project={project} layout="split" />
              </li>
            ))}
          </ul>
        ) : (
          <Reveal delay={0.1}>
            <p className="mt-12 text-center text-[0.9375rem] leading-relaxed text-muted">
              More work coming soon.
            </p>
          </Reveal>
        )}

        <Reveal delay={0.2}>
          <p className="mt-10 text-center sm:mt-12">
            <TextLink href="/work">View all work →</TextLink>
          </p>
        </Reveal>
      </div>
    </section>
  );
}