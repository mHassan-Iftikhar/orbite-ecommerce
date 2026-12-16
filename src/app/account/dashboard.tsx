"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { orderStatus, useAuth } from "@/components/auth";
import { useCart } from "@/components/cart";
import { openChat } from "@/components/chatbot";
import { useLang } from "@/components/i18n";
import { ArrowRight, ChatBubble, User } from "@/components/icons";
import { useToast } from "@/components/toast";
import { edgeClass, getProduct, price } from "@/lib/catalog";

const STATUS_STYLE = {
  statusProcessing: "bg-amber-100 text-amber-900",
  statusShipped: "bg-sky-100 text-sky-900",
  statusDelivered: "bg-emerald-100 text-emerald-900",
};

/** Signed-in customer's dashboard: summary cards, order history table, profile and help. */
export function Dashboard() {
  const { ready, user, orders, logout } = useAuth();
  const { wishlist, count } = useCart();
  const { t, lang } = useLang();
  const toast = useToast();
  const router = useRouter();
  const signingOut = useRef(false);

  // The dashboard needs an account: send guests to sign in and come back here
  useEffect(() => {
    if (ready && !user && !signingOut.current) router.replace("/login?next=/account");
  }, [ready, user, router]);

  if (!ready || !user) {
    return <p className="mt-16 text-center text-sm text-mute" aria-live="polite">…</p>;
  }

  const fmtDate = (iso: string, long = false) =>
    new Date(iso).toLocaleDateString(lang, long ? { month: "long", year: "numeric" } : { day: "numeric", month: "short", year: "numeric" });
  const spent = orders.reduce((n, o) => n + o.total, 0);
  const first = user.name.split(/\s+/)[0];

  const stats = [
    { label: t("statOrders"), value: String(orders.length) },
    { label: t("statSpent"), value: price(spent) },
    { label: t("statSaved"), value: String(wishlist.length), href: "/wishlist" },
    { label: t("statBag"), value: String(count) },
  ];

  return (
    <div className="mt-2 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-mute md:text-xs">{t("Account")}</p>
          <h1 className="title-in font-display text-[clamp(2.6rem,6vw,4.6rem)] uppercase leading-none">{t("hello", { name: first })}</h1>
          <p className="mt-2 text-sm text-ink/60">{t("memberSince", { date: fmtDate(user.since, true) })}</p>
        </div>
        <button
          onClick={() => {
            signingOut.current = true;
            logout();
            toast({ title: t("signedOut") });
            router.push("/");
          }}
          className="rounded-full border border-ink/20 px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition hover:border-ink hover:bg-ink hover:text-white md:text-[13px]"
        >
          {t("signOut")}
        </button>
      </div>

      {/* Summary cards */}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {stats.map((s) => {
          const body = (
            <>
              <p className="text-[11px] uppercase tracking-[0.18em] text-mute md:text-xs">{s.label}</p>
              <p className="mt-2 font-display text-3xl tabular-nums md:text-4xl">{s.value}</p>
            </>
          );
          return (
            <li key={s.label}>
              {s.href ? (
                <Link href={s.href} className="block h-full rounded-2xl border border-line bg-white p-5 transition hover:border-ink">
                  {body}
                </Link>
              ) : (
                <div className="h-full rounded-2xl border border-line bg-white p-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Order history */}
        <section aria-labelledby="orders-title" className="min-w-0 rounded-2xl border border-line bg-white">
          <h2 id="orders-title" className="px-5 pt-5 font-display text-2xl uppercase md:px-6">
            {t("orderHistory")}
          </h2>
          {orders.length === 0 ? (
            <div className="px-5 pb-8 pt-4 md:px-6">
              <p className="text-sm text-ink/70">{t("noOrders")}</p>
              <Link href="/" className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">
                {t("startShopping")} <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="mt-3 overflow-x-auto pb-2">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="sr-only">{t("orderHistory")}</caption>
                <thead className="border-y border-line bg-cloud/60 text-[11px] uppercase tracking-[0.16em] text-ink/60">
                  <tr>
                    {[t("orderNo"), t("date"), t("itemsCol"), t("deliveryCol"), t("statusCol"), t("totalCol")].map((h, i) => (
                      <th key={h} scope="col" className={`px-5 py-3 font-medium md:px-6 ${i === 5 ? "text-right" : ""}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {orders.map((o) => {
                    const status = orderStatus(o);
                    const products = o.lines.map((l) => getProduct(l.slug)).filter((p) => p !== undefined);
                    return (
                      <tr key={o.id} className="align-middle">
                        <th scope="row" className="whitespace-nowrap px-5 py-4 font-medium md:px-6">{o.id}</th>
                        <td className="whitespace-nowrap px-5 py-4 text-ink/70 md:px-6">{fmtDate(o.date)}</td>
                        <td className="px-5 py-4 md:px-6">
                          <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                              {products.slice(0, 3).map((p) => (
                                <span key={p.slug} className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-white bg-cloud">
                                  <Image src={p.image} alt="" fill sizes="36px" className={`object-contain p-0.5 mix-blend-multiply ${edgeClass(p)}`} />
                                </span>
                              ))}
                            </div>
                            <span className="whitespace-nowrap text-ink/70">
                              {products[0]?.name}
                              {o.lines.length > 1 ? ` +${o.lines.length - 1}` : ""}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-ink/70 md:px-6">{t(o.delivery === "express" ? "express" : "standard").split(" ·")[0]}</td>
                        <td className="px-5 py-4 md:px-6">
                          <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLE[status]}`}>{t(status)}</span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right font-medium tabular-nums md:px-6">{price(o.total)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="space-y-6">
          <section aria-labelledby="profile-title" className="rounded-2xl border border-line bg-white p-5 md:p-6">
            <h2 id="profile-title" className="font-display text-2xl uppercase">{t("profile")}</h2>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white">
                <User size={20} />
              </span>
              <dl className="min-w-0 text-sm">
                <dt className="sr-only">{t("fullName")}</dt>
                <dd className="truncate font-medium">{user.name}</dd>
                <dt className="sr-only">{t("email")}</dt>
                <dd className="truncate text-ink/60">{user.email}</dd>
              </dl>
            </div>
            <Link href="/wishlist" className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm hover:underline">
              {t("Wishlist")} ({wishlist.length}) <ArrowRight size={14} />
            </Link>
          </section>

          <section className="rounded-2xl bg-ink p-5 text-white md:p-6">
            <h2 className="font-display text-2xl uppercase">{t("needHelp")}</h2>
            <button
              onClick={openChat}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-ink transition hover:bg-cloud"
            >
              <ChatBubble size={14} /> {t("chatWithUs")}
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
