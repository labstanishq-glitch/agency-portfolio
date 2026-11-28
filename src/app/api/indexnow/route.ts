import { submitIndexNow } from "@/lib/indexnow";
import { absoluteUrl, siteOrigin } from "@/lib/siteUrl";

const MAX_URLS = 100;

function isAuthorized(request: Request): boolean {
  const secret = process.env.INDEXNOW_DEPLOY_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization");
  return header === `Bearer ${secret}`;
}

function isIndexableUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.origin === siteOrigin;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const urls = Array.isArray((body as { urls?: unknown }).urls)
    ? ((body as { urls: unknown[] }).urls.filter(
        (value): value is string => typeof value === "string",
      ) as string[])
    : [];

  const normalized = urls
    .map((url) => (url.startsWith("/") ? absoluteUrl(url) : url))
    .filter(isIndexableUrl)
    .slice(0, MAX_URLS);

  if (normalized.length === 0) {
    return Response.json({ error: "No valid urls" }, { status: 400 });
  }

  const response = await submitIndexNow(normalized);
  const text = await response.text();

  return Response.json(
    {
      submitted: normalized.length,
      indexNowStatus: response.status,
      indexNowBody: text.slice(0, 500) || null,
    },
    { status: response.ok ? 200 : 502 },
  );
}