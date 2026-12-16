"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { edgeClass, getProduct, price, productHref } from "@/lib/catalog";
import { rules, validate } from "@/lib/validate";
import { useAuth } from "./auth";
import { useCart } from "./cart";
import { FieldError, focusFirstError, formValues } from "./field";
import { ArrowLeft } from "./icons";
import { useLang } from "./i18n";
import { useToast } from "./toast";

const EXPRESS_FEE = 15;
const newOrderId = () => `#OR-${Math.floor(100000 + Math.random() * 900000)}`;

const SCHEMA = {
  name: rules.name,
  email: rules.email,
  phone: rules.phone,
  address: rules.address,
  city: rules.city,
  postal: rules.postal,
  country: rules.country,
};
const COUNTRIES = ["United States", "United Kingdom", "Canada", "Germany", "France", "Spain", "Italy", "Netherlands", "Pakistan", "United Arab Emirates", "Australia"];

/** Slide-out bag. "Checkout" swaps the item list for a delivery form; submitting places the order. */
export function CartDrawer() {
  const { lines, open, setOpen, remove, clear } = useCart();
  const { t } = useLang();
  const toast = useToast();
  const [step, setStep] = useState<"bag" | "checkout">("bag");
  const [express, setExpress] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { user, addOrder } = useAuth();

  const items = lines.flatMap((l) => {
    const p = getProduct(l.slug);
    return p ? [{ ...l, p }] : [];
  });
  const subtotal = items.reduce((n, i) => n + i.qty * i.p.price, 0);
  const shipping = express ? EXPRESS_FEE : 0;

  const close = () => setOpen(false);

  // Start from the bag view each time the drawer opens; Esc closes it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setStep("bag");
      setErrors({});
    };
  }, [open, setOpen]);

  const placeOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const values = formValues(formEl);
    const errs = validate(values, SCHEMA);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(formEl, errs);

    const name = values.name.trim().split(/\s+/)[0];
    const email = values.email.trim();
    const id = newOrderId();
    const order = {
      id,
      date: new Date().toISOString(),
      lines: items.map((i) => ({ slug: i.slug, size: i.size, qty: i.qty, price: i.p.price })),
      subtotal,
      shipping,
      total: subtotal + shipping,
      delivery: express ? ("express" as const) : ("standard" as const),
      payment: values.payment === "card" ? ("card" as const) : ("cash" as const),
      city: values.city.trim(),
    };
    setPlacing(true);
    // Demo store: no payment provider, so simulate a short processing delay
    setTimeout(() => {
      setPlacing(false);
      addOrder(order);
      clear();
      setExpress(false);
      close();
      toast({ title: `${t("orderPlaced")} · ${price(subtotal + shipping)}`, body: t("orderBody", { name, id, email }) });
    }, 900);
  };

  const field =
    "w-full rounded-lg border bg-white px-3 py-2.5 text-sm md:text-[15px] outline-none transition placeholder:text-mute";
  // Input props for one checkout field: styling, error state and screen-reader wiring
  const props = (name: string) => ({
    name,
    id: `co-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `co-${name}-err` : undefined,
    className: `${field} ${errors[name] ? "border-red-600" : "border-line focus:border-ink"}`,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
      const v = e.currentTarget.value;
      if (v || errors[name]) setErrors((er) => ({ ...er, [name]: SCHEMA[name as keyof typeof SCHEMA](v, {}) ?? "" }));
    },
  });
  const err = (name: string) => (errors[name] ? <FieldError id={`co-${name}-err`} text={t(errors[name])} /> : null);
  const legend = "mb-2 text-[11px] md:text-xs font-semibold uppercase tracking-[0.18em] text-ink/70";

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-black/20 backdrop-blur-[2px] transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-label={step === "bag" ? t("bag") : t("checkoutTitle")}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <h2 className="font-display text-3xl uppercase">{step === "bag" ? t("bag") : t("checkoutTitle")}</h2>
          <button onClick={close} className="text-xs uppercase tracking-widest text-mute hover:text-ink">
            {t("Close")}
          </button>
        </div>

        {step === "bag" ? (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 && <p className="mt-10 text-sm text-mute">{t("bagEmpty")}</p>}
              {items.map((i) => (
                <div key={i.slug + i.size} className="flex gap-4 border-t border-line py-5">
                  <Link href={productHref(i.p)} onClick={close} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cloud">
                    <Image src={i.p.image} alt="" fill sizes="80px" className={`object-contain p-1 mix-blend-multiply ${edgeClass(i.p)}`} />
                  </Link>
                  <div className="flex-1 text-xs">
                    <div className="flex justify-between">
                      <p className="text-xs md:text-[13px] font-semibold uppercase tracking-[0.2em]">{i.p.brand}</p>
                      <p className="text-xs md:text-[13px] font-medium tabular-nums">{price(i.p.price * i.qty)}</p>
                    </div>
                    <p className="text-mute">{i.p.name}</p>
                    <p className="mt-1 text-mute">
                      {t("Size")} {i.size === "One size" ? t("oneSize") : i.size} · {t("Qty")} {i.qty}
                    </p>
                    <button onClick={() => remove(i.slug, i.size)} className="mt-2 underline underline-offset-2">
                      {t("Remove")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-line px-6 py-6">
              <div className="flex justify-between font-display text-xl uppercase">
                <span>{t("Total")}</span>
                <span>{price(subtotal)}</span>
              </div>
              <button
                onClick={() => setStep("checkout")}
                disabled={items.length === 0}
                className="mt-4 w-full rounded-full bg-ink py-3.5 text-xs md:text-[13px] uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] transition hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-30"
              >
                {t("Checkout")}
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={placeOrder} noValidate className="fade-in flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-6 overflow-y-auto px-6 pb-6">
              <button type="button" onClick={() => setStep("bag")} className="flex items-center gap-1.5 text-xs md:text-[13px] text-mute transition hover:text-ink">
                <ArrowLeft size={13} /> {t("backToBag")}
              </button>

              <fieldset>
                <legend className={legend}>{t("contact")}</legend>
                <div className="space-y-2">
                  <div>
                    <input {...props("name")} required defaultValue={user?.name} autoComplete="name" placeholder={t("fullName")} aria-label={t("fullName")} />
                    {err("name")}
                  </div>
                  <div>
                    <input {...props("email")} type="email" required defaultValue={user?.email} inputMode="email" autoComplete="email" placeholder={t("email")} aria-label={t("email")} />
                    {err("email")}
                  </div>
                  <div>
                    <input {...props("phone")} type="tel" required inputMode="tel" autoComplete="tel" placeholder={t("phone")} aria-label={t("phone")} />
                    {err("phone")}
                  </div>
                  {!user && (
                    <p className="text-xs text-mute md:text-[13px]">
                      <Link href="/login?next=/account" onClick={close} className="text-ink underline underline-offset-2">
                        {t("signIn")}
                      </Link>{" "}
                      · {t("signInToSave")}
                    </p>
                  )}
                </div>
              </fieldset>

              <fieldset>
                <legend className={legend}>{t("shippingAddress")}</legend>
                <div className="space-y-2">
                  <div>
                    <input {...props("address")} required autoComplete="street-address" placeholder={t("address")} aria-label={t("address")} />
                    {err("address")}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <input {...props("city")} required autoComplete="address-level2" placeholder={t("city")} aria-label={t("city")} />
                      {err("city")}
                    </div>
                    <div>
                      <input {...props("postal")} required autoComplete="postal-code" placeholder={t("postal")} aria-label={t("postal")} />
                      {err("postal")}
                    </div>
                  </div>
                  <div>
                  <select {...props("country")} required defaultValue="" aria-label={t("country")} autoComplete="country-name">
                    <option value="" disabled>
                      {t("country")}
                    </option>
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  {err("country")}
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className={legend}>{t("deliveryMethod")}</legend>
                <div className="space-y-2">
                  {[
                    { id: "standard", label: t("standard"), cost: t("free"), on: !express },
                    { id: "express", label: t("express"), cost: price(EXPRESS_FEE), on: express },
                  ].map((o) => (
                    <label
                      key={o.id}
                      className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-sm md:text-[15px] transition ${o.on ? "border-ink" : "border-line"}`}
                    >
                      <span className="flex items-center gap-2">
                        <input type="radio" name="delivery" value={o.id} checked={o.on} onChange={() => setExpress(o.id === "express")} className="accent-ink" />
                        {o.label}
                      </span>
                      <span className="text-mute">{o.cost}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={legend}>{t("payment")}</legend>
                <div className="grid grid-cols-2 gap-2">
                  {[t("cod"), t("cardOnDelivery")].map((label, i) => (
                    <label key={label} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2.5 text-[13px] md:text-sm has-[:checked]:border-ink">
                      <input type="radio" name="payment" value={i ? "card" : "cash"} defaultChecked={i === 0} className="accent-ink" />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="border-t border-line px-6 py-5">
              <div className="space-y-1 text-[13px] md:text-sm text-ink/70">
                <div className="flex justify-between">
                  <span>{t("subtotal")}</span>
                  <span className="tabular-nums">{price(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("shipping")}</span>
                  <span className="tabular-nums">{shipping ? price(shipping) : t("free")}</span>
                </div>
              </div>
              <div className="mt-2 flex justify-between font-display text-xl uppercase">
                <span>{t("Total")}</span>
                <span>{price(subtotal + shipping)}</span>
              </div>
              <button
                type="submit"
                disabled={placing || items.length === 0}
                className="mt-4 w-full rounded-full bg-ink py-3.5 text-xs md:text-[13px] uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] transition hover:bg-ink/85 disabled:opacity-50"
              >
                {placing ? t("placing") : t("proceed")}
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
