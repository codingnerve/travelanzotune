import React from "react";
import type { Metadata } from "next";
import {
  ArrowLeftRight,
  CheckCircle2,
  Laugh,
  Mic2,
  Music4,
  Newspaper,
  Radio,
  RefreshCw,
  RotateCcw,
  Smile,
  Sparkles,
  TrendingUp,
  Trophy,
  Wrench,
} from "lucide-react";
import { CallBand, CallButton, FaqList, LinkButton, PageHero, SectionHeading } from "../components/ui";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_HREF, SLOGANS } from "../data/site";

export const metadata: Metadata = {
  title: "Satellite Radio Plans",
  description: `Subscribe, activate, renew, or upgrade satellite radio with ${BRAND_NAME}. Commercial-free music, live sports, news, and talk—plus 24/7 activation and signal support.`,
};

const PLANS = [
  {
    name: "Music Essentials",
    bestFor: "Daily commuters",
    features: [
      "Commercial-free music channels across every genre",
      "In-vehicle listening on a compatible receiver",
      "Activation and setup help from our concierge",
      "24/7 signal and billing support",
    ],
  },
  {
    name: "All Access",
    bestFor: "Road trippers & sports fans",
    featured: true,
    features: [
      "Everything in Music Essentials",
      "Live play-by-play sports, 24/7 news, talk, and comedy",
      "In-vehicle plus streaming app listening",
      "Priority concierge support line",
    ],
  },
  {
    name: "Road Trip Pass",
    bestFor: "Rental vehicles & short trips",
    features: [
      "Short-term access sized to your trip",
      "Activation for an eligible rental vehicle",
      "Pairs with any rental booked through us",
      "Easy stop when your trip ends",
    ],
  },
];

const CATEGORIES = [
  { icon: Music4, title: "Music", text: "Pop, rock, country, hip-hop, jazz, classical, and decades channels." },
  { icon: Trophy, title: "Live Sports", text: "Play-by-play coverage, game-day analysis, and sports talk." },
  { icon: Newspaper, title: "24/7 News", text: "National and world news, business, and politics around the clock." },
  { icon: Mic2, title: "Talk", text: "Personalities, interviews, lifestyle, and entertainment shows." },
  { icon: Laugh, title: "Comedy", text: "Stand-up, sketches, and comedy talk for the long stretches." },
  { icon: Smile, title: "Kids & Family", text: "Family-friendly music and stories for the back seat." },
];

const SERVICES = [
  { icon: Sparkles, title: "New Activation", text: "Get a new or pre-owned vehicle's receiver up and running." },
  { icon: RotateCcw, title: "Renewals", text: "Renew before your plan lapses so the music never stops." },
  { icon: TrendingUp, title: "Plan Upgrades", text: "Add sports, news, or app streaming whenever you like." },
  { icon: RefreshCw, title: "Signal Refresh", text: "Restore missing or locked channels in a few minutes." },
  { icon: Wrench, title: "Device Troubleshooting", text: "Antenna checks, 'no signal' errors, and receiver resets." },
  { icon: ArrowLeftRight, title: "Vehicle Transfers", text: "Move service to a new car or onto your rental." },
];

const FAQ = [
  {
    q: "How quickly can my satellite radio be activated?",
    a: "Most activations are completed during a single call. Once your request is processed, keep the vehicle running outdoors with a clear view of the sky—channels usually load within a few minutes.",
  },
  {
    q: "What do I need before I call?",
    a: "Have your receiver's radio ID handy (it is often displayed on a dedicated channel or printed on the device label), your vehicle details, and a payment method. Our concierge will walk you through the rest.",
  },
  {
    q: "Can I activate satellite radio in a rental car?",
    a: "Many rental vehicles are equipped with satellite radio receivers. Our Road Trip Pass and bundle options are designed for exactly that—ask us when you book your rental.",
  },
  {
    q: "How much do plans cost?",
    a: "Pricing depends on the plan, term, and current promotions from the programming provider. Call our concierge for today's rate—we'll quote it clearly before anything is activated.",
  },
  {
    q: "Can I cancel or change my plan later?",
    a: "Yes. You can upgrade, downgrade, or cancel by calling us. See our Radio Subscription Policy and Refund & Cancellation Policy for the full details.",
  },
];

export default function SatelliteRadioPage() {
  return (
    <>
      <PageHero
        breadcrumb="Satellite Radio Plans"
        eyebrow="Satellite Radio Subscriptions & Support"
        title="Commercial-Free Entertainment Everywhere"
        intro="Never lose your station when you leave city limits. Subscribe, renew, or manage your satellite radio service effortlessly—with instant activation and 24/7 support."
      >
        <CallButton size="lg" label={`Activate Now: ${PHONE_DISPLAY}`} />
        <LinkButton href="#plans" variant="outline-light">
          Compare Plans
        </LinkButton>
      </PageHero>

      {/* Plans */}
      <section id="plans" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Plans"
          title="Pick the plan that fits your drive"
          intro="Every plan includes concierge activation and around-the-clock care. Call for today's pricing and current promotions."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-[2rem] p-8 ${
                plan.featured
                  ? "bg-forest-900 text-cream shadow-[0_30px_70px_rgba(15,67,52,0.3)] lg:-translate-y-3"
                  : "border border-line bg-card"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-gold-500 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-forest-950">
                  Most popular
                </span>
              )}
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                  plan.featured ? "bg-gold-500 text-forest-950" : "bg-forest-50 text-forest-800"
                }`}
              >
                <Radio className="h-6 w-6" />
              </span>
              <h3 className={`mt-6 font-display text-2xl font-bold ${plan.featured ? "text-cream" : "text-forest-900"}`}>
                {plan.name}
              </h3>
              <p className={`mt-1 text-sm ${plan.featured ? "text-gold-300" : "text-gold-600"}`}>Best for: {plan.bestFor}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-gold-400" : "text-forest-700"}`} />
                    <span className={plan.featured ? "text-cream/85" : "text-ink-soft"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={PHONE_HREF}
                className={`mt-8 rounded-full py-3 text-center text-sm font-semibold transition-colors ${
                  plan.featured
                    ? "bg-gold-500 text-forest-950 hover:bg-gold-400"
                    : "bg-forest-800 text-cream hover:bg-forest-700"
                }`}
              >
                Call for today&apos;s rate
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Channel categories */}
      <section id="channels" className="scroll-mt-24 bg-forest-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What you'll hear"
            title="Hundreds of channels. Zero dead air."
            intro={SLOGANS.music}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-3xl border border-line bg-card p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-forest-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-muted">
            Channel line-ups are set by the programming provider and may change without notice.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="radio-care" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Radio care"
          title="Subscribe, renew, or fix it—one call does it all"
          intro="Our specialists handle the full life of your subscription, whether the receiver is in your daily driver or your rental."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-card p-7">
              <Icon className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 font-display text-lg font-bold text-forest-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" eyebrow="FAQ" title="Satellite radio questions, answered" />
        <div className="mt-10">
          <FaqList items={FAQ} />
        </div>
      </section>

      <CallBand
        title="Ready to tune in?"
        text="Activate, renew, or upgrade your satellite radio in one quick call with a real specialist."
      />
    </>
  );
}
