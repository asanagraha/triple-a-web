"use client";

import { useActionState } from "react";
import { uploadDocument, type UploadState } from "./actions";
import type { Dictionary } from "@/lib/i18n";
import {
  fieldHint,
  fieldInput,
  fieldLabel,
  formError,
  formSuccess,
  buttonOutline,
} from "@/lib/styles";

type UploadFormProps = {
  locale: string;
  copy: Dictionary["portal"]["dashboard"];
  requirements: Array<{ id: string; label: string }>;
};

const initialState: UploadState = { status: "idle" };

export function UploadForm({ locale, copy, requirements }: UploadFormProps) {
  const [state, formAction, pending] = useActionState(
    uploadDocument,
    initialState,
  );

  const errorMessage =
    state.status === "error"
      ? state.code === "missing"
        ? copy.fileMissing
        : state.code === "tooLarge"
          ? copy.fileTooLarge
          : state.code === "type"
            ? copy.fileType
            : copy.uploadError
      : null;

  return (
    <form action={formAction} className="mt-4">
      <input type="hidden" name="locale" value={locale} />
      <label htmlFor="portal-file" className={fieldLabel}>
        {copy.uploadHeading}
      </label>
      <input
        id="portal-file"
        name="file"
        type="file"
        required
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        className={`${fieldInput} file:mr-4 file:border-0 file:bg-mist file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-navy`}
      />
      <p className={fieldHint}>{copy.uploadHint}</p>

      {requirements.length > 0 ? (
        <div className="mt-4">
          <label htmlFor="portal-requirement" className={fieldLabel}>
            {copy.uploadRequestLabel}
          </label>
          <select
            id="portal-requirement"
            name="requirementId"
            defaultValue=""
            className={fieldInput}
          >
            <option value="">{copy.uploadRequestGeneral}</option>
            {requirements.map((requirement) => (
              <option key={requirement.id} value={requirement.id}>
                {requirement.label}
              </option>
            ))}
          </select>
          <p className={fieldHint}>{copy.uploadRequestHint}</p>
        </div>
      ) : null}

      {errorMessage ? (
        <p role="alert" className={formError}>
          {errorMessage}
        </p>
      ) : null}

      {state.status === "success" ? (
        <p role="status" className={formSuccess}>
          {copy.uploadSuccess}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className={`${buttonOutline} mt-4 w-full disabled:cursor-wait disabled:opacity-60`}
      >
        {pending ? copy.uploading : copy.uploadButton}
      </button>

      <p className="mt-4 border-l-2 border-gold pl-3 text-xs leading-5 text-navy/65">
        {copy.uploadSecurity}
      </p>
    </form>
  );
}
