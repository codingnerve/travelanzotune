import React from "react";
import type { Metadata } from "next";
import {
  Building2,
  CalendarClock,
  Car,
  CarFront,
  CreditCard,
  FileText,
  IdCard,
  Plane,
  Route,
  Truck,
  Users,
} from "lucide-react";
import { CallBand, CallButton, FaqList, LinkButton, PageHero, SectionHeading } from "../components/ui";
import { BRAND_NAME, PHONE_DISPLAY } from "../data/site";

export const metadata: Metadata = {
  title: "Car Rentals",
  description: `Car rental concierge from ${BRAND_NAME}: compare vehicles across top rental brands, book airport or city pickups nationwide, and get 24/7 help with changes.`,
};

const VEHICLES = [
  { icon: Car, name: "Economy & Compact", seats: "4–5 seats", text: "Easy to park and light on fuel—ideal for city trips and solo travel." },
  { icon: CarFront, name: "Midsize & Full-Size", seats: "5 seats", text: "Extra legroom and trunk space for business trips and longer drives." },
  { icon: Truck, name: "SUVs", seats: "5–8 seats", text: "Room for the whole crew, the luggage, and the scenic detours." },
  { icon: Users, name: "Minivans & Vans", seats: "7–15 seats", text: "Family vacations, team travel, and group road trips made simple." },
  { icon: CarFront, name: "Premium & Luxury", seats: "4–5 seats", text: "Arrive in style for weddings, client meetings, and special occasions." },
  { icon: Truck, name: "Pickup Trucks", seats: "2–5 seats", text: "Haul gear for moving days, outdoor trips, and weekend projects." },
];

const PICKUPS = [
  { icon: Plane, title: "Airport Pickup", text: "Collect your car at major airports nationwide right after you land." },
  { icon: Building2, title: "City & Neighborhood", text: "Convenient downtown and local branches near your hotel or home." },
  { icon: Route, title: "One-Way Rentals", text: "Pick up in one city, drop off in another—perfect for cross-country drives." },
];

const SERVICES = [
  "New reservations across top rental brands",
  "Date, time, and vehicle class changes",
  "Add-ons like child seats and additional drivers",
  "Cancellations and rebooking assistance",
  "Help on the road during your rental",
  "Satellite radio added to your trip",
];

const NEEDS = [
  { icon: IdCard, title: "Valid driver's license", text: "Held by the main driver and any additional drivers." },
  { icon: CreditCard, title: "Payment card", text: "Most suppliers require a credit card in the driver's name." },
  { icon: CalendarClock, title: "Age requirements", text: "Minimum age and young-driver fees vary by supplier and location." },
  { icon: FileText, title: "Trip details", text: "Pickup and drop-off locations, dates, and times." },
];

const FAQ = [
  {
    q: "Do you own the rental cars?",
    a: `No. ${BRAND_NAME} is an independent concierge. We help you compare and book vehicles from third-party rental companies, and the rental supplier's terms apply to your rental.`,
  },
  {
    q: "Can I change my reservation after booking?",
    a: "Yes—call us any time and we'll help adjust your dates, location, or vehicle class. Rate differences or supplier fees may apply depending on the booking.",
  },
  {
    q: "Is insurance included?",
    a: "Coverage depends on the supplier and the rate you choose. Check what your personal auto policy or credit card covers, and ask our concierge to explain the supplier's options before you book.",
  },
  {
    q: "Can I add satellite radio to my rental?",
    a: "Yes. Ask about our Bundle & Save option when you book, and we'll help set up radio access for an eligible rental vehicle.",
  },
];

export default function CarRentalsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Car Rentals"
        eyebrow="Car Rental Concierge"
        title="Drive With Confidence"
        intro="From compact city cars to spacious SUVs for family road trips, our concierge team finds the right vehicle at the best rate—handling the details so you can focus on the drive."
      >
        <CallButton size="lg" label={`Book a Rental: ${PHONE_DISPLAY}`} />
        <LinkButton href="/contact#request" variant="outline-light">
          Request a Quote Online
        </LinkButton>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Vehicle classes"
          title="The right car for every kind of trip"
          intro="Tell us where you're headed and who's riding along—we'll match you with a vehicle class and compare rates across top rental brands."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VEHICLES.map(({ icon: Icon, name, seats, text }) => (
            <article
              key={name}
              className="rounded-3xl border border-line bg-card p-7 transition-all hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-[0_20px_50px_rgba(15,67,52,0.08)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-gold-400">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-forest-50 px-3 py-1 font-mono text-xs text-forest-800">{seats}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-forest-900">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-forest-900 py-20 signal-rings">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading tone="light" eyebrow="Pickup options" title="Airport and city pickup locations nationwide" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PICKUPS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl border border-cream/10 bg-forest-950/50 p-7">
                <Icon className="h-7 w-7 text-gold-400" />
                <h3 className="mt-5 font-display text-xl font-bold text-cream">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Concierge services"
              title="Dedicated booking support before, during, and after your trip"
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s} className="flex items-start gap-3 rounded-2xl border border-line bg-card p-4 text-sm text-ink">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-gold-100 p-8">
            <h3 className="font-display text-2xl font-bold text-forest-900">What to have ready</h3>
            <p className="mt-2 text-sm text-ink-soft">A quick checklist so your pickup goes smoothly.</p>
            <ul className="mt-6 space-y-4">
              {NEEDS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-gold-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-forest-900">{title}</p>
                    <p className="text-sm text-ink-soft">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" eyebrow="FAQ" title="Car rental questions, answered" />
        <div className="mt-10">
          <FaqList items={FAQ} />
        </div>
      </section>

      <CallBand
        title="Rent the Ride. Own the Vibe."
        text="Tell us your dates and destination—our concierge will find the right vehicle and can add satellite radio to the trip."
      />
    </>
  );
}
