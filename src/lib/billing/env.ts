import { secretEqual } from "@/lib/billing/secretEqual";

export function readEnv(name: string): string {
  return process.env[name]?.trim() ?? "";
}

export function payuCredentials(): { key: string; salt: string } | null {
  const key = readEnv("PAYU_MERCHANT_KEY");
  const salt = readEnv("PAYU_MERCHANT_SALT");
  if (!key || !salt) return null;
  return { key, salt };
}

export type RazorpayConfig = {
  keyId: string;
  keySecret: string;
  webhookSecret: string;
};

export function readRazorpayConfig(): RazorpayConfig {
  return {
    keyId: readEnv("RAZORPAY_KEY_ID"),
    keySecret: readEnv("RAZORPAY_KEY_SECRET"),
    webhookSecret: readEnv("RAZORPAY_WEBHOOK_SECRET"),
  };
}

export function isCronAuthorized(request: Request): boolean {
  const secret = readEnv("CRON_SECRET");
  if (!secret) return false;
  const header = request.headers.get("authorization") ?? "";
  return secretEqual(header, `Bearer ${secret}`);
}
