"use client";

import Link from "next/link";
import { useCart } from "@/components/cart";
import { useLang } from "@/components/i18n";
import { ProductCard } from "@/components/product-card";
import { getProduct } from "@/lib/catalog";

export function WishlistGrid() {
  const { wishlist } = useCart();
  const { t } = useLang();
  const items = wishlist.flatMap((slug) => {
    const p = getProduct(slug);
    return p ? [p] : [];
  });

  if (items.length === 0)
    return (
      <div className="mt-16 text-center">
        <p className="text-[13px] md:text-sm text-ink/60">{t("wishEmpty")}</p>
        <Link
          href="/?v=grid"
          className="mt-6 inline-block rounded-full bg-[#b9b9b9] px-7 py-2.5 font-display text-[11px] md:text-xs uppercase tracking-[0.15em] text-white transition hover:bg-ink"
        >
          {t("browse")}
        </Link>
      </div>
    );

  return (
    <>
      <p className="mt-3 text-[11px] md:text-xs uppercase tracking-[0.16em] text-mute">
        {items.length} {t("items")}
      </p>
      <div className="mt-10 grid grid-cols-1 gap-x-4 gap-y-10 min-[440px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
