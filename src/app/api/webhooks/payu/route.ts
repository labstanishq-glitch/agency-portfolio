import { NextResponse } from "next/server";
import { payuCredentials } from "@/lib/billing/env";
import { logBilling } from "@/lib/billing/log";
import {
  classifyPayuStatus,
  clientIdFromRetainerTxn,
  paidDateFromPayu,
  parsePayuRequest,
  payuEventId,
  payuSubscriptionId,
  verifyPayuResponseHash,
} from "@/lib/billing/payu";
import {
  applyPayuBillingOutcome,
  listBillingClients,
  matchBillingClient,
  rememberBillingEvent,
} from "@/lib/clientsConfig";

export async function POST(request: Request) {
  const credentials = payuCredentials();
  if (!credentials) {
    return NextResponse.json({ ok: false, reason: "payu_not_configured" }, { status: 503 });
  }

  let fields: Record<string, string>;
  try {
    fields = await parsePayuRequest(request);
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid_payload" }, { status: 400 });
  }

  if (!verifyPayuResponseHash(fields, credentials)) {
    return NextResponse.json({ ok: false, reason: "invalid_signature" }, { status: 401 });
  }

  const outcome = classifyPayuStatus(fields);
  if (!outcome) {
    return NextResponse.json({ ok: true, applied: false, reason: "ignored" });
  }

  const txnClientId = clientIdFromRetainerTxn(fields.txnid ?? "", listBillingClients());
  const client = matchBillingClient({
    clientId: fields.udf1 || undefined,
    txnClientId: txnClientId || undefined,
    email: fields.email,
    payuSubId: payuSubscriptionId(fields) || undefined,
  });

  if (!client) {
    logBilling("payu_client_unmatched", {
      outcome,
      txnid: fields.txnid ?? "",
      status: fields.status ?? "",
    });
    return NextResponse.json({ ok: true, applied: false, reason: "client_not_found" });
  }

  const eventId = payuEventId(fields, outcome);
  if (eventId && !rememberBillingEvent(eventId)) {
    return NextResponse.json({ ok: true, applied: false, reason: "duplicate" });
  }

  const updated = applyPayuBillingOutcome(client.clientId, outcome, {
    payuSubId: payuSubscriptionId(fields) || undefined,
    paidOn: outcome === "paid" ? paidDateFromPayu(fields) : undefined,
  });

  if (!updated) {
    return NextResponse.json({ ok: true, applied: false, reason: "client_not_found" });
  }

  if (outcome === "paid") {
    logBilling("retainer_payment_confirmed", {
      gateway: "payu",
      clientId: updated.clientId,
      businessName: updated.businessName,
      status: updated.status,
      txnid: fields.txnid ?? "",
      mihpayid: fields.mihpayid ?? "",
      amount: fields.amount ?? "",
      paidOn: updated.lastPaidDate ?? "",
    });
  } else if (outcome === "revoked") {
    logBilling("retainer_mandate_revoked", {
      gateway: "payu",
      clientId: updated.clientId,
      status: updated.status,
      txnid: fields.txnid ?? "",
    });
  } else {
    logBilling("retainer_payment_failed", {
      gateway: "payu",
      clientId: updated.clientId,
      status: updated.status,
      txnid: fields.txnid ?? "",
    });
  }

  return NextResponse.json({
    ok: true,
    applied: true,
    clientId: updated.clientId,
    status: updated.status,
  });
}
