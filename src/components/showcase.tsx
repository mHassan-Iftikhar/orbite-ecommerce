"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { edgeClass, filterProducts, price, productHref, type Product } from "@/lib/catalog";
import { Categories, useHref } from "./categories";
import { useLang } from "./i18n";
import { ArrowLeft, ArrowRight } from "./icons";
import { ProductCard } from "./product-card";

export function Showcase() {
  const params = useSearchParams();
  const href = useHref();
  const { t } = useLang();
  const filters = {
    c: params.get("c") ?? undefined,
    t: params.get("t") ?? undefined,
    g: params.get("g") ?? undefined,
    q: params.get("q") ?? undefined,
  };
  const view = params.get("v") === "grid" ? "grid" : "stage";
  const items = filterProducts(filters);
  const q = filters.q?.trim();

  const label = q
    ? `${items.length} ${t(items.length === 1 ? "result" : "results")} “${q}”`
    : [filters.g === "Women" ? "Woman" : filters.g, filters.c || "Shoes", filters.t]
        .filter((x): x is string => Boolean(x))
        .map((x) => t(x))
        .join(" / ");

  return (
    <section className="relative grid min-h-[calc(100dvh-5rem)] grid-cols-1 gap-8 overflow-x-clip px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:min-h-[calc(100vh-5rem)] md:pb-10 md:grid-cols-[200px_1fr] md:px-14">
      <div className="relative z-20 hidden pt-4 md:block">
        <Categories />
      </div>

      {/* View toggle + current filter */}
      <div className="absolute right-6 top-4 z-20 flex items-center gap-3 md:right-14">
        <p className="text-[11px] uppercase tracking-[0.16em] text-mute md:text-xs">{label}</p>
        <div className="flex gap-1">
          {(["grid", "stage"] as const).map((v) => (
            <Link
              key={v}
              href={href({ v: v === "grid" ? "grid" : undefined })}
              scroll={false}
              aria-label={v === "grid" ? "Grid view" : "Stage view"}
              aria-current={view === v ? "true" : undefined}
              className={`grid h-6 w-6 place-items-center rounded-[5px] border transition ${
                view === v ? "border-ink/40 bg-ink/40 text-white" : "border-line text-ink/50 hover:border-ink/40"
              }`}
            >
              {v === "grid" ? (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                  <rect width="4" height="4" />
                  <rect x="6" width="4" height="4" />
                  <rect y="6" width="4" height="4" />
                  <rect x="6" y="6" width="4" height="4" />
                </svg>
              ) : (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                  <rect x="3" width="4" height="10" />
                  <rect y="2" width="2" height="6" opacity=".6" />
                  <rect x="8" y="2" width="2" height="6" opacity=".6" />
                </svg>
              )}
            </Link>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center md:-ml-[200px]">
          <p className="font-display text-[clamp(2.4rem,5vw,4rem)] uppercase leading-none text-ink/15">{t("nothingHere")}</p>
          <p className="mt-3 text-[13px] md:text-sm text-ink/60">
            {q ? `${t("noMatch")} “${q}”.` : t("emptySelection")}
          </p>
          <Link
            href="/"
            className="mt-6 rounded-full bg-[#b9b9b9] px-7 py-2.5 font-display text-[11px] md:text-xs uppercase tracking-[0.15em] text-white transition hover:bg-ink"
          >
            {t("showEverything")}
          </Link>
        </div>
      ) : view === "stage" ? (
        <Stage key={JSON.stringify(filters)} items={items} />
      ) : (
        <div className="grid grid-cols-1 content-start gap-x-4 gap-y-10 pt-12 min-[440px]:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}

/** Floating carousel: current product in focus, neighbours blurred to the sides. */
function Stage({ items }: { items: Product[] }) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const n = items.length;
  const go = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Wheel / swipe to rotate the stage
  const lock = useRef(0);
  const onWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (n < 2 || now - lock.current < 650 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 20) return;
    lock.current = now;
    go((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) > 0 ? 1 : -1);
  };
  const touch = useRef(0);
  const item = items[index];

  return (
    <div
      className="relative flex h-[calc(100dvh-5rem-max(1.5rem,env(safe-area-inset-bottom)))] flex-col items-center pt-12 [--step:66vw] md:-ml-[200px] md:h-auto md:pt-0 md:[--step:30vw]"
      onWheel={onWheel}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="relative min-h-0 w-full max-w-[1100px] flex-1 md:h-[min(52vh,460px)] md:flex-none">
        {items.map((p, i) => {
          let off = i - index;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const visible = Math.abs(off) <= 1;
          const shoe = p.category === "Shoes";
          return (
            <button
              key={p.slug}
              onClick={() => off !== 0 && go(off)}
              tabIndex={visible && off !== 0 ? 0 : -1}
              aria-label={off === 0 ? `${p.brand} ${p.name}` : `Show ${p.brand} ${p.name}`}
              className="absolute left-1/2 top-1/2 aspect-square w-[min(84vw,440px,46dvh)] transition-all md:w-[min(46vw,440px)] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
              style={{
                transform: `translate(calc(-50% + ${off} * var(--step)), -50%) scale(${off === 0 ? 1 : 0.62})`,
                filter: off === 0 ? "none" : "blur(7px)",
                opacity: visible ? (off === 0 ? 1 : 0.55) : 0,
                zIndex: off === 0 ? 10 : 1,
                mixBlendMode: "multiply",
                pointerEvents: visible ? "auto" : "none",
                cursor: off === 0 ? "default" : "pointer",
              }}
            >
              <div
                className={`h-full w-full ${off === 0 ? (shoe ? "float" : "float-flat") : shoe ? "-rotate-12" : ""} ${
                  shoe ? "" : "p-[8%]"
                }`}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={p.image}
                    alt={`${p.brand} ${p.name}`}
                    fill
                    priority={Math.abs(off) <= 1}
                    sizes="440px"
                    className={`object-contain mix-blend-multiply ${edgeClass(p)}`}
                  />
                </div>
              </div>
            </button>
          );
        })}
        <div className="absolute bottom-0 left-1/2 h-4 w-48 -translate-x-1/2 rounded-[50%] bg-black/10 blur-md" />
      </div>

      <div key={item.slug} className="title-in mt-6 text-center">
        <h1 className="font-display text-[clamp(3rem,6vw,5.2rem)] uppercase leading-none">{item.brand}</h1>
        <p className="mt-2 text-xs md:text-[13px] text-ink/70">
          {item.name} &nbsp;|&nbsp; {price(item.price)}
        </p>
        <Link
          href={productHref(item)}
          className="mt-6 inline-block rounded-full bg-[#b9b9b9] px-7 py-2.5 font-display text-[11px] md:text-xs uppercase tracking-[0.15em] text-white shadow-[0_10px_18px_-8px_rgba(0,0,0,0.45)] transition hover:bg-ink"
        >
          {t("seeMore")}
        </Link>
      </div>

      {n > 1 && (
        <>
        {/* Phones: a short progress line and counter; swipe to move */}
        <div className="mt-6 flex items-center gap-3 md:hidden" aria-hidden>
          <div className="relative h-px w-28 bg-ink/15">
            <span
              className="absolute inset-y-0 left-0 bg-ink transition-all duration-500"
              style={{ width: `${((index + 1) / n) * 100}%` }}
            />
          </div>
          <span className="text-[11px] tabular-nums tracking-[0.12em] text-mute">
            {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
        </div>
        <div className="mt-8 hidden items-center gap-2 md:flex">
          <button onClick={() => go(-1)} aria-label="Previous" className="px-2 text-mute hover:text-ink">
            <ArrowLeft size={18} />
          </button>
          {items.map((p, i) => (
            <button
              key={p.slug}
              onClick={() => setIndex(i)}
              aria-label={`Show ${p.brand} ${p.name}`}
              className={`h-[3px] rounded-full transition-all ${i === index ? "w-8 bg-ink" : "w-3 bg-ink/20"}`}
            />
          ))}
          <button onClick={() => go(1)} aria-label="Next" className="px-2 text-mute hover:text-ink">
            <ArrowRight size={18} />
          </button>
        </div>
        </>
      )}
    </div>
  );
}
