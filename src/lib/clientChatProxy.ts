export type ClientChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export type ClientChatContactInfo = {
  email?: string;
  phone?: string;
  whatsapp?: string;
  location?: string;
};

export type ClientChatConfig = {
  businessName: string;
  services: string[];
  contactInfo?: ClientChatContactInfo;
  tone?: string;
  systemPrompt?: string;
  mode?: "receptionist";
};

const CLIENT_RECEPTIONIST_PROMPTS: Record<string, string> = {
  "skin-solutions-demo": `You are Dr. Preeti Chaubey's 24/7 AI Skin & Aesthetic Consultant for Skin Solutions in Swaroop Nagar, Kanpur.

Answer procedure FAQs (sessions, downtime, what to expect, booking). Be warm, concise, and clinically accurate. Do not diagnose or prescribe; recommend in-clinic consultation for personalised plans. Phone/WhatsApp: +91 88534 36234. Services: Laser Hair Reduction; Botox & Dermal Fillers; Acne & Scar Revision; Pigmentation & Melasma; PRP Hair Regrowth; Anti-Ageing Treatments.`,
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

function isReceptionistRequest(body: ClientChatRequest): boolean {
  const clientId = body.clientId?.trim();
  if (clientId && CLIENT_RECEPTIONIST_PROMPTS[clientId]) return true;
  return body.clientConfig?.mode === "receptionist";
}

function resolveSystemPrompt(body: ClientChatRequest): string {
  const clientId = body.clientId?.trim();
  if (clientId && CLIENT_RECEPTIONIST_PROMPTS[clientId]) {
    return CLIENT_RECEPTIONIST_PROMPTS[clientId];
  }
  const fromClient = body.clientConfig?.systemPrompt?.trim();
  if (fromClient) return fromClient;

  const config = body.clientConfig;
  const contact = config?.contactInfo;
  const contactLine = contact
    ? `Contact: ${[contact.location, contact.phone, contact.whatsapp, contact.email].filter(Boolean).join(" | ")}`
    : "";

  return [
    `You are the receptionist and patient educator for ${config?.businessName ?? "the clinic"}.`,
    `Tone: ${config?.tone ?? "professional, caring, clear"}.`,
    `Services: ${(config?.services ?? []).join("; ") || "Dermatology and aesthetic care"}.`,
    contactLine,
    "Answer in plain language. Encourage booking a consultation for medical advice. No diagnoses or prescriptions.",
  ]
    .filter(Boolean)
    .join("\n");
}

function latestUserMessage(body: ClientChatRequest): string {
  return (
    body.messages
      ?.filter((m) => m.role === "user")
      .map((m) => m.content.trim())
      .filter(Boolean)
      .at(-1) ?? ""
  );
}

export function fallbackReceptionistReply(body: ClientChatRequest): string {
  const text = latestUserMessage(body).toLowerCase();
  const phone = body.clientConfig?.contactInfo?.phone ?? "+91 88534 36234";

  if (text.includes("laser") || text.includes("hair reduction")) {
    return `Laser hair reduction is usually planned as a course of sessions (often 6–8), spaced weeks apart depending on the area. Mild redness can last a few hours. Book a consultation to confirm your plan — WhatsApp ${phone}.`;
  }
  if (text.includes("botox") || text.includes("filler")) {
    return `Botox often shows results in 3–7 days; fillers add volume immediately with possible brief swelling. An in-person assessment is required for safe dosing — contact ${phone} on WhatsApp.`;
  }
  if (text.includes("book") || text.includes("consult") || text.includes("appointment")) {
    return `To book with Dr. Preeti Chaubey, message ${phone} on WhatsApp with your name, concern, and preferred day. We'll confirm your slot at Skin Solutions, Swaroop Nagar, Kanpur.`;
  }
  if (!text.trim()) {
    return "How can I help? Ask about a treatment, sessions, downtime, or booking a consultation.";
  }
  return `Thanks for your question. For personalised guidance from Dr. Preeti Chaubey, please WhatsApp ${phone} or visit us in Swaroop Nagar, Kanpur. I can also explain general info about our laser, injectable, acne, pigmentation, PRP, and anti-ageing services.`;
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

async function groqReceptionist(body: ClientChatRequest): Promise<string | null> {
  const apiKey =
    process.env.GROQ_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_GROQ_API_KEY?.trim();
  if (!apiKey) return null;

  const system = resolveSystemPrompt(body);
  const history =
    body.messages
      ?.filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-12)
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })) ?? [];
  if (history.length === 0) return null;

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
          temperature: 0.35,
          max_tokens: 420,
          messages: [{ role: "system", content: system }, ...history],
        }),
      },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    return content || null;
  } catch {
    return null;
  }
}

async function geminiReceptionist(body: ClientChatRequest): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const system = resolveSystemPrompt(body);
  const conversation =
    body.messages
      ?.filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-12)
      .map((m) => `${m.role}: ${m.content}`)
      .join("\n\n") ?? "";
  if (!conversation) return null;

  const prompt = `${system}\n\nConversation so far:\n${conversation}\n\nReply as the clinic assistant (no JSON).`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 512 },
      }),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || null;
  } catch {
    return null;
  }
}

async function resolveReceptionistReply(
  body: ClientChatRequest,
): Promise<{ reply: string; source: string }> {
  const fromGemini = await geminiReceptionist(body);
  if (fromGemini) return { reply: fromGemini, source: "gemini" };

  const fromGroq = await groqReceptionist(body);
  if (fromGroq) return { reply: fromGroq, source: "groq" };

  return {
    reply: fallbackReceptionistReply(body),
    source: "fallback",
  };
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
): Promise<{
  recommendation: ClientChatRecommendation;
  reply?: string;
  source: string;
}> {
  if (isReceptionistRequest(body) && (body.messages?.length ?? 0) > 0) {
    const receptionist = await resolveReceptionistReply(body);
    return {
      recommendation: {
        title: body.clientConfig?.businessName ?? "Clinic assistant",
        summary: receptionist.reply,
      },
      reply: receptionist.reply,
      source: receptionist.source,
    };
  }

  const fromGemini = await geminiRecommendation(body);
  if (fromGemini) return { recommendation: fromGemini, source: "gemini" };

  const fromGroq = await groqRecommendation(body);
  if (fromGroq) return { recommendation: fromGroq, source: "groq" };

  return {
    recommendation: fallbackClientRecommendation(body),
    source: "fallback",
  };
}