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
  source?: string;
  service?: string;
  budget?: string;
  timeline?: string;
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
  const emailInput = payload.email?.trim() ?? "";
  const phone = payload.phone?.trim() ?? "";
  const need =
    payload.need?.trim() ?? payload.service?.trim() ?? "";
  const details = payload.details?.trim() ?? "";
  const source = payload.source?.trim() ?? "contact_form";
  const isProjectQualifier = source === "project_qualifier";

  if (isProjectQualifier) {
    const budget = payload.budget?.trim() ?? "";
    const timeline = payload.timeline?.trim() ?? "";
    if (!name || !phone || !need || !budget || !timeline) {
      return NextResponse.json(
        { ok: false, reason: "validation_failed" },
        { status: 400 },
      );
    }
  } else if (
    !name ||
    !emailInput ||
    !isValidEmail(emailInput) ||
    !need ||
    !details
  ) {
    return NextResponse.json(
      { ok: false, reason: "validation_failed" },
      { status: 400 },
    );
  }

  const email =
    emailInput ||
    (isProjectQualifier
      ? `qualifier+${phone.replace(/\D/g, "")}@reply.valtrexstudios.com`
      : "");

  const qualifierDetails =
    isProjectQualifier
      ? [
          `Budget: ${payload.budget?.trim() ?? ""}`,
          `Start: ${payload.timeline?.trim() ?? ""}`,
          "",
          "Submitted via Project Qualifier modal.",
        ].join("\n")
      : details;

  const enquiry: ContactEnquiry = {
    enquiryId: randomUUID(),
    submittedAt: new Date().toISOString(),
    name,
    email,
    company: payload.company?.trim() || null,
    phone: phone || null,
    need,
    details: isProjectQualifier ? qualifierDetails : details,
    contactMethod: payload.contactMethod?.trim() || null,
    source: isProjectQualifier ? "project_qualifier" : "contact_form",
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