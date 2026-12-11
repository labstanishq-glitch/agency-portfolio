import { connection, NextResponse } from "next/server";
import { isCronAuthorized, payuCredentials } from "@/lib/billing/env";
import { logBilling } from "@/lib/billing/log";
import { billingMonth, createMonthlyRetainerLink } from "@/lib/billing/payu";
import { listBillingClients } from "@/lib/clientsConfig";

async function runMonthlyRetainers(request: Request) {
  await connection();

  if (!isCronAuthorized(request)) {
    return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
  }

  if (!payuCredentials()) {
    return NextResponse.json({ ok: false, reason: "payu_not_configured" }, { status: 503 });
  }

  const month = billingMonth();
  const links = listBillingClients().filter((client) => client.billingMode === "payu_link");
  const results = [];
  for (const client of links) {
    results.push(await createMonthlyRetainerLink(client, month));
  }

  const issued = results.filter((result) => result.action === "link_issued").length;
  const failed = results.filter((result) => !result.ok).length;
  logBilling("monthly_retainers_finished", {
    month,
    considered: links.length,
    issued,
    failed,
  });

  const retryable = results.some((result) => result.retryable);
  return NextResponse.json(
    { ok: failed === 0, month, results },
    { status: retryable ? 500 : 200 },
  );
}

export async function GET(request: Request) {
  return runMonthlyRetainers(request);
}

export async function POST(request: Request) {
  return runMonthlyRetainers(request);
}
