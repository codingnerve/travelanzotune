import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "../components/ContactForm";
import { PageHero } from "../components/ui";
import {
  BRAND_NAME,
  COMPANY_ADDRESS_LINE1,
  COMPANY_ADDRESS_LINE2,
  COMPANY_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  SUPPORT_EMAIL,
} from "../data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${BRAND_NAME} 24/7 at ${PHONE_DISPLAY} for car rental bookings, satellite radio activation, and support.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact Us"
        eyebrow="Book & Tune In"
        title="Let's get you on the road"
        intro="Call for the fastest help, or send a request and a concierge specialist will get back to you."
      />

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="space-y-4">
          <a
            href={PHONE_HREF}
            className="block rounded-[2rem] bg-forest-900 p-8 text-cream signal-rings transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-forest-950">
              <Phone className="h-6 w-6" />
            </span>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-cream/60">24/7 Toll-Free Support</p>
            <p className="mt-1 font-display text-3xl font-bold text-gold-400 sm:text-4xl">{PHONE_DISPLAY}</p>
            <p className="mt-2 text-sm text-cream/70">Fastest way to book, activate, or change anything.</p>
          </a>
          <InfoCard icon={<Mail className="h-5 w-5" />} label="Email Support">
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-forest-900 hover:text-gold-600">
              {SUPPORT_EMAIL}
            </a>
          </InfoCard>
          <InfoCard icon={<Clock className="h-5 w-5" />} label="Hours">
            Phone: 24 hours, 7 days a week
            <br />
            Email: replies within one business day
          </InfoCard>
          <InfoCard icon={<MapPin className="h-5 w-5" />} label={COMPANY_NAME}>
            {COMPANY_ADDRESS_LINE1}
            <br />
            {COMPANY_ADDRESS_LINE2}
          </InfoCard>
        </div>

        <div id="request" className="scroll-mt-32 rounded-[2rem] border border-line bg-card p-7 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-forest-900 sm:text-3xl">Send a request</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Tell us about your trip or your radio, and we&apos;ll follow up with options and pricing.
          </p>
          <div className="mt-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-3xl border border-line bg-card p-6">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">{icon}</span>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">{label}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink">{children}</p>
      </div>
    </div>
  );
}
