import { brand } from "@/lib/brand";

export const site = {
  ...brand,
  title: `${brand.name} | Official Website`,
  description:
    "Professional web presence built by Valtrex Studios — mobile-first, conversion-focused, ready to grow.",
  email: "hello@example.com",
  phone: "+91 00000 00000",
  phoneTel: "tel:+9100000000000",
  whatsapp: "https://wa.me/9100000000000",
  aiAssistantName: "Project Assistant",
  /** Valtrex billing id. Leave blank until this retainer is enrolled. */
  clientId: "" as string,
} as const;