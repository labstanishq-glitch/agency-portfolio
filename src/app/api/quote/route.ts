import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  buildWhatsAppUrl,
  deliverContactEnquiry,
} from "@/lib/contactDelivery";

type QuotePayload = {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  details?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let payload: QuotePayload;

  try {
    payload = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json({ reason: "invalid_json" }, { status: 400 });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const service = payload.service?.trim() ?? "";
  const details = payload.details?.trim() ?? "";

  if (!name || !email || !isValidEmail(email) || !service || !details) {
    return NextResponse.json({ reason: "validation_failed" }, { status: 400 });
  }

  const budgetLine = payload.budget?.trim()
    ? `\n\nBudget: ${payload.budget.trim()}`
    : "";

  const enquiry = {
    enquiryId: randomUUID(),
    submittedAt: new Date().toISOString(),
    name,
    email,
    company: payload.company?.trim() || null,
    phone: null,
    need: service,
    details: details + budgetLine,
    contactMethod: null,
    source: "quote_form" as const,
  };

  const { emailDelivered, deliveryChannel } =
    await deliverContactEnquiry(enquiry);

  return NextResponse.json({
    delivered: emailDelivered,
    ok: true,
    enquiryId: enquiry.enquiryId,
    emailDelivered,
    deliveryChannel,
    whatsappUrl: buildWhatsAppUrl(enquiry),
  });
}
