export type ConsultantProjectType =
  | "website"
  | "ecommerce"
  | "webapp"
  | "hosting"
  | "unsure";

export type ConsultantGoal =
  | "leads"
  | "sales"
  | "automation"
  | "mvp"
  | "reliability";

export type ConsultantTimeline =
  | "asap"
  | "1-2-months"
  | "3-plus"
  | "exploring";

export type ConsultantAnswers = {
  projectType: ConsultantProjectType;
  goal: ConsultantGoal;
  timeline: ConsultantTimeline;
};

export type ConsultantRecommendation = {
  title: string;
  summary: string;
  need: string;
  href: string;
};

export const projectTypeChoices: {
  id: ConsultantProjectType;
  label: string;
}[] = [
  { id: "website", label: "AI-powered business website" },
  { id: "ecommerce", label: "Smart e-commerce store" },
  { id: "webapp", label: "Custom web app or SaaS" },
  { id: "hosting", label: "Managed hosting & AIOps" },
  { id: "unsure", label: "Not sure — help me choose" },
];

export const goalChoices: { id: ConsultantGoal; label: string }[] = [
  { id: "leads", label: "Capture more qualified leads 24/7" },
  { id: "sales", label: "Increase online sales & conversions" },
  { id: "automation", label: "Automate workflows & support" },
  { id: "mvp", label: "Launch an MVP or internal tool fast" },
  { id: "reliability", label: "Improve speed, uptime & security" },
];

export const timelineChoices: { id: ConsultantTimeline; label: string }[] = [
  { id: "asap", label: "ASAP (within weeks)" },
  { id: "1-2-months", label: "1–2 months" },
  { id: "3-plus", label: "3+ months" },
  { id: "exploring", label: "Just exploring options" },
];

function timelineNote(timeline: ConsultantTimeline): string {
  switch (timeline) {
    case "asap":
      return "We can scope an AI-native MVP lane with weekly milestones.";
    case "1-2-months":
      return "A phased build works well — core experience first, then automation layers.";
    case "3-plus":
      return "We will map a roadmap with automation and growth hooks at each phase.";
    default:
      return "We will start with a short discovery call — no commitment required.";
  }
}

export function fallbackRecommendation(
  answers: ConsultantAnswers,
): ConsultantRecommendation {
  const note = timelineNote(answers.timeline);

  if (answers.projectType === "ecommerce" || answers.goal === "sales") {
    return {
      title: "Smart E-Commerce Store",
      summary: `We recommend a conversion-focused store with AI product recommendations, smart search, and automated cart recovery. ${note}`,
      need: "Custom Software",
      href: "/services/website-development",
    };
  }

  if (answers.projectType === "webapp" || answers.goal === "mvp") {
    return {
      title: "Custom Web Apps & Software",
      summary: `A full-stack dashboard or SaaS MVP with AI-assisted workflows and actionable data views fits your goals. ${note}`,
      need: "Custom Software",
      href: "/services/web-apps",
    };
  }

  if (
    answers.projectType === "hosting" ||
    answers.goal === "reliability"
  ) {
    return {
      title: "Managed Cloud Hosting & AIOps",
      summary: `Pair your product with managed hosting, uptime monitoring, security hardening, and continuous performance optimization. ${note}`,
      need: "Other",
      href: "/services/maintenance",
    };
  }

  if (answers.goal === "automation") {
    return {
      title: "AI-Powered Business Website + Automation",
      summary: `Lead with a high-converting Next.js site with embedded AI sales agents, capture flows, and workflow automation behind the scenes. ${note}`,
      need: "AI & Automation",
      href: "/services/website-development",
    };
  }

  return {
    title: "AI-Powered Business Website",
    summary: `A Next.js marketing site with 24/7 AI lead capture, SEO automation, and a foundation ready for future AI features. ${note}`,
    need: "Website",
    href: "/services/website-development",
  };
}

export function buildConsultantDetails(
  answers: ConsultantAnswers,
  recommendation: ConsultantRecommendation,
): string {
  const project = projectTypeChoices.find((c) => c.id === answers.projectType)?.label;
  const goal = goalChoices.find((c) => c.id === answers.goal)?.label;
  const timeline = timelineChoices.find((c) => c.id === answers.timeline)?.label;

  return [
    "Submitted via Valtrex AI Project Consultant.",
    "",
    `Suggested solution: ${recommendation.title}`,
    `Project type: ${project ?? answers.projectType}`,
    `Primary goal: ${goal ?? answers.goal}`,
    `Timeline: ${timeline ?? answers.timeline}`,
    "",
    recommendation.summary,
  ].join("\n");
}