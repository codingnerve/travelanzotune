"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { SUPPORT_EMAIL } from "../data/site";

const SERVICES = ["Car rental booking", "Satellite radio activation", "Bundle: rental + radio", "Existing booking / billing", "Other"];

const fieldClass =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-300/50";

/**
 * No backend yet: on submit the request is handed to the visitor's email app,
 * addressed to the support inbox and pre-filled with the form's answers.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = `${get("service")} request from ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Service: ${get("service")}`,
      `Travel / service dates: ${get("dates") || "-"}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input id="name" name="name" required autoComplete="name" className={fieldClass} placeholder="Jane Doe" />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} placeholder="(555) 000-0000" />
        </Field>
      </div>
      <Field label="Email" htmlFor="email">
        <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@example.com" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="I need help with" htmlFor="service">
          <select id="service" name="service" className={fieldClass} defaultValue={SERVICES[0]}>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Dates (optional)" htmlFor="dates">
          <input id="dates" name="dates" className={fieldClass} placeholder="e.g. Jan 10 – Jan 14" />
        </Field>
      </div>
      <Field label="How can we help?" htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className={fieldClass}
          placeholder="Pickup city, vehicle type, radio ID, or anything else we should know."
        />
      </Field>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 font-semibold text-forest-950 transition-colors hover:bg-gold-400 sm:w-auto"
      >
        Send Request <Send className="h-4 w-4" />
      </button>
      <p className="text-xs text-ink-muted" aria-live="polite">
        {sent
          ? `Your email app should open with your request ready to send to ${SUPPORT_EMAIL}. If it didn't, email us directly or call.`
          : "Submitting opens your email app with your request filled in. Please don't include card numbers."}
      </p>
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-forest-900">
        {label}
      </label>
      {children}
    </div>
  );
}
