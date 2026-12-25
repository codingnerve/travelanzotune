import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronRight, Phone } from "lucide-react";
import { MAIN_PHONE, type PhoneLine } from "../data/site";

export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
        tone === "light"
          ? "border-gold-400/30 bg-gold-400/10 text-gold-300"
          : "border-gold-500/30 bg-gold-100 text-gold-600"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone === "light" ? "bg-gold-400" : "bg-gold-500"}`} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl ${
          tone === "light" ? "text-cream" : "text-forest-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-base leading-relaxed text-pretty ${
            tone === "light" ? "text-cream/75" : "text-ink-soft"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function CallButton({
  label,
  size = "md",
  className = "",
  phone = MAIN_PHONE,
}: {
  label?: string;
  size?: "md" | "lg";
  className?: string;
  phone?: PhoneLine;
}) {
  return (
    <a
      href={phone.href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-500 font-semibold text-forest-950 shadow-[0_6px_20px_rgba(212,165,55,0.35)] transition-all hover:-translate-y-0.5 hover:bg-gold-400 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 ${
        size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm"
      } ${className}`}
    >
      <Phone className={size === "lg" ? "h-4.5 w-4.5" : "h-4 w-4"} />
      <span>{label ?? `Call ${phone.display}`}</span>
    </a>
  );
}

export function LinkButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline-light" | "outline-dark" | "forest";
  className?: string;
}) {
  const styles = {
    primary:
      "bg-gold-500 text-forest-950 hover:bg-gold-400 shadow-[0_6px_20px_rgba(212,165,55,0.3)]",
    forest: "bg-forest-800 text-cream hover:bg-forest-700",
    "outline-light": "border border-cream/30 text-cream hover:border-gold-400 hover:text-gold-300",
    "outline-dark": "border border-forest-800/25 text-forest-900 hover:border-forest-800 hover:bg-forest-50",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 ${styles} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  breadcrumb: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-900 signal-rings">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-cream/55">
          <Link href="/" className="transition-colors hover:text-gold-300">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-cream/90">{breadcrumb}</span>
        </nav>
        <div className="mt-8 max-w-3xl">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-cream text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
      </div>
      <div className="road-line h-0.5 w-full opacity-40" aria-hidden="true" />
    </section>
  );
}

export function CallBand({
  title,
  text,
  phone,
}: {
  title: string;
  text: string;
  phone?: PhoneLine;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest-900 px-6 py-12 signal-rings sm:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-cream text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-cream/75">{text}</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <CallButton size="lg" phone={phone} />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-cream/55">
              Live concierge · 24 hours a day, 7 days a week
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">
      {items.map((item) => (
        <details key={item.q} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-forest-900">
            <span>{item.q}</span>
            <ChevronDown className="faq-chevron h-5 w-5 shrink-0 text-gold-600 transition-transform" />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
