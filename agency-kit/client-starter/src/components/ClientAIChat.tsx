"use client";

import { useId, useState } from "react";
import { Bot, MessageCircle, X } from "lucide-react";
import {
  fetchRecommendation,
  goalChoices,
  projectTypeChoices,
  timelineChoices,
  type ConsultantAnswers,
  type ConsultantRecommendation,
} from "@/lib/aiConsultant";
import { site } from "@/lib/site";

type Step = "project" | "goal" | "timeline" | "result";

export function ClientAIChat() {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("project");
  const [answers, setAnswers] = useState<Partial<ConsultantAnswers>>({});
  const [recommendation, setRecommendation] =
    useState<ConsultantRecommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setStep("project");
    setAnswers({});
    setRecommendation(null);
    setLoading(false);
  };

  const close = () => {
    setOpen(false);
    reset();
  };

  const onTimeline = async (timeline: string) => {
    const complete: ConsultantAnswers = {
      projectType: answers.projectType ?? projectTypeChoices[0],
      goal: answers.goal ?? goalChoices[0],
      timeline,
    };
    setAnswers(complete);
    setLoading(true);
    const result = await fetchRecommendation(complete);
    setRecommendation(result);
    setLoading(false);
    setStep("result");
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex justify-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))] pointer-events-none">
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        {open ? (
          <div
            id={panelId}
            role="dialog"
            aria-labelledby={`${panelId}-title`}
            aria-modal="true"
            className="w-[min(100vw-2rem,22rem)] overflow-hidden rounded-xl border border-border bg-background shadow-2xl"
          >
            <header className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-accent">
                  {site.aiAssistantName}
                </p>
                <h2
                  id={`${panelId}-title`}
                  className="text-sm font-semibold text-foreground"
                >
                  Quick project match
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="max-h-[min(70vh,24rem)] overflow-y-auto p-4">
              {step === "project" ? (
                <ChoiceList
                  title="What are you building?"
                  choices={projectTypeChoices}
                  onPick={(value) => {
                    setAnswers((a) => ({ ...a, projectType: value }));
                    setStep("goal");
                  }}
                />
              ) : null}

              {step === "goal" ? (
                <ChoiceList
                  title="Primary goal?"
                  choices={goalChoices}
                  onPick={(value) => {
                    setAnswers((a) => ({ ...a, goal: value }));
                    setStep("timeline");
                  }}
                />
              ) : null}

              {step === "timeline" ? (
                loading ? (
                  <p className="text-sm text-muted">Finding the best fit…</p>
                ) : (
                  <ChoiceList
                    title="Timeline?"
                    choices={timelineChoices}
                    onPick={(value) => void onTimeline(value)}
                  />
                )
              ) : null}

              {step === "result" && recommendation ? (
                <div className="rounded-sm border border-accent/30 bg-accent/10 p-4">
                  <p className="font-semibold text-foreground">
                    {recommendation.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {recommendation.summary}
                  </p>
                  <a
                    href="#contact"
                    onClick={close}
                    className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-accent text-sm font-medium text-[#0b0d0f]"
                  >
                    Continue to contact form
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => (open ? close() : setOpen(true))}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-[#0b0d0f] shadow-lg"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={
            open ? "Close project assistant" : "Open project assistant"
          }
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <span className="relative">
              <MessageCircle className="h-6 w-6" />
              <Bot className="absolute -right-1 -top-1 h-3.5 w-3.5 text-background" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

function ChoiceList({
  title,
  choices,
  onPick,
}: {
  title: string;
  choices: readonly string[];
  onPick: (value: string) => void;
}) {
  return (
    <>
      <p className="text-sm font-medium text-foreground">{title}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {choices.map((choice) => (
          <li key={choice}>
            <button
              type="button"
              onClick={() => onPick(choice)}
              className="w-full rounded-sm border border-border px-3 py-2.5 text-left text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
            >
              {choice}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}