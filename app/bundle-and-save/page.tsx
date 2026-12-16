import React from "react";
import type { Metadata } from "next";
import { Briefcase, CarFront, Mountain, Plus, Radio, Sun, Users } from "lucide-react";
import { CallBand, CallButton, LinkButton, PageHero, SectionHeading } from "../components/ui";
import { BRAND_NAME, PHONE_DISPLAY, SLOGANS } from "../data/site";

export const metadata: Metadata = {
  title: "Bundle & Save",
  description: `Rent a car and add satellite radio to your trip with ${BRAND_NAME}. Ask our concierge about bundle offers for multi-day rentals.`,
};

const TRIPS = [
  { icon: Sun, title: "Weekend Getaways", text: "Two or three days out of town with your favorite stations along for the ride." },
  { icon: Users, title: "Family Road Trips", text: "Room for everyone in an SUV or minivan—plus kids' and family channels in the back." },
  { icon: Briefcase, title: "Business Travel", text: "Catch 24/7 news and business talk between airport pickup and the meeting." },
  { icon: Mountain, title: "Cross-Country Drives", text: "One-way rentals with coverage that doesn't fade when the cell signal does." },
];

const INCLUDED = [
  "Concierge help choosing and booking the right rental vehicle",
  "Satellite radio access set up for an eligible rental",
  "One support line for the car and the radio",
  "Help with changes before and during your trip",
];

export default function BundlePage() {
  return (
    <>
      <PageHero
        breadcrumb="Bundle & Save"
        eyebrow="Bundle & Save"
        title="Rent a Car + Get Satellite Radio Included"
        intro="Booking a multi-day trip? Ask our concierge team about adding uninterrupted satellite radio access to your rental experience so you never drive in silence."
      >
        <CallButton size="lg" label={`Claim Bundle Offer: ${PHONE_DISPLAY}`} />
        <LinkButton href="/contact#request" variant="outline-light">
          Request by Email
        </LinkButton>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <EquationCard icon={<CarFront className="h-7 w-7" />} title="Your Rental" text="Any vehicle class, airport or city pickup." />
          <Plus className="mx-auto h-8 w-8 text-gold-500" aria-hidden="true" />
          <EquationCard icon={<Radio className="h-7 w-7" />} title="Satellite Radio" text="Music, sports, news, and talk for the trip." />
          <span className="mx-auto font-display text-4xl font-bold text-gold-500" aria-hidden="true">
            =
          </span>
          <div className="rounded-3xl bg-forest-900 p-7 text-center signal-rings">
            <p className="font-display text-2xl font-extrabold text-gold-400">A Connected Ride</p>
            <p className="mt-2 text-sm text-cream/75">{SLOGANS.ready}</p>
          </div>
        </div>
      </section>

      <section className="bg-forest-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="What's in the bundle"
              title="One booking. One call. Everything ready."
              intro={`Bundle details and savings depend on your rental supplier, trip length, and the radio provider's current offers. Our concierge will confirm exactly what's included—and the total price—before you commit.`}
            />
          </div>
          <ul className="space-y-3">
            {INCLUDED.map((item, i) => (
              <li key={item} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500 font-display font-bold text-forest-950">
                  {i + 1}
                </span>
                <span className="text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading align="center" eyebrow="Made for" title={SLOGANS.lifestyle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRIPS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-line bg-card p-7">
              <Icon className="h-7 w-7 text-gold-600" />
              <h3 className="mt-5 font-display text-lg font-bold text-forest-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <CallBand
        title="Claim your bundle offer"
        text={`Call ${BRAND_NAME} and mention the bundle—our concierge will price your rental and radio together.`}
      />
    </>
  );
}

function EquationCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-line bg-card p-7 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-800 text-gold-400">{icon}</span>
      <p className="mt-4 font-display text-xl font-bold text-forest-900">{title}</p>
      <p className="mt-1.5 text-sm text-ink-soft">{text}</p>
    </div>
  );
}
