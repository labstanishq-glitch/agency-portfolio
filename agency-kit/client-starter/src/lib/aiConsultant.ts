export type ConsultantAnswers = {
  projectType: string;
  goal: string;
  timeline: string;
};

export type ConsultantRecommendation = {
  title: string;
  summary: string;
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
  const proxy = process.env.NEXT_PUBLIC_AI_PROXY_URL?.trim();
  if (!proxy) return fallbackRecommendation(answers);

  try {
    const response = await fetch(proxy, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (!response.ok) return fallbackRecommendation(answers);
    const data = (await response.json()) as ConsultantRecommendation;
    if (!data.title || !data.summary) return fallbackRecommendation(answers);
    return data;
  } catch {
    return fallbackRecommendation(answers);
  }
}