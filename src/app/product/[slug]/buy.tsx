"use client";

import { useState } from "react";
import { useCart } from "@/components/cart";
import { useLang } from "@/components/i18n";

export function Buy({ slug, colors, sizes }: { slug: string; colors: string[]; sizes: string[] }) {
  const { add, wishlist, toggleWish } = useCart();
  const { t } = useLang();
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(sizes[Math.floor(sizes.length / 2)]);
  const wished = wishlist.includes(slug);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2" role="radiogroup" aria-label="Colour">
          {colors.map((c, i) => (
            <button
              key={c}
              role="radio"
              aria-checked={color === i}
              aria-label={`Colour ${i + 1}`}
              onClick={() => setColor(i)}
              className={`h-4 w-4 rounded-full border border-black/10 ring-offset-2 transition ${color === i ? "ring-1 ring-ink" : ""}`}
              style={{ background: c }}
            />
          ))}
        </div>
        {sizes.length > 1 ? (
          <label className="flex items-center rounded-md border border-line bg-white px-3 py-1.5 text-xs md:text-[13px]">
            {t("Size")}
            <select value={size} onChange={(e) => setSize(e.target.value)} className="ml-1 bg-transparent outline-none">
              {sizes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        ) : (
          <span className="rounded-md border border-line bg-white px-3 py-1.5 text-xs md:text-[13px]">{sizes[0] === "One size" ? t("oneSize") : sizes[0]}</span>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={() => add(slug, size)}
          className="flex-1 rounded-full bg-[#b9b9b9] py-3 font-display text-xs md:text-[13px] uppercase tracking-[0.15em] text-white shadow-[0_10px_18px_-8px_rgba(0,0,0,0.45)] transition hover:bg-ink"
        >
          {t("addToCart")}
        </button>
        <button
          onClick={() => toggleWish(slug)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white transition hover:border-ink"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
