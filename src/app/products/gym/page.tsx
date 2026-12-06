import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { getProductBySlug, productAvailabilityLabels } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";
import { bookCallHref } from "@/lib/navigation";

const gymProduct = getProductBySlug("gym");

export const metadata: Metadata = pageMetadata(
  "Valtrex Gym",
  "Valtrex Gym — gym management software from Valtrex Studios. Built for gym operators; application in development.",
  "/products/gym",
);

export default function ValtrexGymProductPage() {
  if (!gymProduct?.externalUrl) {
    notFound();
  }

  const statusLabel = productAvailabilityLabels[gymProduct.availability];
  const appUrl = gymProduct.externalUrl;

  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero
          eyebrow="Valtrex Gym"
          title="Gym management, built for operators."
          description={gymProduct.description}
        />
        <section className="section-pad border-b border-border pt-0">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <p className="eyebrow text-[0.625rem]">Status</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-light-cream">
                <span className="font-medium">{statusLabel}.</span>{" "}
                We are actively building Valtrex Gym as a standalone product with
                isolated tenant data and staff permissions. Public availability
                will be announced here when deployment is verified — we are not
                claiming a live production launch yet.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-10 rounded-sm border border-border bg-surface/20 p-6 sm:p-8">
                <p className="eyebrow text-[0.625rem]">Intended application URL</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  When the app is deployed, sign-in and gym operations will live at:
                </p>
                <p className="mt-3 font-mono text-sm text-light-cream/90 break-all">
                  {appUrl.replace(/^https:\/\//, "")}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={appUrl} external variant="primary">
                    Open app URL
                  </Button>
                  <Button href={bookCallHref} variant="secondary">
                    Request early access
                  </Button>
                </div>
                <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">
                  If the link does not load, the environment may not be deployed yet.
                  Use the contact form to reach the team in the meantime.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-10 text-[0.9375rem] text-muted">
                <Link href="/products" className="text-light-cream hover:text-accent">
                  ← All products
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}