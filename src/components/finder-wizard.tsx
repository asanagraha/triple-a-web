"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckMark } from "@/components/icons";
import {
  finderNeeds,
  finderProfiles,
  getFinderRecommendation,
  type FinderNeed,
  type FinderProfile,
} from "@/data/finder";
import type { ServiceSlug } from "@/data/services";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import {
  buttonGold,
  buttonOutline,
  fieldHint,
  textLink,
} from "@/lib/styles";

type ServiceSummary = {
  slug: ServiceSlug;
  name: string;
  summary: string;
  price: string;
};

type FinderWizardProps = {
  locale: Locale;
  copy: Dictionary["finder"];
  serviceSummaries: ServiceSummary[];
};

type Step = 1 | 2 | 3;

export function FinderWizard({
  locale,
  copy,
  serviceSummaries,
}: FinderWizardProps) {
  const [step, setStep] = useState<Step>(1);
  const [profile, setProfile] = useState<FinderProfile | null>(null);
  const [need, setNeed] = useState<FinderNeed | null>(null);

  const resultSlugs =
    profile && need ? getFinderRecommendation(profile, need) : [];
  const results = resultSlugs
    .map((slug) => serviceSummaries.find((service) => service.slug === slug))
    .filter((service): service is ServiceSummary => Boolean(service));

  function startOver() {
    setStep(1);
    setProfile(null);
    setNeed(null);
  }

  return (
    <div className="border border-navy/10 bg-white">
      <div className="border-b border-navy/10 bg-mist px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">
            {copy.stepLabel
              .replace("{current}", String(step))
              .replace("{total}", "3")}
          </p>
          <ol className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy/60">
            {copy.stepNames.map((name, index) => (
              <li
                key={name}
                aria-current={step === index + 1 ? "step" : undefined}
                className={
                  step === index + 1 ? "font-semibold text-navy" : undefined
                }
              >
                {index + 1}. {name}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-3 h-1 w-full bg-navy/10" aria-hidden="true">
          <div
            className="h-1 bg-gold transition-all"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className="px-5 py-7 sm:px-8 sm:py-9">
        {step === 1 ? (
          <fieldset>
            <legend className="font-display text-2xl text-navy">
              {copy.profileQuestion}
            </legend>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {finderProfiles.map((key) => {
                const item = copy.profiles[key];
                const selected = profile === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setProfile(key)}
                    className={`flex min-h-24 items-start gap-3 border p-4 text-left transition-colors ${
                      selected
                        ? "border-gold bg-gold/10"
                        : "border-navy/15 bg-white hover:border-navy/40"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border ${
                        selected
                          ? "border-gold bg-gold text-navy"
                          : "border-navy/20 text-transparent"
                      }`}
                    >
                      <CheckMark className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-navy">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-navy/65">
                        {item.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-7 flex justify-end">
              <button
                type="button"
                disabled={!profile}
                onClick={() => setStep(2)}
                className={`${buttonGold} disabled:cursor-not-allowed disabled:opacity-45`}
              >
                {copy.continue}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </fieldset>
        ) : null}

        {step === 2 ? (
          <fieldset>
            <legend className="font-display text-2xl text-navy">
              {copy.needQuestion}
            </legend>
            <div className="mt-6 grid gap-3">
              {finderNeeds.map((key) => {
                const selected = need === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setNeed(key)}
                    className={`flex items-center gap-3 border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                      selected
                        ? "border-gold bg-gold/10 text-navy"
                        : "border-navy/15 bg-white text-navy/75 hover:border-navy/40"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                        selected
                          ? "border-gold bg-gold text-navy"
                          : "border-navy/20 text-transparent"
                      }`}
                    >
                      <CheckMark className="h-3.5 w-3.5" />
                    </span>
                    {copy.needs[key]}
                  </button>
                );
              })}
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className={buttonOutline}
              >
                {copy.back}
              </button>
              <button
                type="button"
                disabled={!need}
                onClick={() => setStep(3)}
                className={`${buttonGold} disabled:cursor-not-allowed disabled:opacity-45`}
              >
                {copy.showResult}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </fieldset>
        ) : null}

        {step === 3 ? (
          <div aria-live="polite">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="mt-2 font-display text-2xl text-navy">
              {copy.resultTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-navy/70">
              {copy.resultIntro}
            </p>

            {results.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {results.map((service, index) => (
                  <article
                    key={service.slug}
                    className="flex h-full flex-col border border-navy/10 bg-mist p-5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/60">
                      {index === 0 ? copy.recommended : copy.browseAll}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug text-navy">
                      {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-navy/70">
                      {service.summary}
                    </p>
                    <p className="mt-4 text-xs font-semibold text-navy/60">
                      {service.price}
                    </p>
                    <Link
                      href={localePath(locale, `/services/${service.slug}`)}
                      className={`${textLink} mt-4`}
                    >
                      {copy.viewService}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-6 border border-gold/40 bg-mist p-4 text-sm leading-6 text-navy/70">
                {copy.empty}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={localePath(locale, "/contact")} className={buttonGold}>
                {copy.book}
              </Link>
              <Link
                href={localePath(locale, "/services")}
                className={buttonOutline}
              >
                {copy.browseAll}
              </Link>
              <button
                type="button"
                onClick={startOver}
                className="text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
              >
                {copy.startOver}
              </button>
            </div>

            <p className={`${fieldHint} mt-6 max-w-2xl`}>{copy.disclaimer}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
