"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { CATEGORIES, typesOf } from "@/lib/catalog";
import { useLang } from "./i18n";
import { Close } from "./icons";

/** Build a home-page URL from the current params, with overrides (undefined/"" removes a key). */
export function useHref() {
  const params = useSearchParams();
  const pathname = usePathname();
  return (over: Record<string, string | undefined>) => {
    // Away from the home page, start from a clean slate
    const next = new URLSearchParams(pathname === "/" ? params.toString() : "");
    for (const [k, v] of Object.entries(over)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const s = next.toString();
    return s ? `/?${s}` : "/";
  };
}

type Props = {
  /** "sidebar": left column on tablets and up. "menu": inside the phone menu. */
  variant?: "sidebar" | "menu";
  /** Called after a link or search navigates (the phone menu uses it to close). */
  onNavigate?: () => void;
};

/** Search, category list and the active category's types, in a light minimal type style. */
export function Categories({ variant = "sidebar", onNavigate }: Props) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const href = useHref();
  const { t: tr } = useLang();
  const menu = variant === "menu";
  const home = pathname === "/";
  const q = home ? (params.get("q") ?? "") : "";
  const active = !home ? null : q ? null : params.get("c") || "Shoes";
  const type = params.get("t");

  const [value, setValue] = useState(q);
  const input = useRef<HTMLInputElement>(null);

  // Keep the field in step with the URL (e.g. after the browser's back button)
  const [lastQ, setLastQ] = useState(q);
  if (q !== lastQ) {
    setLastQ(q);
    setValue(q);
  }

  // The sidebar filters live as you type; the phone menu searches on Enter so it can close first.
  const search = (v: string) => {
    setValue(v);
    if (!menu && home) router.replace(href({ q: v.trim() ? v : undefined, t: undefined }), { scroll: false });
  };
  const submit = () => {
    input.current?.blur();
    if (menu || !home) {
      router.push(href({ q: value.trim() || undefined, t: undefined, c: undefined, v: "grid" }));
      onNavigate?.();
    }
  };

  return (
    <aside className="select-none">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className={`flex items-center gap-2 border-b text-mute focus-within:text-ink ${
          menu ? "mb-6 border-ink/20 pb-2 focus-within:border-ink" : "mb-4 border-transparent pb-1 focus-within:border-ink/30"
        }`}
      >
        <svg width={menu ? 16 : 12} height={menu ? 16 : 12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={input}
          type="search"
          enterKeyHint="search"
          value={value}
          onChange={(e) => search(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && search("")}
          placeholder={tr("Search")}
          aria-label={tr("Search")}
          autoComplete="off"
          className={`w-full min-w-0 bg-transparent text-ink outline-none placeholder:text-mute [&::-webkit-search-cancel-button]:hidden ${
            menu ? "text-base" : "text-[13px] tracking-wide"
          }`}
        />
        {value && (
          <button type="button" onClick={() => search("")} aria-label="Clear search" className="hover:text-ink">
            <Close size={menu ? 14 : 11} />
          </button>
        )}
      </form>

      <ul
        className={`font-sans font-light tracking-tight ${
          menu ? "space-y-1 text-[1.9rem] leading-tight" : "space-y-0.5 text-[clamp(1.35rem,2vw,1.9rem)] leading-[1.15]"
        }`}
      >
        {CATEGORIES.map((c) => (
          <li key={c}>
            <Link
              href={href({ c: c === "Shoes" ? undefined : c, t: undefined, q: undefined })}
              scroll={false}
              onClick={onNavigate}
              aria-current={active === c ? "page" : undefined}
              className={`transition ${active === c ? "font-normal text-ink" : "text-ink/35 hover:text-ink"}`}
            >
              {tr(c)}
            </Link>
          </li>
        ))}
      </ul>

      {active && (
        <ul className={menu ? "mt-4 flex flex-wrap gap-2" : "mt-3 space-y-1 text-[13px] md:text-sm"}>
          {["All", ...typesOf(active)].map((t) => {
            const on = t === "All" ? !type : type === t;
            return (
              <li key={t}>
                <Link
                  href={href({ t: t === "All" ? undefined : t })}
                  scroll={false}
                  onClick={onNavigate}
                  aria-current={on ? "true" : undefined}
                  className={
                    menu
                      ? `inline-block rounded-full border px-4 py-1.5 text-sm transition ${on ? "border-ink bg-ink text-white" : "border-line text-ink/70"}`
                      : on
                        ? "text-ink underline underline-offset-4"
                        : "text-ink/55 transition hover:text-ink"
                  }
                >
                  {tr(t)}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
