import { NextResponse } from "next/server";
import { clientChatBillingGate } from "@/lib/clientsConfig";
import {
  corsHeaders,
  getClientIp,
  isOriginAllowed,
  isRateLimited,
  resolveClientChatRecommendation,
  type ClientChatRequest,
} from "@/lib/clientChatProxy";

export async function OPTIONS(request: Request) {
  const origin = request.headers.get("origin");
  if (!isOriginAllowed(origin)) {
    return new NextResponse(null, { status: 403 });
  }
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");

  if (!isOriginAllowed(origin)) {
    return NextResponse.json(
      { reason: "origin_not_allowed" },
      { status: 403, headers: corsHeaders(origin) },
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { reason: "rate_limited" },
      { status: 429, headers: corsHeaders(origin) },
    );
  }

  let body: ClientChatRequest;

  try {
    body = (await request.json()) as ClientChatRequest;
  } catch {
    return NextResponse.json(
      { reason: "invalid_json" },
      { status: 400, headers: corsHeaders(origin) },
    );
  }

  const businessName = body.clientConfig?.businessName;
  if (!businessName) {
    return NextResponse.json(
      { reason: "validation_failed" },
      { status: 400, headers: corsHeaders(origin) },
    );
  }

  const hasMessages = Array.isArray(body.messages) && body.messages.length > 0;
  const hasAnswers =
    body.answers?.projectType && body.answers?.goal && body.answers?.timeline;

  if (!hasMessages && !hasAnswers) {
    return NextResponse.json(
      { reason: "validation_failed" },
      { status: 400, headers: corsHeaders(origin) },
    );
  }

  const gate = clientChatBillingGate({
    clientId: typeof body.clientId === "string" ? body.clientId : undefined,
    businessName,
  });
  if (gate.paused) {
    return NextResponse.json(
      { reason: "service_paused", status: gate.status },
      { status: 402, headers: corsHeaders(origin) },
    );
  }

  const result = await resolveClientChatRecommendation(body);

  return NextResponse.json(
    {
      recommendation: result.recommendation,
      reply: result.reply,
      summary: result.reply ?? result.recommendation.summary,
      source: result.source,
    },
    { headers: corsHeaders(origin) },
  );
}