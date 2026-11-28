import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessList } from "@/components/ProcessList";
import { PrinciplesList } from "@/components/PrinciplesList";
import { TextLink } from "@/components/ui/TextLink";
import { EntityFacts } from "@/components/EntityFacts";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/data";
import { aboutPageGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";
import { bookCallHref } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata(
  "About",
  "Valtrex Studios is a focused digital team building websites, apps and growth systems with direct communication and craft.",
  "/about",
);

export default function AboutPage() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={aboutPageGraph()} />
        <PageHero
          eyebrow="About"
          title="Small team. Big execution."
          description="We work with ambitious businesses to turn ideas into polished digital products. You get direct access to the people doing the work."
          showTagline
          showLogo
        />
        <EntityFacts />
        <section className="section-pad border-b border-border pt-0">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                <p className="reading-width text-[0.9375rem] leading-[1.65] text-muted sm:text-base">
                  {site.name} partners with businesses that need clarity — in
                  design, in technology and in how a digital presence supports
                  real operations. We keep teams lean so decisions stay fast and
                  communication stays direct.
                </p>
                <p className="reading-width text-[0.9375rem] leading-[1.65] text-muted sm:text-base">
                  Your Vision. Our Code. is how we work: understand what you are
                  building, then ship thoughtfully with maintainable systems and
                  room to iterate.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-quiet border-b border-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <h2 className="section-title">How we work</h2>
            </Reveal>
            <div className="mt-10 sm:mt-14">
              <ProcessList />
            </div>
          </div>
        </section>

        <section className="section-quiet">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <h2 className="section-title">Principles</h2>
            </Reveal>
            <div className="mt-10 sm:mt-14">
              <PrinciplesList />
            </div>
            <TextLink href={bookCallHref} className="mt-10">
              Start a conversation →
            </TextLink>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
