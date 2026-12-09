import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Cloud,
  LayoutDashboard,
  ShoppingBag,
} from "lucide-react";

export type HomeBuildItem = {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export const homeAiServiceItems: HomeBuildItem[] = [
  {
    number: "01",
    title: "AI-Powered Business Websites",
    description:
      "High-converting Next.js websites with built-in 24/7 AI lead capture and SEO automation.",
    href: "/services/website-development",
    icon: Bot,
  },
  {
    number: "02",
    title: "Smart E-Commerce Stores",
    description:
      "Custom online stores with AI product recommendations, smart search, and automated cart recovery.",
    href: "/services/website-development",
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "Custom Web Apps & Software",
    description:
      "Full-stack dashboards, SaaS MVPs, and internal tools powered by AI workflows and data insights.",
    href: "/services/web-apps",
    icon: LayoutDashboard,
  },
  {
    number: "04",
    title: "Managed Cloud Hosting & AIOps",
    description:
      "High-speed managed hosting with automated uptime monitoring, security, and continuous optimization.",
    href: "/services/maintenance",
    icon: Cloud,
  },
];