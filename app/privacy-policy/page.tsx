import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { BRAND_NAME, COMPANY_NAME } from "../data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND_NAME} collects, uses, and protects your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      eyebrow="Your Data"
      intro={`This Privacy Policy explains how ${BRAND_NAME}, operated by ${COMPANY_NAME}, collects, uses, and protects information when you use our website or contact our concierge team.`}
      sections={[
        {
          heading: "Information We Collect",
          bullets: [
            "Contact details you give us, such as your name, phone number, and email address.",
            "Trip details, such as pickup locations, dates, vehicle preferences, and driver information needed for a reservation.",
            "Satellite radio details, such as your radio ID, vehicle make and model, and plan choices.",
            "Payment information, processed by secure payment processors or suppliers to complete your purchase.",
            "Technical data, such as browser type, device information, and pages visited.",
          ],
        },
        {
          heading: "How We Use Information",
          bullets: [
            "To make, change, and support car rental reservations and satellite radio subscriptions.",
            "To respond to your calls, emails, and requests.",
            "To send confirmations, receipts, and important service messages.",
            "To improve our website and services and to prevent fraud.",
          ],
        },
        {
          heading: "Sharing Information",
          paragraphs: [
            "We share information only as needed to deliver your service: with rental companies to make your reservation, with satellite radio providers to activate or manage your subscription, with payment processors, and with service providers who support our operations. We do not sell your personal information.",
          ],
        },
        {
          heading: "Calls & Communications",
          paragraphs: [
            "Calls may be recorded for quality and training purposes. You can opt out of marketing emails at any time using the unsubscribe link or by contacting us; we will still send messages related to your bookings and subscriptions.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "We use essential cookies to run the website and may use analytics cookies to understand how it is used. You can control cookies through your browser settings.",
          ],
        },
        {
          heading: "Data Security & Retention",
          paragraphs: [
            "We use reasonable administrative, technical, and physical safeguards to protect your information, and keep it only as long as needed for the purposes above or as required by law.",
          ],
        },
        {
          heading: "Your Rights",
          paragraphs: [
            "Depending on where you live, you may have the right to access, correct, delete, or limit the use of your personal information. Contact us to make a request; we will verify your identity before responding.",
          ],
        },
        {
          heading: "Children's Privacy",
          paragraphs: ["Our services are not directed to children under 13, and we do not knowingly collect their personal information."],
        },
        {
          heading: "Changes to This Policy",
          paragraphs: ["We may update this policy from time to time. The \"Last updated\" date above shows when it was last revised."],
        },
      ]}
    />
  );
}
