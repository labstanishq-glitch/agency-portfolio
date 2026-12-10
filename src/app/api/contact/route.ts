import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  buildWhatsAppUrl,
  deliverContactEnquiry,
  type ContactEnquiry,
} from "@/lib/contactDelivery";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  need?: string;
  details?: string;
  contactMethod?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid_json" }, { status: 400 });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const need = payload.need?.trim() ?? "";
  const details = payload.details?.trim() ?? "";

  if (!name || !email || !isValidEmail(email) || !need || !details) {
    return NextResponse.json(
      { ok: false, reason: "validation_failed" },
      { status: 400 },
    );
  }

  const enquiry: ContactEnquiry = {
    enquiryId: randomUUID(),
    submittedAt: new Date().toISOString(),
    name,
    email,
    company: payload.company?.trim() || null,
    phone: payload.phone?.trim() || null,
    need,
    details,
    contactMethod: payload.contactMethod?.trim() || null,
    source: "contact_form",
  };

  const { emailDelivered, deliveryChannel } =
    await deliverContactEnquiry(enquiry);

  return NextResponse.json({
    ok: true,
    enquiryId: enquiry.enquiryId,
    emailDelivered,
    deliveryChannel,
    whatsappUrl: buildWhatsAppUrl(enquiry),
  });
}