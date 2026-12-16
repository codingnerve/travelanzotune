import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { BRAND_NAME } from "../data/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `How cancellations and refunds work for car rentals and satellite radio subscriptions arranged through ${BRAND_NAME}.`,
};

export default function RefundCancellationPolicyPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      eyebrow="Rentals & Radio"
      intro={`${BRAND_NAME} arranges car rentals with third-party rental companies and satellite radio service with third-party providers. Cancellations and refunds are governed by those suppliers' rules together with the terms below.`}
      sections={[
        {
          heading: "Car Rental Cancellations",
          bullets: [
            "Pay-at-pickup reservations can usually be cancelled before the scheduled pickup time without charge.",
            "Prepaid reservations may carry a cancellation fee or be non-refundable, depending on the rate you chose. We will explain the rules before you book.",
            "No-shows and early returns are handled according to the rental supplier's policy.",
          ],
        },
        {
          heading: "Satellite Radio Cancellations",
          bullets: [
            "Recurring subscriptions can be cancelled at any time; cancel before the renewal date to avoid the next charge.",
            "Refunds for unused portions of a term depend on the radio provider's policy and the plan purchased.",
            "Short-term passes are generally non-refundable once activated, unless the service could not be delivered.",
          ],
        },
        {
          heading: "Bundles",
          paragraphs: [
            "When a rental and radio service are booked together, each component is cancelled and refunded under its own rules. Cancelling the rental does not automatically cancel a recurring radio subscription—please tell us which services to cancel.",
          ],
        },
        {
          heading: "Concierge Service Fees",
          paragraphs: [
            "Any service fee charged by us will be disclosed before purchase. Service fees are refundable if we cancel your booking or cannot deliver the service you paid for.",
          ],
        },
        {
          heading: "How to Request a Cancellation or Refund",
          bullets: [
            "Call or email us with your name, email address, and confirmation number or radio ID.",
            "We will confirm the cancellation in writing and tell you any refund amount you are eligible for.",
            "Approved refunds are returned to the original payment method, usually within 5–10 business days depending on your bank.",
          ],
        },
        {
          heading: "Billing Disputes",
          paragraphs: [
            "If you see a charge you don't recognize, contact us first—most issues can be resolved quickly with a copy of your receipt.",
          ],
        },
      ]}
    />
  );
}
