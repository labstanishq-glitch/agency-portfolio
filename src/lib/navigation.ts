import { appDevelopmentCategories, websiteDevelopmentTypes } from "@/lib/data";

export type SolutionsCategoryId = "web" | "app";

export type SolutionsLink = {
  label: string;
  href: string;
};

export type SolutionsCategory = {
  id: SolutionsCategoryId;
  number: string;
  label: string;
  href: string;
  links: SolutionsLink[];
};

export const solutionsCategories: SolutionsCategory[] = [
  {
    id: "web",
    number: "01",
    label: "Web Development",
    href: "/services/website-development",
    links: websiteDevelopmentTypes.map((type) => ({
      label: type.label,
      href: "/services/website-development",
    })),
  },
  {
    id: "app",
    number: "02",
    label: "App Development",
    href: "/services/app-development",
    links: appDevelopmentCategories.map((category) => ({
      label: category.label,
      href: "/services/app-development",
    })),
  },
];

export const mainNavLinks = [
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNavLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
] as const;

export const bookCallHref = "/contact#enquire";
export const servicesIndexHref = "/services";