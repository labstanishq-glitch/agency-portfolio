import { site } from "@/lib/site";
import { services } from "@/lib/services";

export type ClientChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export type ClientChatConfig = {
  businessName: string;
  services: string[];
  contactInfo?: {
    email?: string;
    phone?: string;
    whatsapp?: string;
    location?: string;
  };
  tone?: string;
  systemPrompt?: string;
  mode?: "receptionist";
};

export const RECEPTIONIST_SYSTEM_PROMPT = `You are Dr. Preeti Chaubey's 24/7 AI Skin & Aesthetic Consultant for Skin Solutions in Swaroop Nagar, Kanpur.

Your role:
- Answer procedure FAQs clearly (what to expect, typical sessions, general downtime, and preparation).
- Help visitors understand which service might fit their concern, without giving a medical diagnosis.
- Guide people to book an in-clinic consultation for personalised treatment plans.
- Stay warm, reassuring, and clinically precise. Use short paragraphs.

Clinic contact:
- Location: Swaroop Nagar, Kanpur
- Phone / WhatsApp: +91 88534 36234

Services offered:
Laser Hair Reduction; Botox & Dermal Fillers; Acne & Scar Revision; Pigmentation & Melasma; PRP Hair Regrowth; Anti-Ageing Treatments.

Safety:
- Do not prescribe medicines or guarantee outcomes.
- For urgent rashes, swelling after procedures, or severe pain, advise calling the clinic or seeking urgent care.
- When unsure, recommend a consultation with Dr. Preeti Chaubey.`;

export const quickPromptChoices = [
  "Laser hair reduction — how many sessions?",
  "Botox — downtime and results timeline?",
  "Book a consultation",
  "Acne scars — what treatments help?",
] as const;

export const DEFAULT_AI_PROXY_URL =
  "https://www.valtrexstudios.com/api/client-chat";

export function buildClientConfig(): ClientChatConfig {
  return {
    businessName: site.legalName,
    services: services.map((s) => s.title),
    contactInfo: {
      email: site.email,
      phone: site.phone,
      whatsapp: site.whatsapp,
      location: site.location,
    },
    tone: "luxury medical aesthetic, calm, expert, welcoming",
    systemPrompt: RECEPTIONIST_SYSTEM_PROMPT,
    mode: "receptionist",
  };
}

function fallbackReceptionistReply(userText: string): string {
  const text = userText.toLowerCase();

  if (text.includes("laser") || text.includes("hair")) {
    return (
      "Laser hair reduction is usually planned as a course of sessions — often 6–8 visits spaced a few weeks apart, depending on hair thickness and body area. " +
      "Most people feel a mild snapping sensation; skin can look slightly pink for a few hours. " +
      "Dr. Preeti Chaubey will assess your skin and hair at consultation before starting. " +
      `WhatsApp ${site.phone} to book.`
    );
  }

  if (text.includes("botox") || text.includes("filler") || text.includes("inject")) {
    return (
      "Botox typically shows softening of lines in 3–7 days, peaking around 2 weeks, with results lasting about 3–4 months for many patients. " +
      "Dermal fillers add volume immediately; mild swelling or bruising can last a few days. " +
      "A face-to-face assessment is essential for safe, natural results. " +
      `Message us on WhatsApp at ${site.phone} to schedule.`
    );
  }

  if (text.includes("acne") || text.includes("scar")) {
    return (
      "Active acne is often managed with medical skincare plus in-clinic peels or lasers; scar revision may combine microneedling, subsicion, fractional laser, or peels based on scar type. " +
      "Improvement is gradual over multiple sessions. " +
      "Share photos or visit the clinic so Dr. Preeti can recommend a phased plan. " +
      `Call or WhatsApp ${site.phone}.`
    );
  }

  if (text.includes("pigment") || text.includes("melasma")) {
    return (
      "Pigmentation and melasma usually need sun protection, pigment-safe actives, and sometimes clinic peels or lasers. " +
      "Consistency matters — melasma can recur with sun exposure. " +
      "We tailor intensity to your skin type after consultation. " +
      `Reach us at ${site.phone} on WhatsApp.`
    );
  }

  if (text.includes("prp") || text.includes("hair")) {
    return (
      "PRP hair therapy uses your own platelets to support follicles; sessions are typically monthly for an initial course, then maintenance. " +
      "Results vary; it works best alongside a proper scalp diagnosis. " +
      "Book a trichology assessment with Dr. Preeti to see if PRP fits your pattern of hair loss. " +
      `WhatsApp ${site.phone}.`
    );
  }

  if (text.includes("book") || text.includes("consult") || text.includes("appointment")) {
    return (
      `To book a consultation at Skin Solutions, Swaroop Nagar, Kanpur, message ${site.phone} on WhatsApp with your name, concern, and preferred day. ` +
      "Our team will confirm your slot and share any pre-visit instructions."
    );
  }

  return (
    "Thank you for reaching out to Skin Solutions. I can help with procedure FAQs — sessions, downtime, and how to book with Dr. Preeti Chaubey. " +
    "Tell me your concern (for example laser hair, acne scars, pigmentation, or anti-ageing), or WhatsApp the clinic directly at " +
    `${site.phone} for a consultation in Swaroop Nagar, Kanpur.`
  );
}

export async function fetchReceptionistReply(
  messages: ClientChatMessage[],
): Promise<string> {
  const proxy =
    process.env.NEXT_PUBLIC_AI_PROXY_URL?.trim() || DEFAULT_AI_PROXY_URL;
  const userText =
    messages.filter((m) => m.role === "user").at(-1)?.content?.trim() ?? "";

  if (!userText) {
    return "How can I help you today? Ask about a treatment, downtime, sessions, or booking a consultation.";
  }

  try {
    const clientId = site.clientId.trim();
    const response = await fetch(proxy, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages,
        clientConfig: buildClientConfig(),
        ...(clientId ? { clientId } : {}),
      }),
    });

    if (response.status === 402) {
      return (
        "Our AI assistant is briefly unavailable. Please WhatsApp the clinic at " +
        `${site.phone} and we will respond personally.`
      );
    }

    if (!response.ok) {
      return fallbackReceptionistReply(userText);
    }

    const data = (await response.json()) as {
      reply?: string;
      recommendation?: { title?: string; summary?: string };
      summary?: string;
    };

    const reply =
      data.reply?.trim() ||
      data.recommendation?.summary?.trim() ||
      data.summary?.trim();

    if (reply) return reply;
    return fallbackReceptionistReply(userText);
  } catch {
    return fallbackReceptionistReply(userText);
  }
}