import type { Metadata } from "next";
import { Suspense } from "react";
import {
  coreServices,
  getCoreServiceBySlug,
} from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/layout/PageShell";
import { ServiceDetailFallback } from "@/components/ServiceDetailFallback";
import { ServiceDetailPageContent } from "./ServiceDetailPageContent";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return coreServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getCoreServiceBySlug(slug);
  if (!service) {
    return pageMetadata("Service", "Valtrex Studios services.", "/services");
  }
  return pageMetadata(
    service.title,
    service.metaDescription,
    `/services/${service.slug}`,
  );
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense
      fallback={
        <PageShell>
          <main>
            <ServiceDetailFallback />
          </main>
        </PageShell>
      }
    >
      <ServiceDetailPageContent params={params} />
    </Suspense>
  );
}