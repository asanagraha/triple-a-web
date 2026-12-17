"use client";

import type { ReactNode } from "react";

type ConfirmSubmitButtonProps = {
  action: (formData: FormData) => Promise<void>;
  message: string;
  className?: string;
  children: ReactNode;
  name?: string;
  value?: string;
};

/**
 * Submit button bound to a server action, with a native confirmation step.
 * Used for destructive admin actions inside plain server-rendered forms.
 */
export function ConfirmSubmitButton({
  action,
  message,
  className,
  children,
  name,
  value,
}: ConfirmSubmitButtonProps) {
  return (
    <button
      type="submit"
      formAction={action}
      formNoValidate
      name={name}
      value={value}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
