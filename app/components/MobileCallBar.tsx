import React from "react";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/site";

/** Fixed click-to-call bar shown on small screens only. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold-400/30 bg-forest-950/95 p-3 backdrop-blur sm:hidden">
      <a
        href={PHONE_HREF}
        className="flex items-center justify-center gap-2.5 rounded-full bg-gold-500 py-3 text-sm font-semibold text-forest-950"
      >
        <Phone className="h-4 w-4" />
        Call 24/7: <span className="font-mono">{PHONE_DISPLAY}</span>
      </a>
    </div>
  );
}
