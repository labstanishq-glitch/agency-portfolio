import { buildAiCatalog } from "@/lib/aiCatalog";

export function GET() {
  return Response.json(buildAiCatalog(), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}