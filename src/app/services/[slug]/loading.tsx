import { PageShell } from "@/components/layout/PageShell";
import { ServiceDetailFallback } from "@/components/ServiceDetailFallback";

export default function ServiceSlugLoading() {
  return (
    <PageShell>
      <main>
        <ServiceDetailFallback />
      </main>
    </PageShell>
  );
}