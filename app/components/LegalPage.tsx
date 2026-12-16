import React from "react";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "./ui";
import { BRAND_NAME, COMPANY_ADDRESS_LINE1, COMPANY_ADDRESS_LINE2, COMPANY_NAME, LAST_UPDATED, PHONE_DISPLAY, PHONE_HREF, SUPPORT_EMAIL } from "../data/site";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export function LegalPage({
  title,
  eyebrow,
  intro,
  sections,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero breadcrumb={title} eyebrow={eyebrow} title={title} intro={`Last updated: ${LAST_UPDATED}`} />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <article className="space-y-9 rounded-[2rem] border border-line bg-card p-7 text-sm leading-relaxed text-ink-soft sm:p-12">
          <p className="text-base">{intro}</p>
          {sections.map((s, i) => (
            <section key={s.heading} className="space-y-3">
              <h2 className="font-display text-xl font-bold text-forest-900 sm:text-2xl">
                {i + 1}. {s.heading}
              </h2>
              {s.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.bullets && (
                <ul className="list-disc space-y-2 pl-5 marker:text-gold-500">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section className="rounded-2xl bg-forest-50 p-6">
            <h2 className="font-display text-lg font-bold text-forest-900">Questions about this policy?</h2>
            <p className="mt-2">
              {BRAND_NAME} is operated by {COMPANY_NAME}, {COMPANY_ADDRESS_LINE1}, {COMPANY_ADDRESS_LINE2}.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 font-semibold text-cream hover:bg-forest-700">
                <Phone className="h-4 w-4 text-gold-400" /> {PHONE_DISPLAY}
              </a>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 font-semibold text-forest-900 hover:border-gold-500">
                <Mail className="h-4 w-4 text-gold-600" /> {SUPPORT_EMAIL}
              </a>
            </div>
          </section>
        </article>
      </div>
    </>
  );
}
