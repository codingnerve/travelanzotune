"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { usePhoneLine } from "./PhoneContact";
import { BRAND_NAME, COMPANY_NAME, NAV_ITEMS, SLOGANS } from "../data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const phone = usePhoneLine();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40">
      {/* Top strip: tagline + phone */}
      <div className="bg-forest-950 text-cream/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="truncate">
            <span className="hidden md:inline">{SLOGANS.trust} · </span>
            Powered by <span className="font-semibold text-gold-300">{COMPANY_NAME}</span>
          </p>
          <a href={phone.href} className="hidden shrink-0 items-center gap-1.5 font-mono font-medium hover:text-gold-300 sm:inline-flex">
            <Phone className="h-3 w-3" /> 24/7 Care: {phone.display}
          </a>
        </div>
      </div>

      <div className="border-b border-line bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${BRAND_NAME} home`}
            className="shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Logo showTagline />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-forest-800 text-cream"
                    : "text-ink-soft hover:bg-forest-50 hover:text-forest-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={phone.href}
              aria-label={`Call ${phone.display}`}
              className="inline-flex items-center gap-2 rounded-full border border-forest-800/20 bg-card p-2.5 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-800 md:px-4 md:py-2 xl:p-2.5"
            >
              <Phone className="h-4 w-4 text-gold-600" />
              <span className="hidden font-mono md:inline xl:hidden">{phone.display}</span>
            </a>
            <Link
              href="/contact#request"
              className="hidden whitespace-nowrap rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-forest-950 shadow-[0_4px_14px_rgba(212,165,55,0.35)] transition-all hover:-translate-y-0.5 hover:bg-gold-400 sm:inline-flex"
            >
              Book &amp; Tune In
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-forest-900 xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-line bg-card px-4 py-4 xl:hidden">
            <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive(item.href) ? "bg-forest-800 text-cream" : "text-ink-soft hover:bg-forest-50"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact#request"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-gold-500 px-4 py-3 text-center text-sm font-semibold text-forest-950"
              >
                Book &amp; Tune In
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
