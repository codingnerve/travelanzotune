import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { BRAND_NAME } from "../data/site";

export const metadata: Metadata = {
  title: "Car Rental Terms",
  description: `Terms that apply to car rental reservations arranged through ${BRAND_NAME}.`,
};

export default function CarRentalTermsPage() {
  return (
    <LegalPage
      title="Car Rental Terms"
      eyebrow="Rentals"
      intro={`These Car Rental Terms apply to vehicle reservations arranged through ${BRAND_NAME} ("we," "us," or "our"). We act as an independent booking concierge; your rental contract is with the third-party rental company ("Supplier") that provides the vehicle.`}
      sections={[
        {
          heading: "Our Role",
          paragraphs: [
            "We help you compare vehicles and rates, make reservations, and manage changes. We do not own, operate, or maintain rental vehicles. The Supplier is responsible for the vehicle, its condition, insurance products it sells, and the rental agreement you sign at pickup.",
          ],
        },
        {
          heading: "Driver Requirements",
          bullets: [
            "Every driver must present a valid, unexpired driver's license at pickup.",
            "Minimum age requirements and young-driver surcharges are set by each Supplier and location.",
            "Most Suppliers require a major credit card in the main driver's name; debit card acceptance varies.",
            "Suppliers may refuse a rental if their requirements are not met; we are not responsible for such refusals.",
          ],
        },
        {
          heading: "Rates, Taxes & Fees",
          paragraphs: [
            "Rates are quoted at the time of booking and may change until the reservation is confirmed. Local taxes, airport concession fees, fuel charges, mileage limits, one-way fees, and optional extras may be collected by the Supplier at the counter. We will explain known charges before you book.",
          ],
        },
        {
          heading: "Deposits & Security Holds",
          paragraphs: [
            "Suppliers usually place a temporary authorization hold on your card at pickup. The amount and release timing are set by the Supplier and your card issuer.",
          ],
        },
        {
          heading: "Changes, Late Pickups & No-Shows",
          bullets: [
            "Call us to change dates, locations, or vehicle class; changes are subject to availability and may change the rate.",
            "If you will arrive late, let us or the Supplier know—vehicles may be released after a grace period.",
            "No-shows may forfeit prepaid amounts according to the Supplier's rules.",
          ],
        },
        {
          heading: "Insurance & Liability",
          paragraphs: [
            "Coverage options such as collision damage waivers are offered by the Supplier. Review your personal auto insurance and credit card benefits before purchasing. You are responsible for the vehicle, tolls, traffic violations, and damage as set out in the Supplier's rental agreement.",
          ],
        },
        {
          heading: "Satellite Radio in Rental Vehicles",
          paragraphs: [
            "Where you add satellite radio to a rental, availability depends on the vehicle being equipped with a compatible receiver. Radio services are governed by our Radio Subscription Policy.",
          ],
        },
        {
          heading: "Cancellations & Refunds",
          paragraphs: ["Cancellations and refunds are handled under our Refund & Cancellation Policy and the Supplier's rules."],
        },
      ]}
    />
  );
}
