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
  "Website development, app development, web apps, SEO, and website maintenance from Valtrex Studios.",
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
          title="Digital work, built with focus."
          description="Five ways we help businesses ship and grow online — from websites and apps to SEO and maintenance. Explore each service or contact us to discuss scope."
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
                Need something adjacent — automation, custom software or a larger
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