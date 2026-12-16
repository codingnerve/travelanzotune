import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, KeyRound, Mail, Phone, RefreshCw } from "lucide-react";
import { CallBand, FaqList, PageHero, SectionHeading } from "../components/ui";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_HREF, SUPPORT_EMAIL } from "../data/site";

export const metadata: Metadata = {
  title: "Support",
  description: `24/7 ${BRAND_NAME} support for rental reservations, satellite radio activation and signal refresh, billing, and receipts.`,
};

const TOPICS = [
  {
    id: "manage-booking",
    icon: KeyRound,
    title: "Manage Booking",
    intro: "Change, extend, or cancel a car rental reservation made through our concierge.",
    steps: [
      "Have your confirmation number and the main driver's last name ready.",
      `Call ${PHONE_DISPLAY} any time, day or night.`,
      "Tell us what you'd like to change—dates, pickup location, vehicle class, or add-ons.",
      "We'll confirm any rate difference or supplier fee before making the change, then email your updated confirmation.",
    ],
  },
  {
    id: "refresh-radio-signal",
    icon: RefreshCw,
    title: "Refresh Radio Signal",
    intro: "Channels missing or locked after activation or renewal? A signal refresh usually fixes it.",
    steps: [
      "Park outdoors with a clear view of the sky—away from garages, tunnels, and tall buildings.",
      "Turn the vehicle on and tune the radio to the satellite band. Leave it on.",
      "Have your receiver's radio ID ready and call us, or request a refresh by email.",
      "Keep the radio on for up to 15 minutes while the refresh reaches your receiver.",
    ],
  },
  {
    id: "billing-receipts",
    icon: CreditCard,
    title: "Billing & Receipts",
    intro: "Questions about a charge, a renewal date, or need a copy of your receipt?",
    steps: [
      "Email or call us with the name and email address on the account.",
      "For a specific charge, share the date and amount (never your full card number).",
      "We'll explain the charge and email an itemized receipt for your records.",
      "Refund requests are handled under our Refund & Cancellation Policy.",
    ],
  },
];

const FAQ = [
  {
    q: "What are your support hours?",
    a: `Our customer care specialists are available 24 hours a day, 7 days a week at ${PHONE_DISPLAY}. Emails are answered within one business day.`,
  },
  {
    q: "My radio says 'no signal'. What should I do?",
    a: "Check that the antenna is connected and unobstructed, then move the vehicle outdoors with a clear view of the sky. If the message stays, call us and we'll troubleshoot the receiver with you.",
  },
  {
    q: "Who do I contact if there's a problem with the rental car itself?",
    a: "For roadside emergencies, use the rental supplier's roadside assistance number on your rental agreement or key tag. For reservation questions, changes, or billing, call us.",
  },
  {
    q: "How do I cancel a subscription or reservation?",
    a: "Call us and we'll process it while you're on the line. Supplier and provider rules on refunds are explained in our Refund & Cancellation Policy.",
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        breadcrumb="Support"
        eyebrow="24/7 Customer Care"
        title="Real People Ready to Help—Every Mile of the Way"
        intro="Have a question about a rental reservation, billing, or activating your satellite radio? Our customer care specialists are available around the clock."
      >
        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-2.5 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-forest-950 hover:bg-gold-400"
        >
          <Phone className="h-4 w-4" /> 24/7 Support Line: {PHONE_DISPLAY}
        </a>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="inline-flex items-center gap-2.5 rounded-full border border-cream/30 px-7 py-3.5 font-semibold text-cream hover:border-gold-400 hover:text-gold-300"
        >
          <Mail className="h-4 w-4" /> {SUPPORT_EMAIL}
        </a>
      </PageHero>

      <div className="sticky top-[105px] z-30 hidden border-b border-line bg-cream/95 backdrop-blur md:block">
        <nav aria-label="Support topics" className="mx-auto flex max-w-7xl gap-2 px-4 py-3 sm:px-6 lg:px-8">
          {TOPICS.map(({ id, title, icon: Icon }) => (
            <Link
              key={id}
              href={`#${id}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-forest-900 hover:border-gold-500"
            >
              <Icon className="h-4 w-4 text-gold-600" /> {title}
            </Link>
          ))}
        </nav>
      </div>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
        {TOPICS.map(({ id, icon: Icon, title, intro, steps }) => (
          <article
            key={id}
            id={id}
            className="grid scroll-mt-44 gap-8 rounded-[2rem] border border-line bg-card p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]"
          >
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-gold-400">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-forest-900 sm:text-3xl">{title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{intro}</p>
              <a href={PHONE_HREF} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-600 hover:text-forest-900">
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </div>
            <ol className="space-y-3">
              {steps.map((step, i) => (
                <li key={step} className="flex gap-4 rounded-2xl bg-forest-50 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500 font-display text-sm font-bold text-forest-950">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm leading-relaxed text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" eyebrow="FAQ" title="Common support questions" />
        <div className="mt-10">
          <FaqList items={FAQ} />
        </div>
      </section>

      <CallBand title="Still need a hand?" text="Skip the hold music on everything else—our specialists pick up around the clock." />
    </>
  );
}
