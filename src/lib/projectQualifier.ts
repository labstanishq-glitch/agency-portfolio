export const PROJECT_QUALIFIER_DISMISS_KEY = "valtrex-qualifier-dismissed";
export const PROJECT_QUALIFIER_AUTO_KEY = "valtrex-qualifier-auto-shown";
export const OPEN_PROJECT_QUALIFIER_EVENT = "valtrex-open-project-qualifier";

export const qualifierServiceOptions = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Business sites & AI-powered landing pages",
  },
  {
    id: "ecom",
    title: "Ecom Website",
    description: "Online stores with payments & AI sales assistant",
  },
  {
    id: "web-apps",
    title: "Web Apps",
    description: "SaaS dashboards, portals & interactive web apps",
  },
  {
    id: "custom",
    title: "Custom Software",
    description: "End-to-end AI workflows, CRM & internal tools",
  },
] as const;

export const qualifierBudgetOptions = [
  {
    id: "starter",
    title: "₹25,000 – ₹45,000 ($499 – $899)",
    description: "Starter AI Launch",
  },
  {
    id: "growth",
    title: "₹45,000 – ₹85,000 ($900 – $1,799)",
    description: "Growth E-com / Web App",
  },
  {
    id: "mvp",
    title: "₹85,000 – ₹1.5L+ ($1,800+)",
    description: "Custom Software / Full MVP",
  },
  {
    id: "unsure",
    title: "Not sure yet — Need guidance",
    description: "We'll recommend the right tier on the call",
  },
] as const;

export const qualifierTimelineOptions = [
  {
    id: "immediate",
    title: "Immediately (Within 48 hours)",
  },
  {
    id: "week",
    title: "This Week / Next 7 Days",
  },
  {
    id: "month",
    title: "Within 2–4 Weeks",
  },
  {
    id: "exploring",
    title: "Just exploring options",
  },
] as const;

export type QualifierAnswers = {
  service: string;
  budget: string;
  timeline: string;
  name: string;
  phone: string;
  email: string;
};

export function buildQualifierWhatsAppUrl(answers: QualifierAnswers): string {
  const text = [
    "Hi Valtrex Studios! New Project Enquiry:",
    `• Need: ${answers.service}`,
    `• Budget: ${answers.budget}`,
    `• Start: ${answers.timeline}`,
    `• Name: ${answers.name}`,
    `• Phone: ${answers.phone}`,
  ].join("\n");

  return `https://wa.me/919434262225?text=${encodeURIComponent(text)}`;
}

export function openProjectQualifier(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_PROJECT_QUALIFIER_EVENT));
}