import type { LucideIcon } from "lucide-react";
import { Dumbbell } from "lucide-react";

export type ProductAvailability = "available" | "in-development" | "early-access";

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  availability: ProductAvailability;
  icon: LucideIcon;
  /** Dedicated marketing page on this site, if any */
  detailPath?: string;
  /** Intended or external product URL (not implied to be live) */
  externalUrl?: string;
};

export const productAvailabilityLabels: Record<ProductAvailability, string> = {
  available: "Available",
  "early-access": "Early access",
  "in-development": "In development",
};

export const products: Product[] = [
  {
    slug: "gym",
    name: "Valtrex Gym",
    shortDescription:
      "Gym management software for operators who need clear memberships, staff access, and day-to-day operations in one place.",
    description:
      "Valtrex Gym is industry-specific gym management software built under the Valtrex brand. It is designed for independent gyms and small chains that want organized member records, staff roles, and operational workflows without a generic one-size-fits-all tool.",
    availability: "in-development",
    icon: Dumbbell,
    detailPath: "/products/gym",
    externalUrl: "https://gym.valtrexstudios.com",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export const homeFeaturedProducts = products;