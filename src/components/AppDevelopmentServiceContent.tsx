import type { CoreService } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { AppCategorySelector } from "@/components/AppCategorySelector";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

type AppDevelopmentServiceContentProps = {
  service: CoreService;
};

export function AppDevelopmentServiceContent({
  service,
}: AppDevelopmentServiceContentProps) {
  return (
    <ServiceDetailTemplate service={service}>
      <Reveal delay={0.05}>
        <AppCategorySelector />
      </Reveal>
    </ServiceDetailTemplate>
  );
}
