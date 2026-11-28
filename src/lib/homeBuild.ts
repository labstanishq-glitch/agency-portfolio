import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Globe,
  LayoutTemplate,
  Layers,
  ShoppingBag,
  Smartphone,
  TabletSmartphone,
  Users,
  Briefcase,
} from "lucide-react";

export type HomeBuildItem = {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export const homeWebBuildItems: HomeBuildItem[] = [
  {
    number: "01",
    title: "Landing Pages",
    description:
      "Focused pages for a product, service, campaign or offer, built to turn visitors into enquiries.",
    href: "/services/website-development",
    icon: LayoutTemplate,
  },
  {
    number: "02",
    title: "Standard Websites",
    description:
      "Professional websites for individuals, creators and small projects.",
    href: "/services/website-development",
    icon: Globe,
  },
  {
    number: "03",
    title: "Business Websites",
    description:
      "Complete business websites to showcase services, build credibility and generate enquiries.",
    href: "/services/website-development",
    icon: Building2,
  },
  {
    number: "04",
    title: "E-commerce Websites",
    description:
      "Online stores where customers can browse products, add to cart and purchase online.",
    href: "/services/website-development",
    icon: ShoppingBag,
  },
];

export const homeAppBuildItems: HomeBuildItem[] = [
  {
    number: "01",
    title: "Android Apps",
    description:
      "Custom applications designed for Android phones and tablets.",
    href: "/services/app-development",
    icon: Smartphone,
  },
  {
    number: "02",
    title: "iOS Apps",
    description:
      "Modern mobile applications designed for Apple's ecosystem.",
    href: "/services/app-development",
    icon: TabletSmartphone,
  },
  {
    number: "03",
    title: "Business Apps",
    description:
      "Applications for business operations, teams, workflows and dashboards.",
    href: "/services/app-development",
    icon: Briefcase,
  },
  {
    number: "04",
    title: "Customer Apps",
    description:
      "Customer-facing applications for accounts, bookings, orders and services.",
    href: "/services/app-development",
    icon: Users,
  },
  {
    number: "05",
    title: "Cross-Platform Apps",
    description:
      "Applications built to work across Android and iOS using a shared development approach.",
    href: "/services/app-development",
    icon: Layers,
  },
];

export type HomeBuildMode = "web" | "app";

export const homeBuildModes: { id: HomeBuildMode; label: string }[] = [
  { id: "web", label: "Web Development" },
  { id: "app", label: "App Development" },
];