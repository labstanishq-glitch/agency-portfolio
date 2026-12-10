"use client";

import { useCallback, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, X } from "lucide-react";
import {
  buildConsultantDetails,
  goalChoices,
  projectTypeChoices,
  timelineChoices,
  type ConsultantAnswers,
  type ConsultantGoal,
  type ConsultantProjectType,
  type ConsultantRecommendation,
  type ConsultantTimeline,
} from "@/lib/aiConsultant";
import {
  saveBookingPrefill,
  scrollToBookingSection,
} from "@/lib/bookingPrefill";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { glassInputClass, glassLabelClass } from "@/lib/glassForm";

const choiceClass =
  "w-full rounded-lg border px-3 py-2.5 text-left text-[0.8125rem] leading-snug transition-all duration-300 border-white/10 bg-zinc-950/50 text-zinc-400 hover:border-orange-500/40 hover:bg-zinc-900/50 hover:text-light-cream";

const primaryBtnClass =
  "btn-primary-luxury inline-flex w-full items-center justify-center rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-zinc-950 transition-[color,box-shadow,transform] duration-300 hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60";

type Step = "project" | "goal" | "timeline" | "result" | "contact";

const panelMotion = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 12, scale: 0.98 },
};

export function ValtrexAIChat() {
  const baseId = useId();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("project");
  const [answers, setAnswers] = useState<Partial<ConsultantAnswers>>({});
  const [recommendation, setRecommendation] =
    useState<ConsultantRecommendation | null>(null);
  const [loadingRec, setLoadingRec] = useState(false);
  const [recError, setRecError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const resetFlow = useCallback(() => {
    setStep("project");
    setAnswers({});
    setRecommendation(null);
    setLoadingRec(false);
    setRecError(null);
    setName("");
    setEmail("");
    setPhone("");
    setSubmitting(false);
    setSubmitted(false);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    resetFlow();
  }, [resetFlow]);

  const fetchRecommendation = async (complete: ConsultantAnswers) => {
    setLoadingRec(true);
    setRecError(null);
    try {
      const response = await fetch("/api/ai-consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "recommend", answers: complete }),
      });
      if (!response.ok) throw new Error("request_failed");
      const data = (await response.json()) as {
        recommendation: ConsultantRecommendation;
      };
      setRecommendation(data.recommendation);
      setStep("result");
    } catch {
      setRecError("We could not reach the AI consultant. Please try again.");
    } finally {
      setLoadingRec(false);
    }
  };

  const onSelectProject = (projectType: ConsultantProjectType) => {
    setAnswers((prev) => ({ ...prev, projectType }));
    setStep("goal");
  };

  const onSelectGoal = (goal: ConsultantGoal) => {
    setAnswers((prev) => ({ ...prev, goal }));
    setStep("timeline");
  };

  const onSelectTimeline = (timeline: ConsultantTimeline) => {
    const complete = {
      ...answers,
      timeline,
    } as ConsultantAnswers;
    setAnswers(complete);
    void fetchRecommendation(complete);
  };

  const onSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recommendation) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || (!trimmedEmail && !trimmedPhone)) return;

    setSubmitting(true);

    const complete = answers as ConsultantAnswers;
    const details = buildConsultantDetails(complete, recommendation);

    try {
      await fetch("/api/ai-consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "lead",
          name: trimmedName,
          email: trimmedEmail || undefined,
          phone: trimmedPhone || undefined,
          answers: complete,
          recommendation,
          details,
        }),
      });
    } catch {
      /* Lead delivery is optional when webhook is not configured */
    }

    saveBookingPrefill({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      need: recommendation.need,
      details,
      contactMethod: trimmedPhone ? "WhatsApp / Phone" : "Email",
    });

    setSubmitted(true);
    setSubmitting(false);
    close();
    scrollToBookingSection();
  };

  const stepTitle: Record<Step, string> = {
    project: "What are you building?",
    goal: "What is your primary goal?",
    timeline: "What is your timeline?",
    result: "Recommended for you",
    contact: "Share your details",
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
        <div className="pointer-events-auto flex flex-col items-end gap-3">
          <AnimatePresence>
            {open ? (
              <motion.div
                key="panel"
                id={`${baseId}-panel`}
                role="dialog"
                aria-labelledby={`${baseId}-title`}
                aria-modal="true"
                className="glass-card flex w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-2xl border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.5),0_0_0_1px_rgba(249,115,22,0.12)] sm:w-[24rem]"
                variants={reduced ? undefined : panelMotion}
                initial={reduced ? false : "hidden"}
                animate="visible"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <header className="flex items-start justify-between gap-3 border-b border-white/[0.08] px-4 py-3.5">
                  <div>
                    <p className="eyebrow text-orange-400">Valtrex AI</p>
                    <h2
                      id={`${baseId}-title`}
                      className="mt-1 font-display text-base font-semibold tracking-tight text-light-cream"
                    >
                      Project Consultant
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-zinc-400 transition-colors hover:border-orange-500/35 hover:text-light-cream"
                    aria-label="Close consultant"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </header>

                <div className="max-h-[min(70vh,28rem)] overflow-y-auto px-4 py-4">
                  <p className="text-[0.8125rem] font-medium text-light-cream/90">
                    {stepTitle[step]}
                  </p>

                  {step === "project" ? (
                    <ul className="mt-3 flex flex-col gap-2">
                      {projectTypeChoices.map((choice) => (
                        <li key={choice.id}>
                          <button
                            type="button"
                            onClick={() => onSelectProject(choice.id)}
                            className={choiceClass}
                          >
                            {choice.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {step === "goal" ? (
                    <ul className="mt-3 flex flex-col gap-2">
                      {goalChoices.map((choice) => (
                        <li key={choice.id}>
                          <button
                            type="button"
                            onClick={() => onSelectGoal(choice.id)}
                            className={choiceClass}
                          >
                            {choice.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {step === "timeline" ? (
                    <>
                      {loadingRec ? (
                        <p className="mt-4 text-[0.8125rem] text-zinc-400">
                          Tailoring your AI-native solution…
                        </p>
                      ) : (
                        <ul className="mt-3 flex flex-col gap-2">
                          {timelineChoices.map((choice) => (
                            <li key={choice.id}>
                              <button
                                type="button"
                                onClick={() => onSelectTimeline(choice.id)}
                                className={choiceClass}
                              >
                                {choice.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                      {recError ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              answers.projectType &&
                              answers.goal &&
                              answers.timeline
                            ) {
                              void fetchRecommendation(
                                answers as ConsultantAnswers,
                              );
                            }
                          }}
                          className="mt-3 text-xs text-orange-400 underline-offset-2 hover:underline"
                        >
                          Retry recommendation
                        </button>
                      ) : null}
                    </>
                  ) : null}

                  {step === "result" && recommendation ? (
                    <div className="mt-3 rounded-xl border border-orange-500/30 bg-orange-500/[0.08] p-3.5 shadow-[0_0_24px_rgba(249,115,22,0.08)]">
                      <p className="font-display text-sm font-semibold tracking-tight text-light-cream">
                        {recommendation.title}
                      </p>
                      <p className="mt-2 text-[0.8125rem] leading-relaxed text-zinc-400">
                        {recommendation.summary}
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep("contact")}
                        className={`mt-4 ${primaryBtnClass}`}
                      >
                        Get this scoped — share details
                      </button>
                    </div>
                  ) : null}

                  {step === "contact" && recommendation ? (
                    <form onSubmit={onSubmitContact} className="mt-3 space-y-3">
                      <div>
                        <label
                          htmlFor={`${baseId}-name`}
                          className={`${glassLabelClass} text-xs`}
                        >
                          Name <span className="text-orange-400">*</span>
                        </label>
                        <input
                          id={`${baseId}-name`}
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={glassInputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`${baseId}-email`}
                          className={`${glassLabelClass} text-xs`}
                        >
                          Email
                        </label>
                        <input
                          id={`${baseId}-email`}
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={glassInputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`${baseId}-phone`}
                          className={`${glassLabelClass} text-xs`}
                        >
                          WhatsApp / Phone
                        </label>
                        <input
                          id={`${baseId}-phone`}
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={glassInputClass}
                        />
                      </div>
                      <p className="text-[0.6875rem] leading-relaxed text-zinc-500">
                        Provide email or WhatsApp so we can follow up. You&apos;ll
                        land on the booking form with everything pre-filled.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting || submitted}
                        className={primaryBtnClass}
                      >
                        {submitting ? "Sending…" : "Send & open booking form"}
                      </button>
                    </form>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => (open ? close() : setOpen(true))}
            className="btn-primary-luxury inline-flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/40 bg-accent text-zinc-950 shadow-[0_8px_32px_rgba(249,115,22,0.35)] transition-[transform,box-shadow] duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            aria-expanded={open}
            aria-controls={`${baseId}-panel`}
            aria-label={
              open
                ? "Close Valtrex AI project consultant"
                : "Open Valtrex AI project consultant"
            }
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <span className="relative">
                <MessageCircle className="h-6 w-6" aria-hidden />
                <Bot
                  className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-zinc-950 text-orange-400"
                  aria-hidden
                />
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  );
}