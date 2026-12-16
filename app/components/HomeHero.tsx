import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CarFront, CheckCircle2, Headset, Phone, Radio } from "lucide-react";
import heroRoad from "../../public/images/hero-road.jpg";
import { PHONE_DISPLAY, PHONE_HREF, SLOGANS, TAGLINE } from "../data/site";

const TRUST = ["Nationwide Coverage", "Instant Activation", "Dedicated Concierge Support"];

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950">
      <Image
        src={heroRoad}
        alt=""
        priority
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center] opacity-60"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#05211a_0%,rgba(5,33,26,0.94)_38%,rgba(5,33,26,0.55)_70%,rgba(5,33,26,0.35)_100%)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-forest-950/60 px-3.5 py-1.5 text-xs font-semibold text-gold-300 backdrop-blur">
            <Radio className="h-3.5 w-3.5" />
            {TAGLINE}
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-cream text-balance sm:text-6xl lg:text-[4.4rem]">
            Your Journey, <span className="text-gold-400">Your Soundtrack.</span> All in One Place.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            Seamless car rental bookings paired with uninterrupted satellite radio subscriptions and 24/7 customer
            support—built for every mile of your drive.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/car-rentals"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-forest-950 shadow-[0_8px_24px_rgba(212,165,55,0.35)] transition-all hover:-translate-y-0.5 hover:bg-gold-400"
            >
              <CarFront className="h-5 w-5" />
              Book a Rental Car
            </Link>
            <Link
              href="/satellite-radio"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 bg-forest-950/40 px-7 py-3.5 font-semibold text-cream backdrop-blur transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-300"
            >
              <Radio className="h-5 w-5" />
              Activate Satellite Radio
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/80">
            {TRUST.map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <ConnectedRideCard />
      </div>
    </section>
  );
}

function ConnectedRideCard() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mr-0">
      <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gold-400/10 blur-2xl" aria-hidden="true" />
      <div className="rounded-[2rem] border border-cream/15 bg-forest-900/85 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/50">Example trip</p>
            <p className="font-display text-lg font-bold text-cream">Your Connected Ride</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-gold-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400" /> Road-ready
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <Row
            icon={<CarFront className="h-5 w-5" />}
            title="Rental Reservation"
            detail="Midsize SUV · Airport pickup"
            status="Confirmed"
          />
          <div className="rounded-2xl border border-cream/10 bg-forest-950/60 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-forest-950">
                <Radio className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-cream">Satellite Radio</p>
                <p className="truncate text-xs text-cream/60">Music · Live Sports · News · Talk</p>
              </div>
              <Equalizer />
            </div>
            <div className="mt-4">
              <div className="flex justify-between font-mono text-[10px] text-cream/40">
                <span>MUSIC</span>
                <span>SPORTS</span>
                <span>NEWS</span>
                <span>TALK</span>
              </div>
              <div className="relative mt-1.5 h-1.5 rounded-full bg-cream/10">
                <div className="absolute inset-y-0 left-0 w-[38%] rounded-full bg-gradient-to-r from-gold-600 to-gold-400" />
                <div className="absolute -top-1 left-[38%] h-3.5 w-1 -translate-x-1/2 rounded-full bg-cream" />
              </div>
            </div>
          </div>
          <Row
            icon={<Headset className="h-5 w-5" />}
            title="24/7 Concierge Care"
            detail="Real people, every mile"
            status="On call"
          />
        </div>

        <a
          href={PHONE_HREF}
          className="mt-5 flex items-center justify-between rounded-2xl bg-cream px-4 py-3 text-forest-950 transition-colors hover:bg-gold-100"
        >
          <span className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 text-gold-600" />
            <span className="font-mono text-sm font-semibold">{PHONE_DISPLAY}</span>
          </span>
          <ArrowRight className="h-4 w-4" />
        </a>
        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-cream/45">
          {SLOGANS.coverage}
        </p>
      </div>
    </div>
  );
}

function Row({
  icon,
  title,
  detail,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
  status: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-cream/10 bg-forest-950/60 p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream/10 text-gold-300">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-cream">{title}</p>
        <p className="truncate text-xs text-cream/60">{detail}</p>
      </div>
      <span className="rounded-full bg-forest-700 px-2.5 py-1 text-[11px] font-semibold text-forest-100">{status}</span>
    </div>
  );
}

function Equalizer() {
  const delays = ["0s", "0.25s", "0.5s", "0.15s", "0.4s"];
  return (
    <span className="flex h-6 items-end gap-[3px]" aria-hidden="true">
      {delays.map((d, i) => (
        <span key={i} className="eq-bar h-full w-[3px] rounded-full bg-gold-400" style={{ animationDelay: d }} />
      ))}
    </span>
  );
}
