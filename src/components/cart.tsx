"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Line = { slug: string; size: string; qty: number };
type CartState = {
  lines: Line[];
  count: number;
  wishlist: string[];
  add: (slug: string, size: string) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  open: boolean;
  setOpen: (o: boolean) => void;
};

const Ctx = createContext<CartState | null>(null);
const KEY = "orbite-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from storage
        setLines(saved.lines ?? []);
        setWishlist(saved.wishlist ?? []);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify({ lines, wishlist }));
  }, [lines, wishlist, ready]);

  const add = useCallback((slug: string, size: string) => {
    setLines((prev) => {
      const hit = prev.find((l) => l.slug === slug && l.size === size);
      return hit ? prev.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l)) : [...prev, { slug, size, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const remove = useCallback(
    (slug: string, size: string) => setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size))),
    [],
  );

  const clear = useCallback(() => setLines([]), []);

  const toggleWish = useCallback(
    (slug: string) => setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])),
    [],
  );

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      wishlist,
      add,
      remove,
      clear,
      toggleWish,
      open,
      setOpen,
    }),
    [lines, wishlist, add, remove, clear, toggleWish, open],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
