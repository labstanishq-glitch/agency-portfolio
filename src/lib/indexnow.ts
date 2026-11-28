import { absoluteUrl, siteOrigin } from "@/lib/siteUrl";

/** Public IndexNow API key (served at /{key}.txt on the same host). */
export const INDEXNOW_KEY = "f7e8d9c0b1a2436589702134567890ab";

export const INDEXNOW_KEY_URL = absoluteUrl(`/${INDEXNOW_KEY}.txt`);

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export async function submitIndexNow(urls: string[]): Promise<Response> {
  const unique = [...new Set(urls.map((url) => url.trim()).filter(Boolean))];
  if (unique.length === 0) {
    return new Response(null, { status: 400 });
  }

  return fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(siteOrigin).host,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_URL,
      urlList: unique,
    }),
  });
}