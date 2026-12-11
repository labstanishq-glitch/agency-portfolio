import { createHash } from "node:crypto";
import { payuCredentials } from "@/lib/billing/env";
import { secretEqual } from "@/lib/billing/secretEqual";
import type { BillingClient, PayuBillingOutcome } from "@/lib/clientsConfig";

const PAYU_INVOICE_URL = "https://info.payu.in/merchant/postservice.php?form=2";

const PAID_STATUSES = new Set(["success", "captured", "completed"]);
const FAILED_STATUSES = new Set(["failure", "failed", "bounced"]);

export type RetainerLinkResult = {
  clientId: string;
  ok: boolean;
  retryable: boolean;
  action: "link_issued" | "already_exists" | "failed" | "skipped";
  txnid?: string;
  detail?: string;
};

function fieldBag(): Record<string, string> {
  return Object.create(null) as Record<string, string>;
}

function assignStrings(target: Record<string, string>, source: unknown): void {
  if (!source || typeof source !== "object" || Array.isArray(source)) return;
  for (const [key, value] of Object.entries(source)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      target[key.toLowerCase()] = String(value);
    }
  }
}

function nested(source: unknown, key: string): unknown {
  if (!source || typeof source !== "object" || Array.isArray(source)) return undefined;
  return (source as Record<string, unknown>)[key];
}

export function flattenPayuFields(source: unknown): Record<string, string> {
  const fields = fieldBag();
  for (const key of ["payload", "data", "transaction", "result"]) {
    assignStrings(fields, nested(source, key));
  }
  assignStrings(fields, source);
  return fields;
}

export async function parsePayuRequest(request: Request): Promise<Record<string, string>> {
  const raw = await request.text();
  if (!raw.trim()) throw new Error("empty_payload");

  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json") || raw.trimStart().startsWith("{")) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw) as unknown;
    } catch {
      throw new Error("invalid_json");
    }
    const fields = flattenPayuFields(parsed);
    if (Object.keys(fields).length === 0) throw new Error("empty_payload");
    return fields;
  }

  const params = new URLSearchParams(raw);
  const fields = fieldBag();
  params.forEach((value, key) => {
    const normalized = key.toLowerCase();
    if (normalized === "__proto__" || normalized === "constructor" || normalized === "prototype") {
      return;
    }
    fields[normalized] = value;
  });
  if (Object.keys(fields).length === 0) throw new Error("empty_payload");
  return fields;
}

function payuPart(fields: Record<string, string>, name: string): string {
  return fields[name] ?? "";
}

/** PayU reverse hash: salt|status||||||udf5|udf4|udf3|udf2|udf1|email|firstname|productinfo|amount|txnid|key */
export function computePayuReverseHash(
  fields: Record<string, string>,
  credentials: { key: string; salt: string },
): string {
  const sequence = [
    credentials.salt,
    payuPart(fields, "status"),
    "",
    "",
    "",
    "",
    "",
    payuPart(fields, "udf5"),
    payuPart(fields, "udf4"),
    payuPart(fields, "udf3"),
    payuPart(fields, "udf2"),
    payuPart(fields, "udf1"),
    payuPart(fields, "email"),
    payuPart(fields, "firstname"),
    payuPart(fields, "productinfo"),
    payuPart(fields, "amount"),
    payuPart(fields, "txnid"),
    credentials.key,
  ].join("|");

  const extra = payuPart(fields, "additionalcharges") || payuPart(fields, "additional_charges");
  const payload = extra ? `${extra}|${sequence}` : sequence;
  return createHash("sha512").update(payload).digest("hex");
}

export function verifyPayuResponseHash(
  fields: Record<string, string>,
  credentials: { key: string; salt: string },
): boolean {
  const posted = payuPart(fields, "hash").trim().toLowerCase();
  if (!/^[a-f0-9]{128}$/.test(posted)) return false;
  const expected = computePayuReverseHash(fields, credentials);
  return secretEqual(expected, posted);
}

export function classifyPayuStatus(fields: Record<string, string>): PayuBillingOutcome | null {
  const status = payuPart(fields, "status").trim().toLowerCase();
  if (PAID_STATUSES.has(status)) return "paid";

  const mandateText = [
    status,
    payuPart(fields, "unmappedstatus"),
    payuPart(fields, "error_message"),
    payuPart(fields, "field9"),
    payuPart(fields, "mandatestatus"),
    payuPart(fields, "mandate_status"),
    payuPart(fields, "action"),
    payuPart(fields, "event"),
  ]
    .join(" ")
    .toLowerCase();

  if (
    status === "cancelled" ||
    status === "canceled" ||
    status === "revoked" ||
    status === "halted" ||
    /mandate.{0,24}(revok|cancel|halt)/.test(mandateText) ||
    /(revok|halt)ed/.test(mandateText)
  ) {
    return "revoked";
  }

  if (FAILED_STATUSES.has(status)) return "failed";
  return null;
}

export function payuEventId(fields: Record<string, string>, outcome: PayuBillingOutcome): string {
  const id =
    payuPart(fields, "mihpayid") ||
    payuPart(fields, "txnid") ||
    payuPart(fields, "subscription_id") ||
    payuPart(fields, "subscriptionid") ||
    payuPart(fields, "authpayuid");
  if (!id) return "";
  return `payu:${id}:${outcome}:${payuPart(fields, "status")}`;
}

export function payuSubscriptionId(fields: Record<string, string>): string {
  return (
    payuPart(fields, "payusubid") ||
    payuPart(fields, "subscription_id") ||
    payuPart(fields, "subscriptionid") ||
    payuPart(fields, "authpayuid") ||
    payuPart(fields, "mandate_id") ||
    payuPart(fields, "mandateid")
  );
}

export function billingMonth(date = new Date()): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${year}${month}`;
}

export function monthlyRetainerTxnId(clientId: string, month: string): string {
  const digest = createHash("sha256")
    .update(`valtrex-retainer:${clientId}`)
    .digest("hex")
    .slice(0, 12);
  return `r${month}${digest}`;
}

export function clientIdFromRetainerTxn(
  txnid: string,
  clients: readonly { clientId: string }[],
): string | null {
  if (!/^r\d{6}[a-f0-9]{12}$/.test(txnid)) return null;
  const month = txnid.slice(1, 7);
  for (const client of clients) {
    if (monthlyRetainerTxnId(client.clientId, month) === txnid) return client.clientId;
  }
  return null;
}

export function paidDateFromPayu(fields: Record<string, string>): string {
  const raw = payuPart(fields, "addedon") || payuPart(fields, "added_on");
  const parsed = Date.parse(raw);
  if (raw && !Number.isNaN(parsed)) return new Date(parsed).toISOString().slice(0, 10);
  return new Date().toISOString().slice(0, 10);
}

function payuText(value: string, max: number): string {
  return value.replace(/[|<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function indianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const local = digits.length > 10 ? digits.slice(-10) : digits;
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}

function redactLinks(message: string): string {
  return message.replace(/https?:\/\/\S+/g, "[link]").slice(0, 240);
}

function alreadyPaidThisMonth(client: BillingClient, month: string): boolean {
  if (!client.lastPaidDate) return false;
  return client.lastPaidDate.slice(0, 7).replace("-", "") === month;
}

export async function createMonthlyRetainerLink(
  client: BillingClient,
  month = billingMonth(),
): Promise<RetainerLinkResult> {
  if (client.billingMode !== "payu_link") {
    return { clientId: client.clientId, ok: true, retryable: false, action: "skipped" };
  }
  if (alreadyPaidThisMonth(client, month)) {
    return { clientId: client.clientId, ok: true, retryable: false, action: "skipped" };
  }

  const credentials = payuCredentials();
  if (!credentials) {
    return {
      clientId: client.clientId,
      ok: false,
      retryable: true,
      action: "failed",
      detail: "payu_not_configured",
    };
  }

  const phone = indianMobile(client.ownerWhatsapp);
  const email = client.ownerEmail.trim();
  if (!phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      clientId: client.clientId,
      ok: false,
      retryable: false,
      action: "failed",
      detail: "invalid_contact",
    };
  }

  const txnid = monthlyRetainerTxnId(client.clientId, month);
  const invoice = {
    amount: client.monthlyRetainerAmount.toFixed(2),
    txnid,
    productinfo: payuText(`Monthly retainer ${client.businessName}`, 100),
    firstname: payuText(client.businessName, 60) || "Client",
    email,
    phone,
    address1: "Retainer",
    city: "India",
    state: "India",
    country: "India",
    zipcode: "000000",
    udf1: client.clientId,
    validation_period: "7",
    send_email_now: "1",
    send_sms: "1",
  };
  const var1 = JSON.stringify(invoice);
  const hash = createHash("sha512")
    .update(`${credentials.key}|create_invoice|${var1}|${credentials.salt}`)
    .digest("hex");
  const body = new URLSearchParams({
    key: credentials.key,
    command: "create_invoice",
    var1,
    hash,
  });

  try {
    const response = await fetch(PAYU_INVOICE_URL, {
      method: "POST",
      cache: "no-store",
      headers: {
        Accept: "application/json, text/plain",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
      signal: AbortSignal.timeout(20_000),
    });
    const text = await response.text();
    return interpretInvoiceResponse(client.clientId, txnid, response.status, text);
  } catch {
    return {
      clientId: client.clientId,
      ok: false,
      retryable: true,
      action: "failed",
      txnid,
      detail: "payu_unreachable",
    };
  }
}

function interpretInvoiceResponse(
  clientId: string,
  txnid: string,
  httpStatus: number,
  text: string,
): RetainerLinkResult {
  let status = "";
  let message = text.trim();
  let url = "";

  try {
    const data = JSON.parse(text) as Record<string, unknown>;
    status = String(data.Status ?? data.status ?? "");
    message = String(data.Message ?? data.message ?? data.msg ?? message);
    url = String(data.URL ?? data.url ?? "");
  } catch {
    url = text.match(/https?:\/\/\S+/)?.[0] ?? "";
  }

  const detail = redactLinks(message);
  const duplicate = /already exists|duplicate/i.test(message);
  if (duplicate) {
    return { clientId, ok: true, retryable: false, action: "already_exists", txnid, detail };
  }

  const succeeded = httpStatus < 400 && (/success/i.test(status) || url.startsWith("http"));
  if (succeeded) {
    return { clientId, ok: true, retryable: false, action: "link_issued", txnid };
  }

  const retryable =
    httpStatus >= 500 ||
    httpStatus === 429 ||
    /timeout|temporar|unavailable/i.test(message);
  return { clientId, ok: false, retryable, action: "failed", txnid, detail };
}
