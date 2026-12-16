"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth";
import { Field, FieldError, focusFirstError, formValues } from "@/components/field";
import { useLang } from "@/components/i18n";
import { useToast } from "@/components/toast";
import { rules, validate } from "@/lib/validate";

const schema = { email: rules.email, password: rules.password };

/** Only follow same-site paths after signing in. */
export const safeNext = (next: string | null) => (next && next.startsWith("/") && !next.startsWith("//") ? next : "/account");

export function LoginForm() {
  const { t } = useLang();
  const { ready, user, login } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  // Already signed in: go straight to the account
  useEffect(() => {
    if (ready && user && !busy) router.replace(next);
  }, [ready, user, busy, next, router]);

  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget;
    const check = schema[name as keyof typeof schema];
    if (check && value) setErrors((er) => ({ ...er, [name]: check(value, {}) ?? "" }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = formValues(form);
    const errs = validate(values, schema);
    setErrors(errs);
    setFormError("");
    if (Object.keys(errs).length) return focusFirstError(form, errs);

    setBusy(true);
    const result = await login(values.email, values.password, values.remember === "on");
    if (result === "errWrongLogin") {
      setBusy(false);
      setFormError(result);
      (form.elements.namedItem("password") as HTMLInputElement).select();
      return;
    }
    toast({ title: t("welcomeBack", { name: result.name.split(" ")[0] }) });
    router.push(next);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {formError && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <FieldError text={t(formError)} />
        </div>
      )}
      <Field name="email" type="email" label={t("email")} autoComplete="email" inputMode="email" error={errors.email || undefined} onBlur={onBlur} />
      <Field name="password" type="password" reveal label={t("password")} autoComplete="current-password" error={errors.password || undefined} />
      <label className="flex cursor-pointer items-center gap-2 text-sm text-ink/80">
        <input type="checkbox" name="remember" defaultChecked className="h-4 w-4 accent-ink" />
        {t("rememberMe")}
      </label>
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-ink py-3.5 text-xs uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] transition hover:bg-ink/85 disabled:opacity-50 md:text-[13px]"
      >
        {busy ? t("signingIn") : t("signIn")}
      </button>
      <p className="text-center text-sm text-ink/70">
        {t("noAccount")}{" "}
        <Link href={`/register${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-medium text-ink underline underline-offset-4">
          {t("createAccount")}
        </Link>
      </p>
    </form>
  );
}
