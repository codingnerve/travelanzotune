import React from "react";
import Link from "next/link";
import { Info, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { PhoneLink, PhoneNumber } from "./PhoneContact";
import {
  BRAND_NAME,
  COMPANY_ADDRESS_LINE1,
  COMPANY_ADDRESS_LINE2,
  COMPANY_NAME,
  LEGAL_LINKS,
  NAV_ITEMS,
  SLOGANS,
  SUPPORT_EMAIL,
  SUPPORT_QUICK_LINKS,
  TAGLINE,
} from "../data/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-forest-950 pb-24 pt-16 text-cream sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-cream/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${BRAND_NAME} home`} className="inline-block">
              <Logo variant="light" showTagline />
            </Link>
            <p className="mt-5 font-display text-lg font-semibold text-gold-300">{TAGLINE}</p>
            <p className="mt-2 text-sm text-cream/60">{SLOGANS.flagship}</p>
            <p className="mt-5 text-xs text-cream/55">
              Powered by <span className="font-semibold text-cream/85">{COMPANY_NAME}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <FooterColumn heading="Explore" links={NAV_ITEMS} />
            <FooterColumn heading="Self-Service" links={SUPPORT_QUICK_LINKS} />
            <FooterColumn heading="Policies" links={LEGAL_LINKS} />
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide">Contact Us</h3>
            <PhoneLink
              className="flex items-center gap-3 rounded-2xl border border-gold-400/25 bg-forest-900 p-3 transition-colors hover:border-gold-400/60"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-forest-950">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-cream/50">
                  24/7 Toll-Free Support
                </span>
                <span className="block font-mono text-base font-semibold"><PhoneNumber /></span>
              </span>
            </PhoneLink>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="flex items-center gap-3 rounded-2xl border border-cream/10 bg-forest-900 p-3 transition-colors hover:border-gold-400/40"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cream/10">
                <Mail className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-cream/50">Email Support</span>
                <span className="block break-all text-sm">{SUPPORT_EMAIL}</span>
              </span>
            </a>
            <div className="flex items-start gap-3 rounded-2xl border border-cream/10 bg-forest-900 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream/10">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="text-sm leading-relaxed text-cream/85">
                {COMPANY_ADDRESS_LINE1}
                <br />
                {COMPANY_ADDRESS_LINE2}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-cream/10 bg-forest-900/70 p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <p className="text-xs leading-relaxed text-cream/65">
            <strong className="font-semibold text-cream">About &amp; Compliance:</strong> {BRAND_NAME} is an independent
            travel concierge and satellite radio subscription service provider dedicated to enhancing your driving
            experience, powered by {COMPANY_NAME}. We are not a car rental company and we do not own or operate any
            vehicles or satellite networks. Rental vehicles are supplied by third-party rental companies and satellite
            radio programming is delivered by third-party providers; their terms, rates, and availability apply and may
            change at any time. All trademarks belong to their respective owners and are used for identification only.
          </p>
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-xs text-cream/50 sm:flex-row">
          <p>&copy; 2026 {BRAND_NAME}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em]">{SLOGANS.trust}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ heading, links }: { heading: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wide">{heading}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-cream/60 transition-colors hover:text-gold-300">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
