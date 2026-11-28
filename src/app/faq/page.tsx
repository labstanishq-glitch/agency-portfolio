import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { faqItems } from "@/lib/data";
import { faqPageGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";
import { bookCallHref } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata(
  "FAQ",
  "Answers about Valtrex Studios services, timelines, mobile-friendly websites, redesigns, maintenance and project pricing.",
  "/faq",
);

export default function FaqPage() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={faqPageGraph(faqItems)} />
        <PageHero
          eyebrow="FAQ"
          title="Common questions"
          description="Straightforward answers about how we work, what we offer and how to get started."
        />
        <section className="section-pad border-b border-border pt-0">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <FaqAccordion items={faqItems} />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-10 text-[0.9375rem] text-muted">
                Still unsure?{" "}
                <Link href="/services" className="text-light-cream hover:text-accent">
                  View services
                </Link>{" "}
                or{" "}
                <Link href={bookCallHref} className="text-light-cream hover:text-accent">
                  contact us
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}