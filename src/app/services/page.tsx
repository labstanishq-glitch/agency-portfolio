import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { CoreServiceCard } from "@/components/CoreServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { appDevelopmentService, coreServices } from "@/lib/data";
import { servicesIndexGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";
import { bookCallHref } from "@/lib/navigation";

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

export default function ServicesPage() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={servicesIndexGraph(servicesOnPage)} />
        <PageHero
          eyebrow="Services"
          title="AI-native builds, shipped faster."
          description="High-converting websites, smart stores, custom software, SEO automation, managed hosting, and mobile apps — each scoped with your goals and timeline. Open a service page, then start your AI project when you are ready."
        />
        <section className="section-pad border-b border-border pt-0">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ul className="grid gap-5 sm:grid-cols-2">
              {servicesOnPage.map((service) => (
                <li key={service.slug} className="h-full">
                  <CoreServiceCard service={service} />
                </li>
              ))}
            </ul>
            <Reveal delay={0.15}>
              <p className="mt-12 text-[0.9375rem] text-muted">
                Need AI agents, workflow automation, or a larger multi-surface
                build?{" "}
                <Link href={bookCallHref} className="text-light-cream hover:text-accent">
                  Start a conversation
                </Link>{" "}
                and we will advise on fit.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}