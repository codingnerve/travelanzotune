import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { BRAND_NAME } from "../data/site";

export const metadata: Metadata = {
  title: "Radio Subscription Policy",
  description: `How satellite radio subscriptions, activations, renewals, and support work with ${BRAND_NAME}.`,
};

export default function RadioSubscriptionPolicyPage() {
  return (
    <LegalPage
      title="Radio Subscription Policy"
      eyebrow="Satellite Radio"
      intro={`This policy explains how ${BRAND_NAME} handles satellite radio subscriptions, activations, renewals, and support. Satellite programming is delivered by third-party radio providers ("Provider"), whose customer agreement also applies to your service.`}
      sections={[
        {
          heading: "Eligibility & Equipment",
          bullets: [
            "Service requires a compatible satellite radio receiver, or a compatible device for app-based listening.",
            "You are responsible for providing the correct radio ID and vehicle details.",
            "Reception requires a clear view of the sky; tunnels, garages, tall buildings, and dense cover may interrupt the signal.",
          ],
        },
        {
          heading: "Plans & Pricing",
          paragraphs: [
            "Plan names, channel line-ups, and prices are set by the Provider and may change. We quote the plan, term, price, taxes, and any fees before activation, and send a written confirmation by email.",
          ],
        },
        {
          heading: "Activation",
          paragraphs: [
            "Activation usually completes within minutes of processing, provided the vehicle is on and the receiver has a clear view of the sky. If channels do not appear, contact us for a signal refresh at no extra charge.",
          ],
        },
        {
          heading: "Billing & Automatic Renewal",
          bullets: [
            "Recurring plans renew automatically at the end of each term unless cancelled before the renewal date.",
            "We will tell you whether your plan renews automatically and the price it renews at before you subscribe.",
            "Short-term passes, such as the Road Trip Pass, end at the end of the period you purchased.",
          ],
        },
        {
          heading: "Plan Changes",
          paragraphs: [
            "You may upgrade or downgrade at any time by contacting us. Changes take effect according to the Provider's rules, and any price difference will be explained before the change is made.",
          ],
        },
        {
          heading: "Transfers",
          paragraphs: [
            "Service can generally be transferred to another eligible vehicle or receiver. Transfer fees, if any, will be disclosed in advance.",
          ],
        },
        {
          heading: "Cancellation",
          paragraphs: ["You may cancel by calling or emailing us. Refund eligibility is described in our Refund & Cancellation Policy."],
        },
        {
          heading: "Service Interruptions",
          paragraphs: [
            "Satellite reception can be affected by terrain, weather, obstructions, and Provider maintenance. We are not responsible for interruptions outside our control, but our team will help troubleshoot any issue.",
          ],
        },
      ]}
    />
  );
}
