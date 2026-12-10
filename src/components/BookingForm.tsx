"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  BOOKING_PREFILL_EVENT,
  clearBookingPrefill,
  readBookingPrefill,
} from "@/lib/bookingPrefill";
import { contactMethods, needOptions, site } from "@/lib/data";
import { buildWhatsAppEnquiryUrl } from "@/lib/enquiryWhatsApp";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  need: string;
  details: string;
  contactMethod: string;
};

const initial: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  need: "",
  details: "",
  contactMethod: "Either",
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.need) errors.need = "Please select what you need.";
  if (!values.details.trim()) errors.details = "Tell us a bit about your project.";
  if (!values.contactMethod) errors.contactMethod = "Choose a contact method.";
  return errors;
}

const inputClass =
  "w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-light-cream placeholder:text-muted/55 outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent/70 focus:ring-2 focus:ring-accent/15";

const labelClass = "mb-2 block text-[0.8125rem] font-medium text-light-cream/95";

type SubmitSuccess = {
  emailDelivered: boolean;
  whatsappUrl: string;
  enquiryId: string;
};

export function BookingForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmitSuccess | null>(null);

  useEffect(() => {
    const applyPrefill = () => {
      const prefill = readBookingPrefill();
      if (!prefill) return;
      clearBookingPrefill();
      setValues((current) => ({
        ...current,
        name: prefill.name ?? current.name,
        email: prefill.email ?? current.email,
        phone: prefill.phone ?? current.phone,
        need: prefill.need ?? current.need,
        details: prefill.details ?? current.details,
        contactMethod: prefill.contactMethod ?? current.contactMethod,
      }));
    };

    const initialTimer = window.setTimeout(applyPrefill, 0);
    window.addEventListener(BOOKING_PREFILL_EVENT, applyPrefill);
    return () => {
      window.clearTimeout(initialTimer);
      window.removeEventListener(BOOKING_PREFILL_EVENT, applyPrefill);
    };
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess(null);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitError(null);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const whatsappFallback = () =>
      buildWhatsAppEnquiryUrl({
        enquiryId: "pending",
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim() || null,
        phone: values.phone.trim() || null,
        need: values.need,
        details: values.details.trim(),
        contactMethod: values.contactMethod,
      });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      let data: {
        ok?: boolean;
        emailDelivered?: boolean;
        whatsappUrl?: string;
        enquiryId?: string;
        reason?: string;
      } = {};

      try {
        data = (await response.json()) as typeof data;
      } catch {
        /* non-JSON error body */
      }

      if (!response.ok || !data.ok || !data.whatsappUrl || !data.enquiryId) {
        setSubmitError(
          "We could not reach the server. Tap WhatsApp below or email us directly.",
        );
        setSuccess({
          emailDelivered: false,
          whatsappUrl: whatsappFallback(),
          enquiryId: "offline",
        });
        return;
      }

      setSuccess({
        emailDelivered: Boolean(data.emailDelivered),
        whatsappUrl: data.whatsappUrl,
        enquiryId: data.enquiryId,
      });
      setValues(initial);
    } catch {
      setSubmitError(
        "Connection failed. Your details are not lost — use WhatsApp to send the same enquiry.",
      );
      setSuccess({
        emailDelivered: false,
        whatsappUrl: whatsappFallback(),
        enquiryId: "offline",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-5 border border-border bg-background/40 p-5 sm:grid-cols-2 sm:gap-6 sm:p-8"
      noValidate
    >
      <div>
        <label htmlFor="name" className={labelClass}>
          Name <span className="text-accent">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className={inputClass}
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-1.5 text-xs text-accent">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Business / Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          className={inputClass}
          value={values.company}
          onChange={(e) => setValues({ ...values, company: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email <span className="text-accent">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          value={values.email}
          onChange={(e) => setValues({ ...values, email: e.target.value })}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? (
          <p id="email-error" className="mt-1.5 text-xs text-accent">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          WhatsApp / Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={inputClass}
          value={values.phone}
          onChange={(e) => setValues({ ...values, phone: e.target.value })}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="need" className={labelClass}>
          What do you need? <span className="text-accent">*</span>
        </label>
        <select
          id="need"
          name="need"
          className={`${inputClass} appearance-none`}
          value={values.need}
          onChange={(e) => setValues({ ...values, need: e.target.value })}
          aria-invalid={Boolean(errors.need)}
          aria-describedby={errors.need ? "need-error" : undefined}
        >
          <option value="">Select an option</option>
          {needOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.need ? (
          <p id="need-error" className="mt-1.5 text-xs text-accent">
            {errors.need}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="details" className={labelClass}>
          Project details <span className="text-accent">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          className={`${inputClass} min-h-[120px] resize-y`}
          value={values.details}
          onChange={(e) => setValues({ ...values, details: e.target.value })}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "details-error" : undefined}
        />
        {errors.details ? (
          <p id="details-error" className="mt-1.5 text-xs text-accent">
            {errors.details}
          </p>
        ) : null}
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={labelClass}>Preferred contact method</legend>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
          {contactMethods.map((method) => (
            <label
              key={method}
              className="flex cursor-pointer items-center gap-2.5 text-[0.875rem] text-muted"
            >
              <input
                type="radio"
                name="contactMethod"
                value={method}
                checked={values.contactMethod === method}
                onChange={(e) =>
                  setValues({ ...values, contactMethod: e.target.value })
                }
                className="h-3.5 w-3.5 accent-[#FF6D1F]"
              />
              {method}
            </label>
          ))}
        </div>
      </fieldset>

      {success ? (
        <div
          role="status"
          className="space-y-4 rounded-sm border border-border bg-background/60 p-4 sm:col-span-2"
        >
          <p className="text-sm leading-relaxed text-light-cream/95">
            {success.emailDelivered
              ? "Thanks — your enquiry was sent. We will reply shortly."
              : "Thanks — your enquiry was recorded. Email delivery is not configured yet, so please confirm on WhatsApp (one tap) so we see it immediately."}
          </p>
          {!success.emailDelivered || success.enquiryId === "offline" ? (
            <a
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#25D366] px-6 py-3 text-sm font-medium text-[#0B0D0F] transition-opacity hover:opacity-95 sm:w-auto"
            >
              Send directly on WhatsApp ({site.phone})
            </a>
          ) : null}
        </div>
      ) : null}

      {submitError ? (
        <p role="alert" className="text-sm leading-relaxed text-accent sm:col-span-2">
          {submitError}
        </p>
      ) : null}

      <div className="flex sm:col-span-2 sm:justify-start">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-sm bg-accent px-8 py-3 text-sm font-medium text-[#0B0D0F] transition-colors duration-200 hover:bg-[#ff7d35] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
