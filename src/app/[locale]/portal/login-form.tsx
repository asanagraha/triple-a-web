"use client";

import { useActionState } from "react";
import { loginClient, type ClientLoginState } from "./actions";
import type { Dictionary } from "@/lib/i18n";
import {
  fieldInput,
  fieldLabel,
  formError,
  buttonGold,
} from "@/lib/styles";

type ClientLoginFormProps = {
  locale: string;
  copy: Dictionary["portal"]["login"];
};

const initialState: ClientLoginState = { status: "idle" };

export function ClientLoginForm({ locale, copy }: ClientLoginFormProps) {
  const [state, formAction, pending] = useActionState(
    loginClient,
    initialState,
  );

  const message =
    state.status === "error"
      ? state.code === "rate"
        ? copy.rate
        : state.code === "invalid"
          ? copy.invalid
          : copy.invalid
      : null;

  return (
    <form
      action={formAction}
      autoComplete="off"
      className="border border-navy/10 bg-white p-6 sm:p-8"
    >
      <input type="hidden" name="locale" value={locale} />
      <label htmlFor="portal-code" className={fieldLabel}>
        {copy.codeLabel}
      </label>
      <input
        id="portal-code"
        name="code"
        type="text"
        required
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        placeholder="TA-XXXX-XXXX"
        className={`${fieldInput} font-mono tracking-[0.12em] uppercase`}
      />

      {message ? (
        <p role="alert" className={formError}>
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className={`${buttonGold} mt-5 w-full disabled:cursor-wait disabled:opacity-60`}
      >
        {pending ? copy.submitting : copy.submit}
      </button>

      <p className="mt-4 border-l-2 border-gold pl-3 text-xs leading-5 text-navy/65">
        {copy.securityNote}
      </p>
      <p className="mt-3 text-xs leading-5 text-navy/60">{copy.help}</p>
    </form>
  );
}
