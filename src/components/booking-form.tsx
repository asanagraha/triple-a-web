"use client";

import { useActionState } from "react";
import { submitBooking, type BookingState } from "@/app/[locale]/contact/actions";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  fieldHint,
  fieldInput,
  fieldLabel,
  formError,
  formSuccess,
  buttonGold,
} from "@/lib/styles";

type ServiceOption = {
  slug: string;
  label: string;
};

type BookingFormProps = {
  locale: Locale;
  copy: Dictionary["booking"];
  services: ServiceOption[];
  pagePath: string;
};

const initialState: BookingState = { status: "idle" };

export function BookingForm({
  locale,
  copy,
  services,
  pagePath,
}: BookingFormProps) {
  const [state, formAction, pending] = useActionState(
    submitBooking,
    initialState,
  );

  const errorMessage =
    state.status === "error"
      ? state.code === "rate"
        ? copy.rateLimited
        : state.code === "invalid"
          ? copy.invalid
          : copy.error
      : null;

  return (
    <form action={formAction} className="border border-navy/10 bg-white p-6 sm:p-8">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="pagePath" value={pagePath} />

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company_website">{copy.honeypot}</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className={fieldLabel}>
            {copy.name}
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="booking-email" className={fieldLabel}>
            {copy.email}
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="booking-phone" className={fieldLabel}>
            {copy.phone}
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            required
            minLength={6}
            maxLength={40}
            autoComplete="tel"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="booking-service" className={fieldLabel}>
            {copy.service}
          </label>
          <select
            id="booking-service"
            name="service"
            required
            defaultValue=""
            className={fieldInput}
          >
            <option value="" disabled>
              {copy.servicePlaceholder}
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="booking-date" className={fieldLabel}>
            {copy.preferredDate}
          </label>
          <input
            id="booking-date"
            name="preferredDate"
            type="date"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="booking-time" className={fieldLabel}>
            {copy.preferredTime}
          </label>
          <input
            id="booking-time"
            name="preferredTime"
            type="time"
            className={fieldInput}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="booking-message" className={fieldLabel}>
          {copy.message}
        </label>
        <textarea
          id="booking-message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          className={fieldInput}
        />
        <p className={fieldHint}>{copy.messageHint}</p>
      </div>

      <p className="mt-5 border-l-2 border-gold pl-3 text-xs leading-6 text-navy/65">
        {copy.privacy}
      </p>

      {errorMessage ? (
        <p role="alert" className={formError}>
          {errorMessage}
        </p>
      ) : null}

      {state.status === "success" ? (
        <p role="status" className={formSuccess}>
          {copy.success}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className={`${buttonGold} mt-6 w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto`}
      >
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
