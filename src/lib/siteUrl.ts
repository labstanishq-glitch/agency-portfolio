/** Canonical production origin (matches Vercel primary domain). */
export const siteOrigin = "https://www.valtrexstudios.com";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, siteOrigin).toString();
}