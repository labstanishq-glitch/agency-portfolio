import { NextResponse } from "next/server";
import { readRazorpayConfig } from "@/lib/billing/env";
import { logBilling } from "@/lib/billing/log";
import {
  parseRazorpayWebhook,
  razorpayPaymentConfirmation,
  verifyRazorpaySignature,
} from "@/lib/billing/razorpay";
import { rememberBillingEvent } from "@/lib/clientsConfig";

export async function POST(request: Request) {
  const { webhookSecret } = readRazorpayConfig();
  if (!webhookSecret) {
    return NextResponse.json(
      { ok: false, reason: "razorpay_not_configured" },
      { status: 503 },
    );
  }

  const rawBody = await request.text();
  if (!rawBody.trim()) {
    return NextResponse.json({ ok: false, reason: "invalid_payload" }, { status: 400 });
  }

  const signature = request.headers.get("x-razorpay-signature");
  if (!verifyRazorpaySignature(rawBody, signature, webhookSecret)) {
    return NextResponse.json({ ok: false, reason: "invalid_signature" }, { status: 401 });
  }

  let body: ReturnType<typeof parseRazorpayWebhook>;
  try {
    body = parseRazorpayWebhook(rawBody);
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid_payload" }, { status: 400 });
  }

  const confirmation = razorpayPaymentConfirmation(body);
  if (!confirmation) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const eventId = confirmation.paymentId
    ? `razorpay:${confirmation.event}:${confirmation.paymentId}`
    : "";
  if (eventId && !rememberBillingEvent(eventId)) {
    return NextResponse.json({ ok: true, duplicate: true });
  }

  const amountInr =
    confirmation.amountPaise === null ? null : (confirmation.amountPaise / 100).toFixed(2);

  logBilling("one_time_payment_confirmed", {
    gateway: "razorpay",
    event: confirmation.event,
    paymentId: confirmation.paymentId,
    paymentLinkId: confirmation.paymentLinkId ?? "",
    orderId: confirmation.orderId ?? "",
    amountInr: amountInr ?? "",
    currency: confirmation.currency,
    status: confirmation.status,
    clientId: confirmation.clientId ?? "",
    invoiceId: confirmation.invoiceId ?? "",
    description: confirmation.description ?? "",
  });

  return NextResponse.json({
    ok: true,
    confirmed: true,
    event: confirmation.event,
    paymentId: confirmation.paymentId,
  });
}
