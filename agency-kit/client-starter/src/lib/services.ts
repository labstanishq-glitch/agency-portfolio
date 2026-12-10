import type { LucideIcon } from "lucide-react";
import { Globe, LayoutGrid, MessageCircle, ShoppingBag } from "lucide-react";

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: ServiceItem[] = [
  {
    title: "Business Website",
    description:
      "Mobile-first marketing site with clear CTAs and enquiry capture.",
    icon: Globe,
  },
  {
    title: "E-Commerce",
    description: "Product catalogue and checkout tailored to your catalog.",
    icon: ShoppingBag,
  },
  {
    title: "Custom Web App",
    description: "Dashboards, portals, and tools for daily operations.",
    icon: LayoutGrid,
  },
  {
    title: "Support & Growth",
    description: "Updates, automation, and ongoing optimization.",
    icon: MessageCircle,
  },
];