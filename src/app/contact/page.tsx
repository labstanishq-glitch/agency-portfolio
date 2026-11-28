import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";
import { ContactAside } from "@/components/ContactAside";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { contactPageGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Contact Valtrex Studios about websites, web apps, SEO or maintenance. Send an enquiry — we discuss scope and pricing directly.",
  "/contact",
);

export default function ContactPage() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={contactPageGraph()} />
        <PageHero
          eyebrow="Contact"
          title="Let's build something worth talking about."
          description="Tell us what you are building, improving or maintaining. We will respond with clear next steps and discuss investment once we understand your scope."
        />
        <section
          id="enquire"
          className="section-pad scroll-mt-24 border-b border-border pt-0"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
              <Reveal>
                <h2 className="sr-only">Enquiry form</h2>
                <BookingForm />
              </Reveal>
              <Reveal delay={0.06}>
                <ContactAside />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}