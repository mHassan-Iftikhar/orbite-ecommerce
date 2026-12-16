"use client";

import { useState } from "react";
import { Alert, Eye, EyeOff } from "./icons";
import { useLang } from "./i18n";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  /** i18n key of the current error, if any */
  error?: string;
  hint?: string;
  /** Adds a show/hide toggle for password fields */
  reveal?: boolean;
  children?: React.ReactNode;
};

/** Labelled input with inline error text, wired up for screen readers (aria-invalid / aria-describedby). */
export function Field({ name, label, error, hint, reveal, children, className = "", type = "text", ...rest }: Props) {
  const { t } = useLang();
  const [shown, setShown] = useState(false);
  const id = `f-${name}`;
  const describedBy = [error && `${id}-err`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/70 md:text-xs">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={reveal && shown ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none transition placeholder:text-mute md:text-[15px] ${
            reveal ? "pr-11" : ""
          } ${error ? "border-red-600 focus:border-red-600" : "border-line focus:border-ink"}`}
          {...rest}
        />
        {reveal && (
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            aria-label={shown ? t("hidePassword") : t("showPassword")}
            aria-pressed={shown}
            className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-mute transition hover:text-ink"
          >
            {shown ? <EyeOff /> : <Eye />}
          </button>
        )}
      </div>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-mute md:text-[13px]">
          {hint}
        </p>
      )}
      {error && <FieldError id={`${id}-err`} text={t(error)} />}
    </div>
  );
}

export function FieldError({ id, text }: { id?: string; text: string }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 md:text-[13px]">
      <Alert /> {text}
    </p>
  );
}

/** Read a form's text values into a plain object. */
export function formValues(form: HTMLFormElement) {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => (out[k] = String(v)));
  return out;
}

/** Move focus to the first field that has an error. */
export function focusFirstError(form: HTMLFormElement, errors: Record<string, string>) {
  const first = Object.keys(errors)[0];
  if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
}
