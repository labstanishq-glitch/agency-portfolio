import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  fallbackRecommendation,
  type ConsultantAnswers,
  type ConsultantRecommendation,
} from "@/lib/aiConsultant";
import { deliverContactEnquiry } from "@/lib/contactDelivery";

type RecommendBody = {
  action?: string;
  answers?: ConsultantAnswers;
};

type LeadBody = {
  action?: string;
  name?: string;
  email?: string;
  phone?: string;
  answers?: ConsultantAnswers;
  recommendation?: ConsultantRecommendation;
  details?: string;
};

function groqApiKey(): string | undefined {
  return (
    process.env.GROQ_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_GROQ_API_KEY?.trim() ||
    undefined
  );
}

function isValidAnswers(value: unknown): value is ConsultantAnswers {
  if (!value || typeof value !== "object") return false;
  const a = value as ConsultantAnswers;
  return Boolean(a.projectType && a.goal && a.timeline);
}

async function groqRecommendation(
  answers: ConsultantAnswers,
): Promise<ConsultantRecommendation | null> {
  const apiKey = groqApiKey();
  if (!apiKey) return null;

  const system = `You are the Valtrex Studios AI project consultant. Valtrex is an AI-native web, e-commerce, and software engineering studio.
Respond with ONLY valid JSON (no markdown) matching:
{"title":"string","summary":"string (2-3 sentences, practical)","need":"one of: Website | App | AI & Automation | SEO | Custom Software | Other","href":"one of: /services/website-development | /services/web-apps | /services/maintenance"}
Pick the best-fit offering: AI-Powered Business Websites, Smart E-Commerce Stores, Custom Web Apps & Software, or Managed Cloud Hosting & AIOps.`;

  const user = JSON.stringify(answers);

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.4,
          max_tokens: 320,
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
        }),
      },
    );

    if (!response.ok) return null;

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) return null;

    const parsed = JSON.parse(content) as ConsultantRecommendation;
    if (!parsed.title || !parsed.summary || !parsed.need || !parsed.href) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: RecommendBody & LeadBody;

  try {
    body = (await request.json()) as RecommendBody & LeadBody;
  } catch {
    return NextResponse.json({ reason: "invalid_json" }, { status: 400 });
  }

  if (body.action === "recommend") {
    if (!isValidAnswers(body.answers)) {
      return NextResponse.json({ reason: "validation_failed" }, { status: 400 });
    }

    const fromGroq = await groqRecommendation(body.answers);
    const recommendation =
      fromGroq ?? fallbackRecommendation(body.answers);

    return NextResponse.json({
      recommendation,
      source: fromGroq ? "groq" : "fallback",
    });
  }

  if (body.action === "lead") {
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const details = body.details?.trim() ?? "";

    if (!name || (!email && !phone) || !details) {
      return NextResponse.json({ reason: "validation_failed" }, { status: 400 });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ reason: "validation_failed" }, { status: 400 });
    }

    const resolvedEmail =
      email ||
      `${name.replace(/\s+/g, ".").toLowerCase()}@phone-lead.valtrexstudios.local`;

    const enquiry = {
      enquiryId: randomUUID(),
      submittedAt: new Date().toISOString(),
      name,
      email: resolvedEmail,
      company: null,
      phone: phone || null,
      need: body.recommendation?.need ?? body.recommendation?.title ?? "AI consultant",
      details: [
        details,
        body.recommendation?.title
          ? `\nRecommendation: ${body.recommendation.title}`
          : null,
        body.answers ? `\nAnswers: ${JSON.stringify(body.answers)}` : null,
      ]
        .filter(Boolean)
        .join(""),
      contactMethod: phone ? "WhatsApp / Phone" : "Email",
      source: "ai_consultant" as const,
    };

    const { emailDelivered } = await deliverContactEnquiry(enquiry);
    return NextResponse.json({ delivered: emailDelivered, ok: true });
  }

  return NextResponse.json({ reason: "unknown_action" }, { status: 400 });
}