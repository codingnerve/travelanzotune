import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { BRAND_NAME, COMPANY_NAME, WEBSITE_DOMAIN } from "../data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for using ${WEBSITE_DOMAIN} and the services of ${BRAND_NAME}.`,
};

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      eyebrow="Legal"
      intro={`These Terms of Service govern your use of ${WEBSITE_DOMAIN} and the concierge services provided by ${BRAND_NAME}, operated by ${COMPANY_NAME}. By using our website or services, you agree to these terms.`}
      sections={[
        {
          heading: "Our Services",
          paragraphs: [
            `${BRAND_NAME} is an independent travel concierge and satellite radio subscription service provider. We arrange car rentals with third-party rental companies and satellite radio service with third-party providers. We are not a rental car company or a satellite network operator.`,
          ],
        },
        {
          heading: "Third-Party Terms",
          paragraphs: [
            "Your rental is governed by the rental company's agreement, and your radio service by the provider's customer agreement. Please review those terms; they apply in addition to ours, along with our Car Rental Terms and Radio Subscription Policy.",
          ],
        },
        {
          heading: "Your Responsibilities",
          bullets: [
            "Provide accurate and complete information for every booking and activation.",
            "Be authorized to use the payment method you provide.",
            "Follow the rules of the rental company and radio provider.",
            "Use our website lawfully and not attempt to disrupt or misuse it.",
          ],
        },
        {
          heading: "Pricing & Availability",
          paragraphs: [
            "Prices, vehicles, plans, and promotions are subject to change and availability until confirmed. We aim to keep information accurate but cannot guarantee that the lowest rate is always available.",
          ],
        },
        {
          heading: "Intellectual Property",
          paragraphs: [
            `The ${BRAND_NAME} name, logo, and website content are owned by ${COMPANY_NAME}. Third-party names and trademarks belong to their respective owners and are used for identification only.`,
          ],
        },
        {
          heading: "Limitation of Liability",
          paragraphs: [
            "To the extent permitted by law, we are not liable for the acts or omissions of rental companies or radio providers, for service interruptions outside our control, or for indirect or consequential losses. Our total liability for any claim is limited to the service fees you paid us for the service concerned.",
          ],
        },
        {
          heading: "Governing Law",
          paragraphs: ["These terms are governed by the laws of the State of Texas, without regard to conflict-of-law principles."],
        },
        {
          heading: "Changes",
          paragraphs: ["We may update these terms from time to time. Continued use of our services after an update means you accept the revised terms."],
        },
      ]}
    />
  );
}
