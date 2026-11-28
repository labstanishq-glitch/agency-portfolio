import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { AppDevelopmentServiceContent } from "@/components/AppDevelopmentServiceContent";
import { appDevelopmentService } from "@/lib/data";
import { servicePageGraph } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  appDevelopmentService.title,
  appDevelopmentService.metaDescription,
  "/services/app-development",
);

export default function AppDevelopmentPage() {
  const service = appDevelopmentService;
  const path = "/services/app-development";
  const breadcrumb = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title, href: path },
  ];

  return (
    <PageShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <JsonLd data={servicePageGraph(service, path, breadcrumb)} />
        <PageHero
          eyebrow="Service"
          title={service.title}
          description={service.summary}
          breadcrumb={breadcrumb}
        />
        <AppDevelopmentServiceContent service={service} />
      </main>
    </PageShell>
  );
}