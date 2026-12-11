import type { LucideIcon } from "lucide-react";
import {
  Droplets,
  Layers,
  ScanFace,
  Sparkles,
  Sun,
  Syringe,
} from "lucide-react";

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: ServiceItem[] = [
  {
    title: "Laser Hair Reduction",
    description:
      "Diode laser sessions for smoother skin with a plan tailored to your hair type, skin tone, and growth cycle.",
    icon: Sparkles,
  },
  {
    title: "Botox & Dermal Fillers",
    description:
      "Subtle injectables to soften lines, restore volume, and refresh your expression with natural-looking results.",
    icon: Syringe,
  },
  {
    title: "Acne & Scar Revision",
    description:
      "Combination peels, lasers, and medical-grade protocols to calm active acne and improve scar texture over time.",
    icon: Layers,
  },
  {
    title: "Pigmentation & Melasma",
    description:
      "Targeted brightening and pigment control with clinic-grade actives and follow-up care you can maintain at home.",
    icon: Sun,
  },
  {
    title: "PRP Hair Regrowth",
    description:
      "Platelet-rich plasma therapy to support thinning hair and complement your in-clinic trichology assessment.",
    icon: Droplets,
  },
  {
    title: "Anti-Ageing Treatments",
    description:
      "Medical facials, tightening protocols, and maintenance plans designed for graceful, long-term skin health.",
    icon: ScanFace,
  },
];