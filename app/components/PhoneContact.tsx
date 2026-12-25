"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MAIN_PHONE, RADIO_PHONE, RADIO_SERVICES_PATH, type PhoneLine } from "../data/site";

/** The phone line for the current page: the radio services page has its own number. */
export function usePhoneLine(): PhoneLine {
  return usePathname() === RADIO_SERVICES_PATH ? RADIO_PHONE : MAIN_PHONE;
}

/** Click-to-call link for shared server components such as the footer. */
export function PhoneLink({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a href={usePhoneLine().href} className={className}>
      {children}
    </a>
  );
}

export function PhoneNumber() {
  return <>{usePhoneLine().display}</>;
}
