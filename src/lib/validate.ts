/**
 * Field rules shared by the sign-in, registration and checkout forms.
 * Each check returns an i18n key for the error message, or null when the value is fine.
 */
export type Check = (value: string, all: Record<string, string>) => string | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const rules = {
  name: ((v) => (!v.trim() ? "errNameRequired" : v.trim().length < 2 ? "errNameShort" : /\d/.test(v) ? "errNameDigits" : null)) as Check,
  email: ((v) => (!v.trim() ? "errEmailRequired" : !EMAIL.test(v.trim()) ? "errEmailFormat" : null)) as Check,
  password: ((v) => (!v ? "errPasswordRequired" : null)) as Check,
  newPassword: ((v) =>
    !v ? "errPasswordRequired" : v.length < 8 ? "errPasswordShort" : !/[a-zA-Z]/.test(v) || !/\d/.test(v) ? "errPasswordMix" : null) as Check,
  confirm: ((v, all) => (!v ? "errConfirmRequired" : v !== all.password ? "errConfirmMatch" : null)) as Check,
  phone: ((v) => {
    if (!v.trim()) return "errPhoneRequired";
    const digits = v.replace(/\D/g, "");
    return !/^\+?[\d\s()-]+$/.test(v.trim()) || digits.length < 7 || digits.length > 15 ? "errPhoneFormat" : null;
  }) as Check,
  address: ((v) => (!v.trim() ? "errAddressRequired" : v.trim().length < 5 ? "errAddressShort" : null)) as Check,
  city: ((v) => (!v.trim() ? "errCityRequired" : /\d/.test(v) ? "errCityFormat" : null)) as Check,
  postal: ((v) => (!v.trim() ? "errPostalRequired" : !/^[A-Za-z0-9][A-Za-z0-9 -]{1,8}[A-Za-z0-9]$/.test(v.trim()) ? "errPostalFormat" : null)) as Check,
  country: ((v) => (!v ? "errCountryRequired" : null)) as Check,
  terms: ((v) => (v !== "on" ? "errTerms" : null)) as Check,
};

/** Check every field of a form; returns a map of field name → error key (empty when all pass). */
export function validate(values: Record<string, string>, schema: Record<string, Check>) {
  const errors: Record<string, string> = {};
  for (const [name, check] of Object.entries(schema)) {
    const err = check(values[name] ?? "", values);
    if (err) errors[name] = err;
  }
  return errors;
}

/** 0–4 score for the password strength meter. */
export function passwordScore(v: string) {
  let s = 0;
  if (v.length >= 8) s++;
  if (v.length >= 12) s++;
  if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
  if (/\d/.test(v) && /[^a-zA-Z0-9]/.test(v)) s++;
  return v ? Math.max(1, s) : 0;
}
