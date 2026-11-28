import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { AppDevelopmentServiceContent } from "@/components/AppDevelopmentServiceContent";
import { appDevelopmentService } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  appDevelopmentService.title,
  appDevelopmentService.metaDescription,
  "/services/app-development",
);

export default function AppDevelopmentPage() {
  const service = appDevelopmentService;

  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero
          eyebrow="Service"
          title={service.title}
          description={service.summary}
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title, href: "/services/app-development" },
          ]}
        />
        <AppDevelopmentServiceContent service={service} />
      </main>
    </PageShell>
  );
}