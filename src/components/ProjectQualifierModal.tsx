"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  LayoutGrid,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  buildQualifierWhatsAppUrl,
  type QualifierAnswers,
  qualifierBudgetOptions,
  qualifierServiceOptions,
  qualifierTimelineOptions,
} from "@/lib/projectQualifier";

const inputClass =
  "w-full rounded-md border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-light-cream placeholder:text-zinc-500 outline-none backdrop-blur-sm transition-[border-color,box-shadow] duration-300 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/15";

const labelClass = "mb-2 block text-[0.8125rem] font-medium text-light-cream/95";

const serviceIcons = {
  "web-dev": Sparkles,
  ecom: ShoppingBag,
  "web-apps": LayoutGrid,
  custom: Code2,
} as const;

type StepIndex = 1 | 2 | 3 | 4;

type ProjectQualifierModalProps = {
  open: boolean;
  onClose: (options?: { showRecoveryPill?: boolean }) => void;
};

type FormErrors = Partial<Pick<QualifierAnswers, "name" | "phone">>;

function validateContact(
  name: string,
  phone: string,
): FormErrors {
  const errors: FormErrors = {};
  if (!name.trim()) errors.name = "Your name is required.";
  const digits = phone.replace(/\D/g, "");
  if (!phone.trim()) {
    errors.phone = "WhatsApp or phone number is required.";
  } else if (digits.length < 10) {
    errors.phone = "Enter a valid phone number.";
  }
  return errors;
}

export function ProjectQualifierModal({
  open,
  onClose,
}: ProjectQualifierModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState<StepIndex>(1);
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const reset = () => {
    setStep(1);
    setService("");
    setBudget("");
    setTimeline("");
    setName("");
    setPhone("");
    setEmail("");
    setErrors({});
    setSubmitting(false);
    setWhatsappUrl(null);
    setSubmitError(null);
  };

  const handleClose = (showRecoveryPill = true) => {
    onClose({ showRecoveryPill });
    window.setTimeout(reset, 280);
  };

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose({ showRecoveryPill: true });
        window.setTimeout(reset, 280);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const progress = (step / 4) * 100;

  const goBack = () => {
    if (step === 1) return;
    setStep((current) => (current - 1) as StepIndex);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateContact(name, phone);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const answers: QualifierAnswers = {
      service,
      budget,
      timeline,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    };

    setSubmitting(true);
    setSubmitError(null);

    const waUrl = buildQualifierWhatsAppUrl(answers);
    setWhatsappUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    const details = [
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      "",
      "Submitted via Project Qualifier modal.",
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: answers.name,
          phone: answers.phone,
          email: answers.email || undefined,
          need: answers.service,
          details,
          contactMethod: "WhatsApp",
          source: "project_qualifier",
          service: answers.service,
          budget: answers.budget,
          timeline: answers.timeline,
        }),
      });
    } catch {
      setSubmitError(
        "We opened WhatsApp, but the email ping may have failed. Send the message or tap the link below.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 pb-28 sm:items-center sm:p-6 sm:pb-6">
          <motion.button
            type="button"
            aria-label="Close project qualifier"
            className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => handleClose()}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="glass-card relative z-10 flex max-h-[min(88vh,720px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border-white/10 shadow-[0_28px_90px_rgba(0,0,0,0.55),0_0_0_1px_rgba(249,115,22,0.12)]"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="px-6 pb-1 pt-5 sm:px-7 sm:pt-6"
              initial={false}
            >
              <motion.div
                className="h-1 w-full overflow-hidden rounded-full bg-border/70"
                role="progressbar"
                aria-valuenow={step}
                aria-valuemin={1}
                aria-valuemax={4}
              >
                <motion.div
                  className="h-full rounded-full bg-[#f97316]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </motion.div>
            </motion.div>

            <div className="flex items-start justify-between gap-4 px-6 py-4 sm:px-7">
              <div>
                <p className="text-[0.6875rem] font-medium tracking-[0.16em] text-[#f97316] uppercase">
                  Step {step} of 4
                </p>
                <h2
                  id={titleId}
                  className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-light-cream sm:text-[1.35rem]"
                >
                  {step === 1
                    ? "What do you need?"
                    : step === 2
                      ? "What's your budget?"
                      : step === 3
                        ? "When do you want to start?"
                        : "Where should we send your roadmap & quote?"}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => handleClose()}
                className="shrink-0 rounded-sm border border-border/80 p-2 text-muted transition-colors hover:border-light-cream/30 hover:text-light-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
                aria-label="Close"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 sm:px-7 sm:pb-7">
              {whatsappUrl ? (
                <div
                  className="rounded-lg border border-[#f97316]/30 bg-[#f97316]/[0.07] p-6 text-center sm:p-8"
                  role="status"
                >
                  <p className="font-display text-lg font-semibold text-light-cream">
                    You&apos;re almost done
                  </p>
                  <p className="mx-auto mt-3 max-w-sm text-[0.875rem] leading-relaxed text-muted">
                    WhatsApp should open with your project summary. Send the
                    message so we can reply with your roadmap and quote on{" "}
                    <span className="text-light-cream/90">+91 94342 62225</span>.
                  </p>
                  {submitError ? (
                    <p className="mx-auto mt-3 max-w-sm text-xs text-[#f97316]">
                      {submitError}
                    </p>
                  ) : null}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center rounded-sm bg-[#f97316] px-6 py-3 text-sm font-medium text-[#0B0D0F] transition-colors hover:bg-[#ff7d35] sm:w-auto"
                  >
                    Open WhatsApp again →
                  </a>
                  <button
                    type="button"
                    className="mt-4 text-[0.8125rem] font-medium text-muted transition-colors hover:text-light-cream"
                    onClick={() => handleClose(false)}
                  >
                    Close
                  </button>
                </div>
              ) : step === 4 ? (
                <form onSubmit={onSubmit} className="space-y-5" noValidate>
                  <div>
                    <label htmlFor="qualifier-name" className={labelClass}>
                      Your Name <span className="text-[#f97316]">*</span>
                    </label>
                    <input
                      id="qualifier-name"
                      type="text"
                      autoComplete="name"
                      className={inputClass}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? (
                      <p className="mt-1.5 text-xs text-[#f97316]">{errors.name}</p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="qualifier-phone" className={labelClass}>
                      WhatsApp / Phone Number{" "}
                      <span className="text-[#f97316]">*</span>
                    </label>
                    <input
                      id="qualifier-phone"
                      type="tel"
                      autoComplete="tel"
                      className={inputClass}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? (
                      <p className="mt-1.5 text-xs text-[#f97316]">{errors.phone}</p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="qualifier-email" className={labelClass}>
                      Email <span className="text-muted">(optional)</span>
                    </label>
                    <input
                      id="qualifier-email"
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#f97316] px-6 py-3 text-sm font-medium text-[#0B0D0F] transition-colors hover:bg-[#ff7d35] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {submitting ? "Sending…" : "Send to My Phone & WhatsApp"}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center justify-center gap-1.5 text-[0.8125rem] font-medium text-muted transition-colors hover:text-light-cream"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                      Back
                    </button>
                  </div>
                </form>
              ) : (
                <ul className="grid gap-2.5 sm:gap-3">
                  {step === 1
                    ? qualifierServiceOptions.map((option) => {
                        const Icon =
                          serviceIcons[option.id as keyof typeof serviceIcons];
                        const selected = service === option.title;
                        return (
                          <li key={option.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setService(option.title);
                                setStep(2);
                              }}
                              className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3.5 text-left transition-all duration-300 ${
                                selected
                                  ? "border-orange-500/50 bg-orange-500/[0.08] shadow-[0_0_24px_rgba(249,115,22,0.08)]"
                                  : "border-white/10 bg-zinc-950/40 hover:border-orange-500/40 hover:bg-zinc-900/50"
                              }`}
                            >
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#f97316]/25 bg-[#f97316]/10 text-[#f97316]">
                                <Icon className="h-4 w-4" aria-hidden />
                              </span>
                              <span>
                                <span className="block text-sm font-medium text-light-cream">
                                  {option.title}
                                </span>
                                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">
                                  {option.description}
                                </span>
                              </span>
                            </button>
                          </li>
                        );
                      })
                    : null}
                  {step === 2
                    ? qualifierBudgetOptions.map((option) => {
                        const selected = budget === option.title;
                        return (
                          <li key={option.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setBudget(option.title);
                                setStep(3);
                              }}
                              className={`w-full rounded-lg border px-4 py-3.5 text-left transition-all duration-300 ${
                                selected
                                  ? "border-orange-500/50 bg-orange-500/[0.08]"
                                  : "border-white/10 bg-zinc-950/40 hover:border-orange-500/40 hover:bg-zinc-900/50"
                              }`}
                            >
                              <span className="block text-sm font-medium text-light-cream">
                                {option.title}
                              </span>
                              <span className="mt-0.5 block text-[0.8125rem] text-muted">
                                {option.description}
                              </span>
                            </button>
                          </li>
                        );
                      })
                    : null}
                  {step === 3
                    ? qualifierTimelineOptions.map((option) => {
                        const selected = timeline === option.title;
                        return (
                          <li key={option.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setTimeline(option.title);
                                setStep(4);
                              }}
                              className={`w-full rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-all duration-300 ${
                                selected
                                  ? "border-orange-500/50 bg-orange-500/[0.08] text-light-cream"
                                  : "border-white/10 bg-zinc-950/40 text-light-cream hover:border-orange-500/40 hover:bg-zinc-900/50"
                              }`}
                            >
                              {option.title}
                            </button>
                          </li>
                        );
                      })
                    : null}
                </ul>
              )}

              {step > 1 && step < 4 && !whatsappUrl ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-muted transition-colors hover:text-light-cream"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                  Back
                </button>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}