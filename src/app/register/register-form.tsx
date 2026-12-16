"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { safeNext } from "@/app/login/login-form";
import { useAuth } from "@/components/auth";
import { Field, FieldError, focusFirstError, formValues } from "@/components/field";
import { useLang } from "@/components/i18n";
import { useToast } from "@/components/toast";
import { passwordScore, rules, validate } from "@/lib/validate";

const schema = {
  name: rules.name,
  email: rules.email,
  password: rules.newPassword,
  confirm: rules.confirm,
  terms: rules.terms,
};
type Name = keyof typeof schema;

const BAR = ["bg-red-600", "bg-amber-500", "bg-lime-600", "bg-emerald-600"];

export function RegisterForm() {
  const { t } = useLang();
  const { ready, user, register } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState(false);
  const score = passwordScore(password);

  useEffect(() => {
    if (ready && user && !busy) router.replace(next);
  }, [ready, user, busy, next, router]);

  // Check a field when the user leaves it, and re-check fields that already show an error as they type
  const check = (form: HTMLFormElement, name: string) => {
    const rule = schema[name as Name];
    if (!rule) return;
    const values = formValues(form);
    setErrors((er) => ({ ...er, [name]: rule(values[name] ?? "", values) ?? "" }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = formValues(form);
    const errs = validate(values, schema);
    setErrors(errs);
    setSummary(Object.keys(errs).length > 0);
    if (Object.keys(errs).length) return focusFirstError(form, errs);

    setBusy(true);
    const result = await register(values.name, values.email, values.password);
    if (result !== "ok") {
      setBusy(false);
      setErrors({ email: result });
      return focusFirstError(form, { email: result });
    }
    toast({ title: t("welcome", { name: values.name.trim().split(/\s+/)[0] }), body: t("welcomeBody") });
    router.push(next);
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      onBlur={(e) => {
        const el = e.target as unknown as HTMLInputElement;
        if (el.name && el.type !== "checkbox" && el.value) check(e.currentTarget, el.name);
      }}
      onChange={(e) => {
        const el = e.target as unknown as HTMLInputElement;
        if (errors[el.name] || el.type === "checkbox") check(e.currentTarget, el.name);
        if (el.name === "password" && errors.confirm) check(e.currentTarget, "confirm");
      }}
      className="space-y-5"
    >
      {summary && Object.values(errors).some(Boolean) && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <FieldError text={t("fixErrors")} />
        </div>
      )}
      <Field name="name" label={t("fullName")} autoComplete="name" error={errors.name || undefined} />
      <Field name="email" type="email" label={t("email")} autoComplete="email" inputMode="email" error={errors.email || undefined} />
      <Field
        name="password"
        type="password"
        reveal
        label={t("password")}
        autoComplete="new-password"
        hint={t("passwordHint")}
        error={errors.password || undefined}
        onInput={(e) => setPassword(e.currentTarget.value)}
      >
        {password && (
          <div className="mt-2 flex items-center gap-3" aria-live="polite">
            <div className="grid flex-1 grid-cols-4 gap-1">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={`h-1 rounded-full transition ${n <= score ? BAR[score - 1] : "bg-ink/10"}`} />
              ))}
            </div>
            <span className="w-24 text-right text-xs text-ink/70">
              {t("passwordStrength")}: {t(`strength${score}`)}
            </span>
          </div>
        )}
      </Field>
      <Field name="confirm" type="password" reveal label={t("confirmPassword")} autoComplete="new-password" error={errors.confirm || undefined} />

      <div>
        <label className="flex cursor-pointer items-start gap-2 text-sm text-ink/80">
          <input
            type="checkbox"
            name="terms"
            aria-invalid={errors.terms ? true : undefined}
            aria-describedby={errors.terms ? "f-terms-err" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
          />
          {t("acceptTerms")}
        </label>
        {errors.terms && <FieldError id="f-terms-err" text={t(errors.terms)} />}
      </div>

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-ink py-3.5 text-xs uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] transition hover:bg-ink/85 disabled:opacity-50 md:text-[13px]"
      >
        {busy ? t("creating") : t("createAccount")}
      </button>
      <p className="text-center text-sm text-ink/70">
        {t("haveAccount")}{" "}
        <Link href={`/login${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-medium text-ink underline underline-offset-4">
          {t("signIn")}
        </Link>
      </p>
    </form>
  );
}
