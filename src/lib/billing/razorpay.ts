import { createHmac } from "node:crypto";
import { secretEqual } from "@/lib/billing/secretEqual";

export function verifyRazorpaySignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature || !secret || !rawBody) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  return secretEqual(expected, signature.trim().toLowerCase());
}

export type RazorpayPaymentConfirmation = {
  event: "payment.captured" | "payment_link.paid";
  paymentId: string;
  amountPaise: number | null;
  currency: string;
  status: string;
  orderId: string | null;
  paymentLinkId: string | null;
  description: string | null;
  clientId: string | null;
  invoiceId: string | null;
};

type RazorpayEntity = {
  id?: string;
  amount?: number;
  currency?: string;
  status?: string;
  order_id?: string;
  description?: string;
  notes?: unknown;
};

type RazorpayWebhookBody = {
  event?: string;
  payload?: {
    payment?: { entity?: RazorpayEntity };
    payment_link?: { entity?: RazorpayEntity };
  };
};

function readNote(notes: unknown, keys: string[]): string | null {
  if (!notes || typeof notes !== "object" || Array.isArray(notes)) return null;
  const record = notes as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

export function razorpayPaymentConfirmation(
  body: RazorpayWebhookBody,
): RazorpayPaymentConfirmation | null {
  const event = body.event;
  if (event !== "payment.captured" && event !== "payment_link.paid") return null;

  const payment = body.payload?.payment?.entity;
  const link = body.payload?.payment_link?.entity;
  const notes = payment?.notes ?? link?.notes;
  const paymentId = payment?.id ?? "";
  if (!paymentId && event === "payment.captured") return null;

  const amountPaise =
    typeof payment?.amount === "number"
      ? payment.amount
      : typeof link?.amount === "number"
        ? link.amount
        : null;

  return {
    event,
    paymentId: paymentId || link?.id || "",
    amountPaise,
    currency: payment?.currency || link?.currency || "INR",
    status: payment?.status || link?.status || "paid",
    orderId: payment?.order_id ?? null,
    paymentLinkId: link?.id ?? null,
    description: payment?.description || link?.description || null,
    clientId: readNote(notes, ["clientId", "client_id"]),
    invoiceId: readNote(notes, ["invoiceId", "invoice_id", "invoice"]),
  };
}

export function parseRazorpayWebhook(rawBody: string): RazorpayWebhookBody {
  const parsed = JSON.parse(rawBody) as unknown;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("invalid_payload");
  }
  return parsed as RazorpayWebhookBody;
}
