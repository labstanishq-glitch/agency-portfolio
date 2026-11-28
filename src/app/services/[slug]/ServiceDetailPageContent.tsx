import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { ServiceDetailContent } from "@/components/ServiceDetailContent";
import { WebsiteDevelopmentServiceContent } from "@/components/WebsiteDevelopmentServiceContent";
import { getCoreServiceBySlug } from "@/lib/data";
import { servicePageGraph } from "@/lib/jsonLd";

type ServiceDetailPageContentProps = {
  params: Promise<{ slug: string }>;
};

export async function ServiceDetailPageContent({
  params,
}: ServiceDetailPageContentProps) {
  const { slug } = await params;
  const service = getCoreServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const path = `/services/${service.slug}`;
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
        {slug === "website-development" ? (
          <WebsiteDevelopmentServiceContent service={service} />
        ) : (
          <ServiceDetailContent service={service} />
        )}
      </main>
    </PageShell>
  );
}