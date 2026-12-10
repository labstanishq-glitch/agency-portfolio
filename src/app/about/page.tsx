import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessList } from "@/components/ProcessList";
import { PrinciplesList } from "@/components/PrinciplesList";
import { LuxuryQualifierCta } from "@/components/LuxuryQualifierCta";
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
        <section className="section-pad border-b border-white/[0.08] pt-0">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <StudioPositioningGrid />
            </Reveal>
          </div>
        </section>

        <section className="section-quiet border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <h2 className="section-title tracking-tight">How we work</h2>
            </Reveal>
            <div className="mt-10 sm:mt-14">
              <ProcessList />
            </div>
          </div>
        </section>

        <section className="section-quiet border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <h2 className="section-title tracking-tight">Principles</h2>
              <p className="mt-4 max-w-xl text-[0.9375rem] text-zinc-400">
                The values that shape every engagement — from discovery to launch.
              </p>
            </Reveal>
            <div className="mt-10 sm:mt-14">
              <PrinciplesList />
            </div>
            <TextLink href={bookCallHref} className="mt-10">
              Start a conversation →
            </TextLink>
          </div>
        </section>

        <section className="section-quiet">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <LuxuryQualifierCta
              title="Work with the team shipping your build"
              description="Open the project qualifier — we reply with roadmap, timeline, and quote on your terms."
            />
          </div>
        </section>
      </main>
    </PageShell>
  );
}

function StudioPositioningGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
      <article className="glass-card rounded-2xl p-6 sm:p-8">
        <p className="text-[0.6875rem] font-medium tracking-[0.12em] text-orange-400 uppercase">
          Studio positioning
        </p>
        <p className="reading-width mt-4 text-[0.9375rem] leading-[1.65] text-zinc-400 sm:text-base">
          {site.name} partners with businesses that need clarity — in design, in
          technology and in how a digital presence supports real operations. We
          keep teams lean so decisions stay fast and communication stays direct.
        </p>
      </article>
      <article className="glass-card rounded-2xl p-6 sm:p-8">
        <p className="text-[0.6875rem] font-medium tracking-[0.12em] text-orange-400 uppercase">
          How we partner
        </p>
        <p className="reading-width mt-4 text-[0.9375rem] leading-[1.65] text-zinc-400 sm:text-base">
          Your Vision. Our Code. is how we work: understand what you are building,
          then ship thoughtfully with maintainable systems, AI-native automation,
          and room to iterate.
        </p>
      </article>
    </div>
  );
}