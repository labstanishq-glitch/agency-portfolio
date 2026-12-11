import { brand } from "@/lib/brand";

export const site = {
  ...brand,
  title: `${brand.legalName} | Kanpur`,
  description:
    "Advanced skin and aesthetic treatments by Dr. Preeti Chaubey — laser hair reduction, injectables, acne & scar revision, pigmentation care, PRP, and anti-ageing programmes in Swaroop Nagar, Kanpur.",
  location: "Swaroop Nagar, Kanpur",
  email: "care@skinsolutionskanpur.com",
  phone: "+91 88534 36234",
  phoneTel: "tel:+918853436234",
  whatsapp: "https://wa.me/918853436234",
  aiAssistantName: "AI Skin Consultant",
  clientId: "skin-solutions-demo",
} as const;