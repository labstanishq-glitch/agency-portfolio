import { site } from "@/lib/data";

export type WhatsAppEnquiryFields = {
  enquiryId: string;
  name: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  need: string;
  details: string;
  contactMethod?: string | null;
};

const WHATSAPP_E164 = "919434262225";

export function buildWhatsAppEnquiryUrl(fields: WhatsAppEnquiryFields): string {
  const lines = [
    "Hi Valtrex Studios, I'd like to discuss a project:",
    "",
    `Name: ${fields.name}`,
    fields.company ? `Company: ${fields.company}` : null,
    `Email: ${fields.email}`,
    fields.phone ? `Phone/WhatsApp: ${fields.phone}` : null,
    `Need: ${fields.need}`,
    fields.contactMethod ? `Contact via: ${fields.contactMethod}` : null,
    "",
    fields.details,
    "",
    `(Enquiry ref: ${fields.enquiryId})`,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export const enquiryWhatsAppFallbackUrl = site.whatsapp;