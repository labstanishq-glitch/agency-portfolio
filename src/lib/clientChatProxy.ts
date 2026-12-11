export type ClientChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export type ClientChatContactInfo = {
  email?: string;
  phone?: string;
  whatsapp?: string;
};

export type ClientChatConfig = {
  businessName: string;
  services: string[];
  contactInfo?: ClientChatContactInfo;
  tone?: string;
};

export type ClientChatRecommendation = {
  title: string;
  summary: string;
};

export type ClientChatRequest = {
  clientId?: string;
  messages?: ClientChatMessage[];
  clientConfig?: ClientChatConfig;
  answers?: {
    projectType?: string;
    goal?: string;
    timeline?: string;
  };
};

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 30;
const rateBucket = new Map<string, { count: number; resetAt: number }>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX;
}

export function parseAllowedOrigins(): string[] | null {
  const raw = process.env.CLIENT_CHAT_ALLOWED_ORIGINS?.trim();
  if (!raw) return null;
  return raw.split(",").map((o) => o.trim()).filter(Boolean);
}

export function isOriginAllowed(origin: string | null): boolean {
  const allowed = parseAllowedOrigins();
  if (!allowed) return true;
  if (allowed.includes("*")) return true;
  if (!origin) return false;
  return allowed.some(
    (entry) => origin === entry || origin.endsWith(entry.replace(/^\*\./, ".")),
  );
}

export function corsHeaders(origin: string | null): HeadersInit {
  const allowed = parseAllowedOrigins();
  const allowOrigin =
    !allowed || allowed.includes("*")
      ? origin ?? "*"
      : origin && isOriginAllowed(origin)
        ? origin
        : "null";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function answersFromRequest(body: ClientChatRequest): {
  projectType: string;
  goal: string;
  timeline: string;
} {
  if (body.answers?.projectType && body.answers?.goal && body.answers?.timeline) {
    return {
      projectType: body.answers.projectType,
      goal: body.answers.goal,
      timeline: body.answers.timeline,
    };
  }

  const userText =
    body.messages
      ?.filter((m) => m.role === "user")
      .map((m) => m.content)
      .join("\n") ?? "";

  return {
    projectType: pickLine(userText, "project") ?? "General project",
    goal: pickLine(userText, "goal") ?? "Grow the business",
    timeline: pickLine(userText, "timeline") ?? "Exploring",
  };
}

function pickLine(text: string, key: string): string | undefined {
  const match = text.match(new RegExp(`${key}:\\s*(.+)$`, "im"));
  return match?.[1]?.trim();
}

export function fallbackClientRecommendation(
  body: ClientChatRequest,
): ClientChatRecommendation {
  const answers = answersFromRequest(body);
  const business = body.clientConfig?.businessName ?? "your business";
  const tone = body.clientConfig?.tone ?? "professional";
  const serviceList = body.clientConfig?.services?.slice(0, 3).join(", ");

  if (
    answers.projectType.toLowerCase().includes("store") ||
    answers.goal.toLowerCase().includes("sales")
  ) {
    return {
      title: "Smart E-Commerce Build",
      summary: `For ${business}, a conversion-focused online store fits best${serviceList ? ` (aligned with ${serviceList})` : ""}. We can scope catalog, checkout, and recovery flows in a ${tone} voice matching your brand.`,
    };
  }

  if (
    answers.projectType.toLowerCase().includes("app") ||
    answers.goal.toLowerCase().includes("launch")
  ) {
    return {
      title: "Custom Web Application",
      summary: `A focused MVP helps ${business} ship fast on a ${answers.timeline} timeline. Start with the core workflow, then expand based on real usage.`,
    };
  }

  if (answers.goal.toLowerCase().includes("automation")) {
    return {
      title: "Website + Automation Layer",
      summary: `Pair a mobile-first marketing site with enquiry routing and follow-up automation for ${business}. Tone stays ${tone} and on-brand.`,
    };
  }

  return {
    title: "High-Converting Business Website",
    summary: `A lead-focused site with clear CTAs and trust signals is the right starting point for ${business}${serviceList ? ` — highlighting ${serviceList}` : ""}.`,
  };
}

function buildPrompt(body: ClientChatRequest): string {
  const config = body.clientConfig;
  const answers = answersFromRequest(body);
  const contact = config?.contactInfo;
  const contactLine = contact
    ? `Contact: ${[contact.email, contact.phone, contact.whatsapp].filter(Boolean).join(" | ")}`
    : "";

  return [
    `Business: ${config?.businessName ?? "Client"}`,
    `Tone: ${config?.tone ?? "professional, helpful"}`,
    `Services: ${(config?.services ?? []).join("; ") || "General digital services"}`,
    contactLine,
    "",
    "Visitor inputs:",
    `Project type: ${answers.projectType}`,
    `Goal: ${answers.goal}`,
    `Timeline: ${answers.timeline}`,
    "",
    "Respond with ONLY JSON: {\"title\":\"string\",\"summary\":\"string (2-3 sentences)\"}",
  ]
    .filter(Boolean)
    .join("\n");
}

async function geminiRecommendation(
  body: ClientChatRequest,
): Promise<ClientChatRecommendation | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const prompt = buildPrompt(body);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 512 },
      }),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) return null;
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch?.[0] ?? text) as ClientChatRecommendation;
    if (!parsed.title || !parsed.summary) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function groqRecommendation(
  body: ClientChatRequest,
): Promise<ClientChatRecommendation | null> {
  const apiKey =
    process.env.GROQ_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_GROQ_API_KEY?.trim();
  if (!apiKey) return null;

  const system = `You are a concise project consultant for client websites. ${buildPrompt(body)}`;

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
            { role: "user", content: "Return the JSON recommendation only." },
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
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch?.[0] ?? content) as ClientChatRecommendation;
    if (!parsed.title || !parsed.summary) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function resolveClientChatRecommendation(
  body: ClientChatRequest,
): Promise<{ recommendation: ClientChatRecommendation; source: string }> {
  const fromGemini = await geminiRecommendation(body);
  if (fromGemini) return { recommendation: fromGemini, source: "gemini" };

  const fromGroq = await groqRecommendation(body);
  if (fromGroq) return { recommendation: fromGroq, source: "groq" };

  return {
    recommendation: fallbackClientRecommendation(body),
    source: "fallback",
  };
}