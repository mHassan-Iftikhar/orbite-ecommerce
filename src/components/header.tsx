"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { edgeClass, filterProducts, price, productHref } from "@/lib/catalog";
import { useAuth } from "./auth";
import { Categories } from "./categories";
import { useCart } from "./cart";
import { LANGS, useLang } from "./i18n";
import { ArrowLeft, ArrowRight, Check, Close, User } from "./icons";

type Props = { back?: boolean };

export function Header(props: Props) {
  return (
    <Suspense fallback={<HeaderView {...props} gender={null} />}>
      <HeaderWithParams {...props} />
    </Suspense>
  );
}

function HeaderWithParams(props: Props) {
  return <HeaderView {...props} gender={useSearchParams().get("g")} />;
}

function HeaderView({ back = false, gender }: Props & { gender: string | null }) {
  const { count, wishlist, setOpen } = useCart();
  const { user } = useAuth();
  const { t } = useLang();
  const pathname = usePathname();
  const home = pathname === "/";
  const accountHref = user ? "/account" : "/login";
  const onAccount = ["/account", "/login", "/register"].includes(pathname);
  const [searching, setSearching] = useState(false);
  const [menu, setMenu] = useState(false);

  const link = (label: string, href: string, on: boolean) => (
    <Link
      key={href}
      href={href}
      aria-current={on ? "page" : undefined}
      className={`relative hidden whitespace-nowrap transition md:block ${on ? "" : "text-ink/55 hover:text-ink"}`}
    >
      {label}
      {on && <span className="absolute -bottom-1.5 left-0 h-px w-full bg-ink" />}
    </Link>
  );

  return (
    <>
    <header className="relative z-40 grid h-20 grid-cols-[1fr_auto_1fr] items-center px-6 md:px-14">
      <div className="flex items-center gap-3">
        {/* Phone menu button: the nav links are hidden below the sm breakpoint */}
        <button
          onClick={() => setMenu((m) => !m)}
          aria-label={menu ? t("Close") : "Menu"}
          aria-expanded={menu}
          aria-controls="phone-menu"
          className="grid h-8 w-8 place-items-center rounded-full border border-line transition hover:border-ink md:hidden"
        >
          {menu ? (
            <Close size={14} />
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="M4 8h16M4 16h16" />
            </svg>
          )}
        </button>
      </div>

      <nav className="flex items-center gap-5 font-display text-xs md:text-[13px] uppercase tracking-wide md:gap-6">
        {link(t("Men"), "/?g=Men", home && gender === "Men")}
        {link(t("Woman"), "/?g=Women", home && gender === "Women")}
        <Link href="/" className="px-3 font-sans text-xl font-medium tracking-[0.12em] md:text-[24px]">
          ORBITE
        </Link>
        {link(wishlist.length ? `${t("Wishlist")} (${wishlist.length})` : t("Wishlist"), "/wishlist", pathname === "/wishlist")}
        {link(t("Blog"), "/blog", pathname.startsWith("/blog"))}
      </nav>

      <div className="flex items-center justify-end gap-4 text-xs">
        <button
          onClick={() => {
            setMenu(false);
            setSearching((s) => !s);
          }}
          aria-label={t("Search")}
          aria-expanded={searching}
          className="hover:opacity-60"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
        <Link
          href={accountHref}
          aria-label={user ? `${t("Account")}: ${user.name}` : t("signIn")}
          aria-current={onAccount ? "page" : undefined}
          className="relative hover:opacity-60"
        >
          <User size={17} />
          {user && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-white bg-emerald-500" aria-hidden />}
        </Link>
        <button onClick={() => setOpen(true)} aria-label={`${t("bag")}, ${count}`} className="relative hover:opacity-60">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 8h14l-1 12H6L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="absolute -bottom-1 -right-1.5 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-ink px-0.5 text-[8px] text-white">
            {count}
          </span>
        </button>
        <LanguageMenu />
      </div>

      {searching && <SearchPanel onClose={() => setSearching(false)} />}

      {menu && (
        <>
          <div className="fade-in fixed inset-0 top-20 z-0 bg-black/10 backdrop-blur-[2px] md:hidden" onClick={() => setMenu(false)} />
          <div
            id="phone-menu"
            className="fade-in absolute inset-x-0 top-20 z-10 max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-line bg-white px-6 pb-10 pt-6 shadow-[0_30px_50px_-30px_rgba(0,0,0,0.35)] md:hidden"
          >
            {/* Search, categories and types (the sidebar on larger screens) */}
            <Suspense fallback={null}>
              <Categories variant="menu" onNavigate={() => setMenu(false)} />
            </Suspense>

            <nav aria-label="Menu" className="mt-8 border-t border-line pt-2">
              <ul className="divide-y divide-line">
                {[
                  { label: t("Men"), href: "/?g=Men", on: home && gender === "Men" },
                  { label: t("Woman"), href: "/?g=Women", on: home && gender === "Women" },
                  {
                    label: wishlist.length ? `${t("Wishlist")} (${wishlist.length})` : t("Wishlist"),
                    href: "/wishlist",
                    on: pathname === "/wishlist",
                  },
                  { label: t("Blog"), href: "/blog", on: pathname.startsWith("/blog") },
                  { label: user ? t("Account") : t("signIn"), href: accountHref, on: onAccount },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setMenu(false)}
                      aria-current={l.on ? "page" : undefined}
                      className={`flex items-center justify-between py-3.5 text-[15px] uppercase tracking-[0.18em] ${
                        l.on ? "font-semibold text-ink" : "text-ink/70"
                      }`}
                    >
                      {l.label}
                      <ArrowRight size={16} className="text-ink/60" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </>
      )}
    </header>
      {back && (
        <div className="relative z-30 -mt-2 px-6 md:px-14">
          <Link
            href="/"
            aria-label={t("Back")}
            className="inline-flex h-10 w-10 -translate-x-2 items-center justify-center text-ink/70 transition hover:-translate-x-3 hover:text-ink"
          >
            <ArrowLeft size={20} />
          </Link>
        </div>
      )}
    </>
  );
}

/** Drop-down search under the header with live results. Enter opens the full results page. */
function SearchPanel({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const router = useRouter();
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = q.trim() ? filterProducts({ q }).slice(0, 6) : [];

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = () => {
    if (!q.trim()) return;
    onClose();
    router.push(`/?q=${encodeURIComponent(q.trim())}&v=grid`);
  };

  return (
    <>
      <div className="fade-in fixed inset-0 top-20 z-0 bg-black/10 backdrop-blur-[2px]" onClick={onClose} />
      <div className="fade-in absolute inset-x-0 top-20 z-10 border-y border-line bg-white px-6 py-6 shadow-[0_30px_50px_-30px_rgba(0,0,0,0.35)] md:px-14">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="mx-auto flex max-w-[900px] items-center gap-3 border-b border-ink pb-2"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("Search")}
            autoComplete="off"
            className="flex-1 bg-transparent text-lg outline-none placeholder:text-mute [&::-webkit-search-cancel-button]:hidden"
          />
          <button type="button" onClick={onClose} aria-label={t("Close")} className="text-xs uppercase tracking-widest text-mute hover:text-ink">
            {t("Close")}
          </button>
        </form>

        <div className="mx-auto mt-5 max-w-[900px]">
          {!q.trim() && <p className="text-[13px] md:text-sm text-mute">{t("searchHint")}</p>}
          {q.trim() && results.length === 0 && (
            <p className="text-[13px] md:text-sm text-mute">
              {t("noMatch")} “{q.trim()}”.
            </p>
          )}
          {results.length > 0 && (
            <>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link href={productHref(p)} onClick={onClose} className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-cloud">
                      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-cloud">
                        <Image src={p.image} alt="" fill sizes="56px" className={`object-contain p-1 mix-blend-multiply ${edgeClass(p)}`} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] md:text-xs font-semibold uppercase tracking-[0.18em]">{p.brand}</span>
                        <span className="block truncate text-[13px] md:text-sm text-ink/70">{p.name}</span>
                        <span className="block text-xs md:text-[13px] tabular-nums text-mute">{price(p.price)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                onClick={submit}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-[11px] md:text-xs uppercase tracking-[0.18em] text-white transition hover:bg-ink/80"
              >
                {t("seeAll")} <ArrowRight size={13} />
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function LanguageMenu() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = LANGS.find((l) => l.code === lang)!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("Language")}: ${current.label}`}
        className="flex items-center gap-1 text-mute transition hover:text-ink"
      >
        {current.short}
        <svg width="8" height="8" viewBox="0 0 10 10" className={`transition ${open ? "rotate-180" : ""}`}>
          <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t("Language")}
          className="fade-in absolute right-0 top-7 z-20 w-36 overflow-hidden rounded-xl border border-line bg-white py-1 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]"
        >
          {LANGS.map((l) => (
            <li key={l.code}>
              <button
                role="option"
                aria-selected={l.code === lang}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-4 py-2 text-left text-[13px] md:text-sm transition hover:bg-cloud ${
                  l.code === lang ? "font-semibold" : "text-ink/70"
                }`}
              >
                {l.label}
                {l.code === lang && <Check />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
