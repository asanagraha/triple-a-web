"use client";

import { useActionState } from "react";
import { generateClientCode, type CodeState } from "../../../actions";
import { adminButton, adminInput, adminLabel } from "@/lib/styles";

const initialState: CodeState = { status: "idle" };

export function CodeGenerator({ clientId }: { clientId: string }) {
  const [state, formAction, pending] = useActionState(
    generateClientCode,
    initialState,
  );

  return (
    <div>
      <form action={formAction}>
        <input type="hidden" name="id" value={clientId} />
        <button
          type="submit"
          disabled={pending}
          className={`${adminButton} disabled:cursor-wait disabled:opacity-60`}
        >
          {pending ? "Generating..." : "Generate access code"}
        </button>
      </form>

      {state.status === "success" && state.code ? (
        <div className="mt-4 border border-emerald-300 bg-emerald-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">
            New code — copy it now
          </p>
          <p className="mt-2 select-all font-mono text-lg font-semibold tracking-[0.12em] text-emerald-900">
            {state.code}
          </p>
          <p className="mt-2 text-xs leading-5 text-emerald-800">
            It is stored hashed and cannot be shown again. Generating a new code
            signs the client out everywhere.
          </p>
        </div>
      ) : null}

      {state.status === "error" ? (
        <p className="mt-4 border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
          {state.message ?? "Could not create a code."}
        </p>
      ) : null}

      <label htmlFor={`code-${clientId}`} className={`${adminLabel} mt-5`}>
        Current code
      </label>
      <input
        id={`code-${clientId}`}
        value="Hidden — generate a new code to replace it"
        readOnly
        className={`${adminInput} bg-slate-50 text-slate-500`}
      />
    </div>
  );
}
