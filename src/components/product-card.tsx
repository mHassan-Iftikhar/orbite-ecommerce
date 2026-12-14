"use client";

import Image from "next/image";
import Link from "next/link";
import { edgeClass, price, productHref, type Product } from "@/lib/catalog";
import { useCart } from "./cart";

/** Grid tile: product on a soft grey card, minimal uppercase label underneath. */
export function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish } = useCart();
  const wished = wishlist.includes(p.slug);
  const tilt = p.category === "Shoes" ? "group-hover:-rotate-6" : "";

  return (
    <Link href={productHref(p)} className="group block">
      <div className="relative aspect-square overflow-hidden bg-cloud sm:aspect-[9/10]">
        <Image
          src={p.image}
          alt={`${p.brand} ${p.name}`}
          fill
          sizes="(min-width: 1024px) 28vw, 45vw"
          className={`object-contain p-4 mix-blend-multiply sm:p-6 transition-transform duration-500 group-hover:scale-105 ${tilt} ${edgeClass(p)}`}
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWish(p.slug);
          }}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
          aria-pressed={wished}
          className={`absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/80 transition hover:bg-white ${
            wished ? "opacity-100" : "opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
          }`}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
          </svg>
        </button>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="text-xs md:text-[13px] font-semibold uppercase tracking-[0.2em]">{p.brand}</span>
        <span className="text-xs md:text-[13px] font-medium tabular-nums tracking-[0.06em]">{price(p.price)}</span>
      </div>
      <p className="mt-0.5 text-[13px] md:text-sm font-light text-ink/60">{p.name}</p>
    </Link>
  );
}
