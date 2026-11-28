import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/PageHero";
import { ServiceDetailContent } from "@/components/ServiceDetailContent";
import { WebsiteDevelopmentServiceContent } from "@/components/WebsiteDevelopmentServiceContent";
import { getCoreServiceBySlug } from "@/lib/data";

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
            { label: service.title, href: `/services/${service.slug}` },
          ]}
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