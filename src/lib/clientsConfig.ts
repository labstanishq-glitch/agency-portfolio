export type ClientBillingMode = "payu_autopay" | "payu_link";

export type ClientBillingStatus = "active" | "grace_period" | "paused";

export type BillingClient = {
  clientId: string;
  businessName: string;
  ownerEmail: string;
  ownerWhatsapp: string;
  monthlyRetainerAmount: number;
  billingMode: ClientBillingMode;
  status: ClientBillingStatus;
  payuSubId: string | null;
  lastPaidDate: string | null;
};

export type PayuBillingOutcome = "paid" | "failed" | "revoked";

/**
 * Enrolled retainer clients. Webhook status updates are kept on `globalThis`
 * for the life of the server process.
 */
const SEED_CLIENTS: BillingClient[] = [];

const STATUSES = new Set<ClientBillingStatus>([
  "active",
  "grace_period",
  "paused",
]);

const MODES = new Set<ClientBillingMode>(["payu_autopay", "payu_link"]);

const MAX_SEEN_EVENTS = 1000;

type BillingStore = {
  clients: BillingClient[];
  seenEvents: string[];
};

function snapshot(client: BillingClient): BillingClient {
  return { ...client };
}

function assertClient(client: BillingClient): void {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,40}$/.test(client.clientId)) {
    throw new Error(`Invalid clientId: ${client.clientId}`);
  }
  if (!client.businessName.trim() || !client.ownerEmail.trim()) {
    throw new Error(`Client ${client.clientId} is missing a business name or email`);
  }
  if (!STATUSES.has(client.status) || !MODES.has(client.billingMode)) {
    throw new Error(`Client ${client.clientId} has an invalid billing mode or status`);
  }
  if (!Number.isFinite(client.monthlyRetainerAmount) || client.monthlyRetainerAmount <= 0) {
    throw new Error(`Client ${client.clientId} has an invalid retainer amount`);
  }
}

function store(): BillingStore {
  const g = globalThis as typeof globalThis & { __valtrexBilling?: BillingStore };
  if (!g.__valtrexBilling) {
    g.__valtrexBilling = { clients: [], seenEvents: [] };
  }
  for (const seed of SEED_CLIENTS) {
    assertClient(seed);
    const existing = g.__valtrexBilling.clients.find((c) => c.clientId === seed.clientId);
    if (!existing) g.__valtrexBilling.clients.push({ ...seed });
  }
  return g.__valtrexBilling;
}

export function listBillingClients(): BillingClient[] {
  return store()
    .clients
    .map(snapshot)
    .sort((a, b) => a.clientId.localeCompare(b.clientId));
}

export function getClient(clientId: string): BillingClient | null {
  const found = store().clients.find((client) => client.clientId === clientId);
  return found ? snapshot(found) : null;
}

export function isClientActive(clientId: string): boolean {
  const client = store().clients.find((entry) => entry.clientId === clientId);
  return client?.status === "active" || client?.status === "grace_period";
}

export function enrollClient(client: BillingClient): BillingClient {
  assertClient(client);
  const clients = store().clients;
  const existing = clients.find((entry) => entry.clientId === client.clientId);
  if (existing) {
    Object.assign(existing, { ...client });
    return snapshot(existing);
  }
  clients.push({ ...client });
  return snapshot(client);
}

export function rememberBillingEvent(eventId: string): boolean {
  const seen = store().seenEvents;
  if (seen.includes(eventId)) return false;
  seen.push(eventId);
  if (seen.length > MAX_SEEN_EVENTS) {
    seen.splice(0, seen.length - MAX_SEEN_EVENTS);
  }
  return true;
}

export function applyPayuBillingOutcome(
  clientId: string,
  outcome: PayuBillingOutcome,
  meta?: { payuSubId?: string; paidOn?: string },
): BillingClient | null {
  const client = store().clients.find((entry) => entry.clientId === clientId);
  if (!client) return null;

  if (meta?.payuSubId) client.payuSubId = meta.payuSubId;

  if (outcome === "paid") {
    client.status = "active";
    client.lastPaidDate = meta?.paidOn ?? new Date().toISOString().slice(0, 10);
    return snapshot(client);
  }

  if (outcome === "revoked") {
    client.status = "paused";
    return snapshot(client);
  }

  client.status =
    client.status === "grace_period" || client.status === "paused"
      ? "paused"
      : "grace_period";
  return snapshot(client);
}

export function matchBillingClient(input: {
  clientId?: string;
  txnClientId?: string;
  email?: string;
  payuSubId?: string;
}): BillingClient | null {
  const clients = store().clients;
  for (const candidate of [input.clientId?.trim(), input.txnClientId?.trim()]) {
    if (!candidate) continue;
    const byId = clients.find((client) => client.clientId === candidate);
    if (byId) return snapshot(byId);
  }

  const payuSubId = input.payuSubId?.trim();
  if (payuSubId) {
    const bySub = clients.find((client) => client.payuSubId === payuSubId);
    if (bySub) return snapshot(bySub);
  }

  if (input.clientId?.trim() || input.txnClientId?.trim()) return null;

  const email = input.email?.trim().toLowerCase();
  if (!email) return null;
  const byEmail = clients.filter(
    (client) => client.ownerEmail.trim().toLowerCase() === email,
  );
  return byEmail.length === 1 ? snapshot(byEmail[0]) : null;
}

export function clientChatBillingGate(input: {
  clientId?: string;
  businessName?: string;
}): { paused: false } | { paused: true; status: "paused" } {
  const clientId = input.clientId?.trim();
  if (clientId) {
    const client = store().clients.find((entry) => entry.clientId === clientId);
    if (client) {
      return isClientActive(clientId)
        ? { paused: false }
        : { paused: true, status: "paused" };
    }
  }

  const name = input.businessName?.trim().toLowerCase();
  if (!name) return { paused: false };

  const matches = store().clients.filter(
    (client) => client.businessName.trim().toLowerCase() === name,
  );
  if (matches.length === 0) return { paused: false };
  if (matches.every((client) => !isClientActive(client.clientId))) {
    return { paused: true, status: "paused" };
  }
  return { paused: false };
}
