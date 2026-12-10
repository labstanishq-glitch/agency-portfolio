import { site } from "@/lib/data";
import {
  buildWhatsAppEnquiryUrl,
  type WhatsAppEnquiryFields,
} from "@/lib/enquiryWhatsApp";

export type ContactEnquiry = {
  enquiryId: string;
  submittedAt: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  need: string;
  details: string;
  contactMethod: string | null;
  source: "contact_form" | "quote_form" | "ai_consultant" | "project_qualifier";
};

export type DeliveryResult = {
  emailDelivered: boolean;
  deliveryChannel: "resend" | "web3forms" | "webhook" | "logged";
};

function contactToEmail(): string {
  return (
    process.env.CONTACT_TO_EMAIL?.trim() ||
    process.env.RESEND_TO_EMAIL?.trim() ||
    site.email
  );
}

function webhookUrl(): string | undefined {
  return (
    process.env.CONTACT_WEBHOOK_URL?.trim() ||
    process.env.QUOTE_WEBHOOK_URL?.trim() ||
    undefined
  );
}

function formatEnquiryPlain(enquiry: ContactEnquiry): string {
  return [
    `New enquiry (${enquiry.source})`,
    `Ref: ${enquiry.enquiryId}`,
    `Submitted: ${enquiry.submittedAt}`,
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    enquiry.company ? `Company: ${enquiry.company}` : null,
    enquiry.phone ? `Phone: ${enquiry.phone}` : null,
    `Need: ${enquiry.need}`,
    enquiry.contactMethod ? `Preferred contact: ${enquiry.contactMethod}` : null,
    "",
    "Project details:",
    enquiry.details,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

export function buildWhatsAppUrl(enquiry: ContactEnquiry): string {
  const fields: WhatsAppEnquiryFields = {
    enquiryId: enquiry.enquiryId,
    name: enquiry.name,
    email: enquiry.email,
    company: enquiry.company,
    phone: enquiry.phone,
    need: enquiry.need,
    details: enquiry.details,
    contactMethod: enquiry.contactMethod,
  };
  return buildWhatsAppEnquiryUrl(fields);
}

function logEnquiry(enquiry: ContactEnquiry): void {
  console.info(
    "[contact-enquiry]",
    JSON.stringify({
      ...enquiry,
      plain: formatEnquiryPlain(enquiry),
    }),
  );
}

async function sendViaResend(
  enquiry: ContactEnquiry,
  plain: string,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [contactToEmail()],
        reply_to: enquiry.email,
        subject: `Website enquiry: ${enquiry.need} — ${enquiry.name}`,
        text: plain,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function sendViaWeb3Forms(
  enquiry: ContactEnquiry,
  plain: string,
): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return false;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Website enquiry: ${enquiry.need} — ${enquiry.name}`,
        from_name: enquiry.name,
        email: enquiry.email,
        message: plain,
        name: enquiry.name,
        phone: enquiry.phone ?? "",
        company: enquiry.company ?? "",
        need: enquiry.need,
        contact_method: enquiry.contactMethod ?? "",
        enquiry_id: enquiry.enquiryId,
      }),
    });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

async function sendViaWebhook(enquiry: ContactEnquiry): Promise<boolean> {
  const url = webhookUrl();
  if (!url) return false;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: enquiry.source,
        ...enquiry,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/** Tries Resend → Web3Forms → webhook; always logs to runtime for Vercel log drain. */
export async function deliverContactEnquiry(
  enquiry: ContactEnquiry,
): Promise<DeliveryResult> {
  const plain = formatEnquiryPlain(enquiry);
  logEnquiry(enquiry);

  if (await sendViaResend(enquiry, plain)) {
    return { emailDelivered: true, deliveryChannel: "resend" };
  }
  if (await sendViaWeb3Forms(enquiry, plain)) {
    return { emailDelivered: true, deliveryChannel: "web3forms" };
  }
  if (await sendViaWebhook(enquiry)) {
    return { emailDelivered: true, deliveryChannel: "webhook" };
  }

  return { emailDelivered: false, deliveryChannel: "logged" };
}