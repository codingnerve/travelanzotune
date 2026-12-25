export const BRAND_NAME = "TravelanzoTune";
export const WEBSITE_DOMAIN = "travelanzotune.com";
export const SITE_URL = `https://${WEBSITE_DOMAIN}`;
export const COMPANY_NAME = "Travelanzo Travel Tech Solutions";
export const TAGLINE = "Turn Every Rental Drive Into a Connected Ride.";

export const PHONE_DISPLAY = "(877) 919-0003";
export const PHONE_HREF = "tel:+18779190003";

export interface PhoneLine {
  display: string;
  href: string;
}

export const MAIN_PHONE: PhoneLine = { display: PHONE_DISPLAY, href: PHONE_HREF };

/** Dedicated line, shown everywhere on the radio services page. */
export const RADIO_PHONE: PhoneLine = { display: "(833) 995-7771", href: "tel:+18339957771" };
export const RADIO_SERVICES_PATH = "/radio-services";

export const SUPPORT_EMAIL = `support@${WEBSITE_DOMAIN}`;

export const COMPANY_ADDRESS_LINE1 = "9901 Valley Ranch Pkwy E, Ste 1030";
export const COMPANY_ADDRESS_LINE2 = "Irving, TX 75063";

export const LAST_UPDATED = "December 2026";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Satellite Radio Plans", href: "/satellite-radio" },
  { label: "Radio Services", href: RADIO_SERVICES_PATH },
  { label: "Car Rentals", href: "/car-rentals" },
  { label: "Bundle & Save", href: "/bundle-and-save" },
  { label: "Support", href: "/support" },
  { label: "Contact Us", href: "/contact" },
];

export const LEGAL_LINKS: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Car Rental Terms", href: "/car-rental-terms" },
  { label: "Radio Subscription Policy", href: "/radio-subscription-policy" },
  { label: "Refund & Cancellation Policy", href: "/refund-cancellation-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export const SUPPORT_QUICK_LINKS: NavItem[] = [
  { label: "Manage Booking", href: "/support#manage-booking" },
  { label: "Refresh Radio Signal", href: "/support#refresh-radio-signal" },
  { label: "Billing & Receipts", href: "/support#billing-receipts" },
];

export const SLOGANS = {
  flagship: "Your Drive. Your Soundtrack. Our Care.",
  coverage: "Every Mile, Every Station, Covered.",
  hero: "Hit the Road. Tune Into Everything.",
  lifestyle: "Better Cars. Better Sound. Better Journeys.",
  music: "Where Great Drives Meet Non-Stop Music.",
  vibe: "Rent the Ride. Own the Vibe.",
  short: "Drive & Tune In.",
  miles: "Miles & Music, Simplified.",
  ready: "Road-Ready. Radio-Ready.",
  concierge: "Your Road Trip Concierge—From Keys to Playlists.",
  trust: "Seamless Rentals. Uninterrupted Radio. 24/7 Care.",
} as const;
