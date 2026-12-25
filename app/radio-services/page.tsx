import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { Check, CreditCard, ListMusic, Power, SignalHigh, Wrench } from "lucide-react";
import { CallBand, CallButton, Eyebrow, LinkButton, PageHero } from "../components/ui";
import { BRAND_NAME, RADIO_PHONE } from "../data/site";

export const metadata: Metadata = {
  title: "Radio Services",
  description: `Satellite radio activation, signal, channel, subscription, and troubleshooting help from ${BRAND_NAME}. Call ${RADIO_PHONE.display}.`,
};

const SERVICES = [
  {
    icon: Power,
    title: "Radio Activation",
    text: "A satellite receiver stays quiet until it is tied to an active subscription. Whether you just bought the car, swapped the receiver, or are coming back after time away, we walk you through getting it switched on.",
    points: ["New or pre-owned vehicle", "Radio that has gone silent", "Restarting after a break"],
    image: "/images/radio/activation.jpg",
    alt: "Factory car stereo and climate controls in a dark dashboard",
    href: "/satellite-radio#plans",
    cta: "Explore Radio Activation",
  },
  {
    icon: SignalHigh,
    title: "Signal & Reception",
    text: "Your antenna needs an open view of the sky. Tunnels, garages, tall buildings, and heavy tree cover can all interrupt the sound, and so can a loose or blocked antenna. We help you work out which one it is.",
    points: ["Audio cutting in and out", "“Acquiring signal” messages", "Trouble after a vehicle change"],
    image: "/images/radio/signal.jpg",
    alt: "Raindrops on a black shark-fin antenna on a car roof",
    href: "/support#refresh-radio-signal",
    cta: "Explore Signal & Reception",
  },
  {
    icon: ListMusic,
    title: "Missing Channels",
    text: "Line-ups differ between radios and packages, and they change over time. A channel that seems to have vanished may have moved, been renamed, or sit outside your current plan. We help you track it down.",
    points: ["A favorite channel is gone", "Fewer channels than expected", "Only some channels play"],
    image: "/images/radio/channels.jpg",
    alt: "Driver beside a dashboard radio tuned to a station",
    href: "/satellite-radio#channels",
    cta: "Explore Channels",
  },
  {
    icon: CreditCard,
    title: "Subscription Assistance",
    text: "Your subscription links your account to the radio in your vehicle. Get clear answers about plans, renewals, trial periods, and moving service from one car to another before you decide anything.",
    points: ["Trial period ending", "Plan and renewal questions", "Radio and account not matching"],
    image: "/images/radio/subscription.jpg",
    alt: "Large touchscreen in a modern vehicle dashboard",
    href: "/support#billing-receipts",
    cta: "Explore Subscription Support",
  },
  {
    icon: Wrench,
    title: "Radio Troubleshooting",
    text: "Some problems don't fit a neat category. If your radio won't power on, shows a message you don't recognize, or acts differently after a battery change or a service visit, start here.",
    points: ["No sound or no display", "Unfamiliar messages", "After battery or service work"],
    image: "/images/radio/troubleshooting.jpg",
    alt: "Classic car radio in a turquoise dashboard",
    href: "/satellite-radio#radio-care",
    cta: "Explore Radio Troubleshooting",
  },
];

export default function RadioServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Radio Services"
        eyebrow="Our Radio Services"
        title="Every Satellite Radio Question. One Phone Number."
        intro={`From first activation to a signal that keeps dropping, here is how ${BRAND_NAME} helps drivers get back to listening.`}
      >
        <CallButton size="lg" phone={RADIO_PHONE} />
      </PageHero>

      {SERVICES.map(({ icon: Icon, title, text, points, image, alt, href, cta }, i) => {
        const number = String(i + 1).padStart(2, "0");
        const flipped = i % 2 === 1;
        return (
          <section key={title} className={flipped ? "bg-forest-50" : undefined}>
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-12 lg:gap-20 lg:px-8 lg:py-20">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-forest-900 ${flipped ? "md:order-2" : ""}`}>
                <Image src={image} alt={alt} fill sizes="(min-width: 1280px) 570px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-forest-950/70 via-forest-950/10 to-transparent" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute left-6 top-4 font-display text-7xl font-bold text-transparent [-webkit-text-stroke:2px_var(--gold-300)] lg:text-8xl"
                >
                  {number}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-gold-600" aria-hidden="true" />
                  <Eyebrow>Service {number}</Eyebrow>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-forest-900 text-balance sm:text-4xl">{title}</h2>
                <p className="mt-4 max-w-xl leading-relaxed text-ink-soft text-pretty">{text}</p>
                <ul className="mt-6 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm font-medium text-ink">
                      <Check className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <LinkButton href={href} variant="forest" className="mt-8">
                  {cta}
                </LinkButton>
              </div>
            </div>
          </section>
        );
      })}

      <CallBand
        title="Not sure which one you need?"
        text="Tell us what your radio is doing and we'll point you in the right direction."
        phone={RADIO_PHONE}
      />
    </>
  );
}
