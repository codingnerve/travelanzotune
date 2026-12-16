import React from "react";
import type { Metadata } from "next";
import { Headset, Music4, ShieldCheck, Sparkles } from "lucide-react";
import { CallBand, PageHero, SectionHeading } from "../components/ui";
import { BRAND_NAME, COMPANY_NAME, SLOGANS, TAGLINE } from "../data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${BRAND_NAME}, powered by ${COMPANY_NAME}, is an independent car rental concierge and satellite radio subscription service.`,
};

const VALUES = [
  { icon: Sparkles, title: "Everything ready", text: "Car booked, radio active, questions answered—before you turn the key." },
  { icon: ShieldCheck, title: "Transparent pricing", text: "We confirm the total and the terms out loud before anything is booked or activated." },
  { icon: Headset, title: "Real people, 24/7", text: "Every call is answered by a trained specialist, not a phone tree maze." },
  { icon: Music4, title: "Never drive in silence", text: "Great drives deserve a great soundtrack, mile after mile." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero breadcrumb="About Us" eyebrow={`Powered by ${COMPANY_NAME}`} title={TAGLINE} intro={SLOGANS.lifestyle} />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <SectionHeading eyebrow="Our story" title="Two parts of every road trip, finally under one roof" />
        <div className="space-y-4 leading-relaxed text-ink-soft">
          <p>
            Every road trip comes down to two things: the car you drive and what you listen to along the way. Yet
            travelers have always had to juggle separate companies for each—one for the reservation, another for the
            radio, and a third phone number when something goes wrong.
          </p>
          <p>
            {BRAND_NAME} brings them together. Our concierge team helps you book the right rental vehicle across top
            rental brands, then sets up commercial-free satellite radio for your rental or your own car—all backed by a
            single 24/7 support line.
          </p>
          <p>
            {BRAND_NAME} is powered by {COMPANY_NAME}, a travel technology company focused on making trips simpler,
            better connected, and more enjoyable.
          </p>
        </div>
      </section>

      <section className="bg-forest-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading align="center" eyebrow="What we stand for" title={SLOGANS.flagship} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-3xl border border-line bg-card p-7">
                <Icon className="h-7 w-7 text-gold-600" />
                <h3 className="mt-5 font-display text-lg font-bold text-forest-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-line bg-card p-7 text-sm leading-relaxed text-ink-soft">
          <h2 className="font-display text-lg font-bold text-forest-900">Independent service</h2>
          <p className="mt-2">
            {BRAND_NAME} is an independent travel concierge and satellite radio subscription service provider dedicated
            to enhancing your driving experience. We do not own rental vehicles or operate satellite networks; rentals
            are provided by third-party rental companies and programming by third-party radio providers.
          </p>
        </div>
      </section>

      <CallBand title={SLOGANS.hero} text="Talk to a concierge about your next rental, your radio, or both." />
    </>
  );
}
