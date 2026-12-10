import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy",
  "How Valtrex Studios collects, uses and protects information you share through our website and contact forms.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero
          eyebrow="Legal"
          title="Privacy policy"
          description="We keep this straightforward: what we collect, why we use it, and how to reach us with questions."
        />
        <section className="section-pad border-b border-white/[0.08] pt-0">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <div className="editorial-prose glass-card reading-width space-y-8 rounded-2xl p-6 text-[0.9375rem] leading-relaxed text-zinc-400 sm:p-8 sm:text-base">
                <p>
                  This policy describes how {site.name} ({siteOriginLabel()})
                  handles information when you use our website or contact us.
                  Last updated: {site.year}.
                </p>

                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-light-cream">
                    Information we collect
                  </h2>
                  <p className="mt-3">
                    When you submit our contact or quote forms, we may collect
                    your name, email, phone or WhatsApp number, company name,
                    project details and how you prefer to be contacted. We also
                    receive standard technical data such as browser type and
                    pages visited through normal server and analytics logs when
                    those tools are enabled.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-light-cream">
                    How we use it
                  </h2>
                  <p className="mt-3">
                    We use your information to respond to enquiries, scope
                    projects, provide services you request and improve our
                    website. We do not sell your personal information.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-light-cream">
                    Retention and security
                  </h2>
                  <p className="mt-3">
                    We retain enquiry data only as long as needed for business
                    correspondence and legal obligations. We use reasonable
                    technical and organisational measures to protect data, but no
                    online transmission is completely secure.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-light-cream">
                    Your rights and contact
                  </h2>
                  <p className="mt-3">
                    You may ask us to access, correct or delete information we
                    hold about you by emailing{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="text-light-cream hover:text-accent"
                    >
                      {site.email}
                    </a>
                    . For other questions about this policy, use the same
                    address or our{" "}
                    <Link href="/contact" className="text-light-cream hover:text-accent">
                      contact page
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}

function siteOriginLabel() {
  return "valtrexstudios.com";
}