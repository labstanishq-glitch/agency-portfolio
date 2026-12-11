import { site } from "@/lib/site";
import { services } from "@/lib/services";

export type ConsultantAnswers = {
  projectType: string;
  goal: string;
  timeline: string;
};

export type ConsultantRecommendation = {
  title: string;
  summary: string;
};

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
  };
  tone?: string;
};

export const projectTypeChoices = [
  "Business website",
  "Online store",
  "Web app / dashboard",
  "Not sure yet",
] as const;

export const goalChoices = [
  "More leads",
  "More sales",
  "Save time with automation",
  "Launch quickly",
] as const;

export const timelineChoices = [
  "ASAP",
  "1–2 months",
  "3+ months",
  "Exploring",
] as const;

/** Default Valtrex-hosted proxy for all Hostinger static client sites. */
export const DEFAULT_AI_PROXY_URL =
  "https://valtrexstudios.com/api/client-chat";

export function buildClientConfig(): ClientChatConfig {
  return {
    businessName: site.name,
    services: services.map((s) => s.title),
    contactInfo: {
      email: site.email,
      phone: site.phone,
      whatsapp: site.whatsapp,
    },
    tone: "professional, helpful, on-brand",
  };
}

export function answersToMessages(
  answers: ConsultantAnswers,
): ClientChatMessage[] {
  return [
    {
      role: "user",
      content: `Project: ${answers.projectType}\nGoal: ${answers.goal}\nTimeline: ${answers.timeline}`,
    },
  ];
}

export function fallbackRecommendation(
  answers: ConsultantAnswers,
): ConsultantRecommendation {
  if (answers.projectType.includes("store") || answers.goal.includes("sales")) {
    return {
      title: "Smart E-Commerce Build",
      summary:
        "We recommend a conversion-focused store with product pages, cart, and recovery flows.",
    };
  }
  if (
    answers.projectType.toLowerCase().includes("app") ||
    answers.goal.toLowerCase().includes("launch")
  ) {
    return {
      title: "Custom Web Application",
      summary:
        "A focused MVP with the core workflow your team needs first, then iterate from real usage.",
    };
  }
  if (answers.goal.includes("automation")) {
    return {
      title: "Website + Automation",
      summary:
        "Lead with a fast marketing site plus enquiry routing and follow-up automation.",
    };
  }
  return {
    title: "High-Converting Business Website",
    summary:
      "A mobile-first site with clear offers, trust signals, and always-on contact options.",
  };
}

export async function fetchRecommendation(
  answers: ConsultantAnswers,
): Promise<ConsultantRecommendation> {
  const proxy =
    process.env.NEXT_PUBLIC_AI_PROXY_URL?.trim() || DEFAULT_AI_PROXY_URL;

  try {
    const clientId = site.clientId.trim();
    const response = await fetch(proxy, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: answersToMessages(answers),
        clientConfig: buildClientConfig(),
        answers,
        ...(clientId ? { clientId } : {}),
      }),
    });
    if (response.status === 402) {
      const paused = (await response.json().catch(() => null)) as {
        reason?: string;
      } | null;
      if (paused?.reason === "service_paused") {
        return {
          title: "Service paused",
          summary:
            "This assistant is paused until the monthly retainer is settled. Message the studio and we will restore it once the payment clears.",
        };
      }
      return fallbackRecommendation(answers);
    }
    if (!response.ok) return fallbackRecommendation(answers);
    const data = (await response.json()) as {
      recommendation?: ConsultantRecommendation;
      title?: string;
      summary?: string;
    };
    const title = data.recommendation?.title ?? data.title;
    const summary = data.recommendation?.summary ?? data.summary;
    if (!title || !summary) return fallbackRecommendation(answers);
    return { title, summary };
  } catch {
    return fallbackRecommendation(answers);
  }
}