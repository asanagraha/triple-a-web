"use client";

import { useActionState } from "react";
import { loginAdmin, type AdminLoginState } from "./actions";
import { adminButton, adminInput, adminLabel } from "@/lib/styles";

const initialState: AdminLoginState = { status: "idle" };

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAdmin,
    initialState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <div>
        <label htmlFor="admin-email" className={adminLabel}>
          Email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className={adminInput}
        />
      </div>
      <div>
        <label htmlFor="admin-password" className={adminLabel}>
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={adminInput}
        />
      </div>

      {state.message ? (
        <p
          role="alert"
          className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className={`${adminButton} w-full disabled:cursor-wait disabled:opacity-60`}
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
