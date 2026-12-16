import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CarFront,
  CreditCard,
  Gift,
  Headset,
  KeyRound,
  Mail,
  MapPin,
  Phone,
  Radio,
  RefreshCw,
  Route,
  SatelliteDish,
  Signal,
  Sparkles,
} from "lucide-react";
import { HomeHero } from "./components/HomeHero";
import { CallButton, Eyebrow, LinkButton, SectionHeading } from "./components/ui";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_HREF, SLOGANS, SUPPORT_EMAIL, SUPPORT_QUICK_LINKS } from "./data/site";

const PILLARS = [
  {
    icon: CarFront,
    title: "Hassle-Free Car Rentals",
    text: "Competitive rates across top rental brands with transparent pricing and concierge booking assistance.",
  },
  {
    icon: SatelliteDish,
    title: "Non-Stop Satellite Audio",
    text: "Hundreds of commercial-free music, live sports, news, and talk channels wherever the highway takes you.",
  },
  {
    icon: Headset,
    title: "24/7 Live Care & Support",
    text: "From modifying a vehicle reservation to refreshing your radio signal, our support team is just a call away.",
  },
];

const STEPS = [
  {
    title: "Choose Your Service",
    text: "Select a rental vehicle for your upcoming trip, pick a satellite radio subscription plan, or combine both.",
  },
  {
    title: "Confirm & Activate",
    text: "Receive instant confirmation for your car reservation and quick activation for your radio receiver or streaming app.",
  },
  {
    title: "Hit the Open Road",
    text: "Enjoy a smooth drive backed by 24/7 customer care for both your vehicle and your entertainment.",
  },
];

const QUICK_LINK_ICONS = [KeyRound, RefreshCw, CreditCard];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Slogan ticker */}
      <div className="border-b border-line bg-gold-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-4 text-center font-display text-sm font-semibold text-forest-900 sm:px-6 lg:px-8">
          <span>{SLOGANS.hero}</span>
          <span className="hidden h-1.5 w-1.5 rounded-full bg-gold-500 sm:block" aria-hidden="true" />
          <span>{SLOGANS.lifestyle}</span>
          <span className="hidden h-1.5 w-1.5 rounded-full bg-gold-500 sm:block" aria-hidden="true" />
          <span>{SLOGANS.ready}</span>
        </div>
      </div>

      {/* Value proposition */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow={`Why ${BRAND_NAME}?`}
            title="The Ultimate Road Trip Experience"
            intro="Why juggle multiple providers when you can hit the road with everything ready?"
          />
          <p className="text-base leading-relaxed text-ink-soft lg:pb-1">
            Whether you are renting a vehicle for a weekend getaway or upgrading the audio in your daily driver,{" "}
            {BRAND_NAME} delivers reliable car rental concierge services alongside crystal-clear, ad-free satellite
            radio.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-line bg-card p-7 transition-all hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-[0_20px_50px_rgba(15,67,52,0.1)]"
            >
              <span className="absolute right-6 top-6 font-mono text-xs text-ink-muted">0{i + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-forest-950">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-forest-900">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Dual service showcase */}
      <section className="bg-forest-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Two services. One concierge."
            title="Keys in hand. Station locked in."
            intro={SLOGANS.concierge}
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <ServiceCard
              tone="light"
              icon={<CarFront className="h-6 w-6" />}
              kicker="A · Car Rental Concierge"
              title="Drive With Confidence"
              text="From compact city cars to spacious SUVs for family road trips, our concierge team finds the right vehicle at the best rate—handling the details so you can focus on the drive."
              points={[
                { icon: MapPin, text: "Airport and city pickup locations nationwide" },
                { icon: Route, text: "Flexible modifications and easy reservation management" },
                { icon: Headset, text: "Dedicated booking support before, during, and after your trip" },
              ]}
              cta={{ href: "/car-rentals", label: "Explore Car Rentals" }}
            />
            <ServiceCard
              tone="dark"
              icon={<Radio className="h-6 w-6" />}
              kicker="B · Satellite Radio Subscriptions & Support"
              title="Commercial-Free Entertainment Everywhere"
              text="Never lose your station when you leave city limits. Subscribe, renew, or manage your satellite radio service effortlessly through our platform."
              points={[
                { icon: Sparkles, text: "Easy activation for personal or rental vehicles" },
                { icon: Signal, text: "Signal refresh, device troubleshooting, and plan upgrades" },
                { icon: Radio, text: "Curated music, live play-by-play sports, and 24/7 news" },
              ]}
              cta={{ href: "/satellite-radio", label: "View Radio Plans" }}
            />
          </div>
        </div>
      </section>

      {/* Bundle & Save banner */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border-[28px] border-forest-900/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-4 top-4 h-48 w-48 rounded-full border-[18px] border-forest-900/10"
            aria-hidden="true"
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                <Gift className="h-3.5 w-3.5" /> Bundle &amp; Save
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-forest-950 text-balance sm:text-5xl">
                Rent a Car + Get Satellite Radio Included
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-forest-900/85">
                Booking a multi-day trip? Ask our concierge team about adding uninterrupted satellite radio access to
                your rental experience so you never drive in silence.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <LinkButton href="/bundle-and-save" variant="forest" className="px-8 py-4 text-base">
                Claim Bundle Offer
              </LinkButton>
              <a href={PHONE_HREF} className="font-mono text-sm font-semibold text-forest-950 underline-offset-4 hover:underline">
                or call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-forest-900 py-20 signal-rings lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading tone="light" eyebrow="How it works" title="3 Simple Steps to a Connected Ride" />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div className="road-line absolute left-0 right-0 top-7 hidden h-0.5 opacity-40 md:block" aria-hidden="true" />
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500 font-display text-2xl font-extrabold text-forest-950 shadow-[0_0_0_8px_var(--forest-900)]">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-cream">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Support & trust */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Eyebrow>24/7 Customer Care</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-forest-900 text-balance sm:text-4xl">
              Real People Ready to Help—Every Mile of the Way
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">
              Have a question about a rental reservation, billing, or activating your satellite radio? Our customer care
              specialists are available around the clock to assist you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CallButton size="lg" />
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600"
              >
                <Mail className="h-4 w-4" /> {SUPPORT_EMAIL}
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-ink-muted">
              <BadgeCheck className="h-4 w-4 text-forest-700" /> {SLOGANS.trust}
            </p>
          </div>

          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Self-Service Quick Links
            </p>
            <ul className="mt-5 space-y-3">
              {SUPPORT_QUICK_LINKS.map((link, i) => {
                const Icon = QUICK_LINK_ICONS[i];
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-all hover:border-gold-500/60 hover:bg-gold-100/50"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1 font-semibold text-forest-900">{link.label}</span>
                      <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-gold-600" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <a
              href={PHONE_HREF}
              className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-forest-900 py-3.5 text-sm font-semibold text-cream hover:bg-forest-800"
            >
              <Phone className="h-4 w-4 text-gold-400" /> 24/7 Support Line: <span className="font-mono">{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceCard({
  tone,
  icon,
  kicker,
  title,
  text,
  points,
  cta,
}: {
  tone: "light" | "dark";
  icon: React.ReactNode;
  kicker: string;
  title: string;
  text: string;
  points: { icon: React.ComponentType<{ className?: string }>; text: string }[];
  cta: { href: string; label: string };
}) {
  const dark = tone === "dark";
  return (
    <article
      className={`flex flex-col rounded-[2rem] p-8 sm:p-10 ${
        dark ? "bg-forest-900 text-cream signal-rings" : "border border-line bg-card text-ink"
      }`}
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
          dark ? "bg-gold-500 text-forest-950" : "bg-forest-800 text-gold-400"
        }`}
      >
        {icon}
      </span>
      <p className={`mt-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-gold-300" : "text-gold-600"}`}>
        {kicker}
      </p>
      <h3 className={`mt-2 font-display text-2xl font-bold sm:text-3xl ${dark ? "text-cream" : "text-forest-900"}`}>
        &ldquo;{title}&rdquo;
      </h3>
      <p className={`mt-4 leading-relaxed ${dark ? "text-cream/75" : "text-ink-soft"}`}>{text}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {points.map(({ icon: Icon, text: p }) => (
          <li key={p} className="flex items-start gap-3 text-sm">
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                dark ? "bg-cream/10 text-gold-300" : "bg-gold-100 text-gold-600"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className={dark ? "text-cream/85" : "text-ink"}>{p}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <LinkButton href={cta.href} variant={dark ? "primary" : "forest"}>
          {cta.label}
        </LinkButton>
      </div>
    </article>
  );
}
