"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { edgeClass, getProduct, price, productHref } from "@/lib/catalog";
import { useCart } from "./cart";
import { ArrowLeft } from "./icons";
import { useLang } from "./i18n";
import { useToast } from "./toast";

const EXPRESS_FEE = 15;
const COUNTRIES = ["United States", "United Kingdom", "Canada", "Germany", "France", "Spain", "Italy", "Netherlands", "Pakistan", "United Arab Emirates", "Australia"];

/** Slide-out bag. "Checkout" swaps the item list for a delivery form; submitting places the order. */
export function CartDrawer() {
  const { lines, open, setOpen, remove, clear } = useCart();
  const { t } = useLang();
  const toast = useToast();
  const [step, setStep] = useState<"bag" | "checkout">("bag");
  const [express, setExpress] = useState(false);
  const [placing, setPlacing] = useState(false);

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
    };
  }, [open, setOpen]);

  const placeOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name")).trim().split(/\s+/)[0];
    const email = String(form.get("email")).trim();
    const id = `#OR-${Math.floor(100000 + Math.random() * 900000)}`;
    setPlacing(true);
    // Demo store: no payment provider, so simulate a short processing delay
    setTimeout(() => {
      setPlacing(false);
      clear();
      setExpress(false);
      close();
      toast({ title: `${t("orderPlaced")} · ${price(subtotal + shipping)}`, body: t("orderBody", { name, id, email }) });
    }, 900);
  };

  const field =
    "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm md:text-[15px] outline-none transition placeholder:text-mute focus:border-ink";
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
          <form onSubmit={placeOrder} className="fade-in flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-6 overflow-y-auto px-6 pb-6">
              <button type="button" onClick={() => setStep("bag")} className="flex items-center gap-1.5 text-xs md:text-[13px] text-mute transition hover:text-ink">
                <ArrowLeft size={13} /> {t("backToBag")}
              </button>

              <fieldset>
                <legend className={legend}>{t("contact")}</legend>
                <div className="space-y-2">
                  <input name="name" required autoComplete="name" placeholder={t("fullName")} aria-label={t("fullName")} className={field} />
                  <div className="grid grid-cols-2 gap-2">
                    <input name="email" type="email" required autoComplete="email" placeholder={t("email")} aria-label={t("email")} className={field} />
                    <input name="phone" type="tel" required autoComplete="tel" placeholder={t("phone")} aria-label={t("phone")} className={field} />
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className={legend}>{t("shippingAddress")}</legend>
                <div className="space-y-2">
                  <input name="address" required autoComplete="street-address" placeholder={t("address")} aria-label={t("address")} className={field} />
                  <div className="grid grid-cols-2 gap-2">
                    <input name="city" required autoComplete="address-level2" placeholder={t("city")} aria-label={t("city")} className={field} />
                    <input name="postal" required autoComplete="postal-code" placeholder={t("postal")} aria-label={t("postal")} className={field} />
                  </div>
                  <select name="country" required defaultValue="" aria-label={t("country")} autoComplete="country-name" className={field}>
                    <option value="" disabled>
                      {t("country")}
                    </option>
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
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
