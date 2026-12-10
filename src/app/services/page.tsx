import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { CoreServiceCard } from "@/components/CoreServiceCard";
import { LuxuryQualifierCta } from "@/components/LuxuryQualifierCta";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { appDevelopmentService, coreServices } from "@/lib/data";
import { servicesIndexGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Services",
  "AI-native websites, smart e-commerce, custom web apps, SEO automation, managed hosting, and mobile apps from Valtrex Studios.",
  "/services",
);

const servicesOnPage = [
  coreServices[0],
  appDevelopmentService,
  ...coreServices.slice(1),
];

const capabilityPills = [
  "AI lead agents",
  "Workflow automation",
  "Edge hosting",
  "Custom CRM",
  "E-commerce",
  "SEO systems",
] as const;

export default function ServicesPage() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={servicesIndexGraph(servicesOnPage)} />
        <PageHero
          eyebrow="Services"
          title="AI-native builds, shipped faster."
          description="High-converting websites, smart stores, custom software, SEO automation, managed hosting, and mobile apps — each scoped with your goals and timeline."
        />
        <section className="section-pad border-b border-white/[0.08] pt-0">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <ul className="flex flex-wrap gap-2">
                {capabilityPills.map((pill) => (
                  <li
                    key={pill}
                    className="rounded-full border border-white/10 bg-zinc-900/50 px-3 py-1.5 text-[0.8125rem] font-medium text-zinc-300 backdrop-blur-sm"
                  >
                    {pill}
                  </li>
                ))}
              </ul>
            </Reveal>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {servicesOnPage.map((service, index) => (
                <li key={service.slug} className="h-full">
                  <Reveal delay={index * 0.04} className="h-full">
                    <CoreServiceCard service={service} />
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal delay={0.15}>
              <p className="mt-12 text-[0.9375rem] text-zinc-400">
                Need AI agents, workflow automation, or a larger multi-surface
                build?{" "}
                <Link href="/contact" className="text-light-cream hover:text-orange-400">
                  Start a conversation
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </section>
        <section className="section-quiet">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <LuxuryQualifierCta
              title="Ready to scope your build?"
              description="Tell us what you need — websites, apps, or full AI-native systems. We reply with deliverables and investment after a short qualifier."
            />
          </div>
        </section>
      </main>
    </PageShell>
  );
}