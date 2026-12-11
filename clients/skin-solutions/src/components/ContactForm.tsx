"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

type ContactFormProps = {
  className?: string;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  details: string;
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  details: "",
};

export function ContactForm({ className = "" }: ContactFormProps) {
  const [values, setValues] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const webhook = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();

    if (webhook) {
      try {
        const response = await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "contact",
            ...values,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!response.ok) {
          setStatus("error");
          return;
        }
        setStatus("sent");
        setValues(initial);
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      "",
      values.details,
    ].join("\n");
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `Enquiry from ${values.name}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus("sent");
  };

  const inputClass =
    "w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent/60";

  return (
    <form onSubmit={onSubmit} className={`grid gap-4 ${className}`} noValidate>
      <h3 className="sr-only">Contact form</h3>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          required
          className={inputClass}
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          className={inputClass}
          value={values.email}
          onChange={(e) => setValues({ ...values, email: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
          Phone / WhatsApp
        </label>
        <input
          id="phone"
          type="tel"
          className={inputClass}
          value={values.phone}
          onChange={(e) => setValues({ ...values, phone: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="details" className="mb-1.5 block text-sm font-medium">
          Concern / preferred visit time
        </label>
        <textarea
          id="details"
          required
          rows={4}
          className={`${inputClass} resize-y`}
          value={values.details}
          onChange={(e) => setValues({ ...values, details: e.target.value })}
        />
      </div>
      {status === "sent" ? (
        <p className="text-sm text-accent" role="status">
          Thanks — your message is on its way.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-400" role="alert">
          Something went wrong. Email us at {site.email}.
        </p>
      ) : null}
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-6 text-sm font-medium text-white hover:bg-accent-hover"
      >
        Send enquiry
      </button>
    </form>
  );
}