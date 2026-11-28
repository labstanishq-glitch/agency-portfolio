import type { CoreService } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { WebsiteTypeSelector } from "@/components/WebsiteTypeSelector";

type WebsiteDevelopmentServiceContentProps = {
  service: CoreService;
};

export function WebsiteDevelopmentServiceContent({
  service,
}: WebsiteDevelopmentServiceContentProps) {
  return (
    <ServiceDetailTemplate service={service}>
      <Reveal delay={0.05}>
        <WebsiteTypeSelector />
      </Reveal>
    </ServiceDetailTemplate>
  );
}
