import type { Metadata } from "next";
import { Header } from "@/components/header";
import { T } from "@/components/i18n";
import { WishlistGrid } from "./wishlist-grid";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#f6f6f6_55%,#ececec_100%)]">
      <Header back />
      <main className="mx-auto max-w-[1200px] px-6 pb-24 pt-6 md:px-14">
        <h1 className="title-in font-display text-[clamp(3rem,7vw,5.5rem)] uppercase leading-none">
          <T k="Wishlist" /> <span className="outline-text"><T k="saved" /></span>
        </h1>
        <WishlistGrid />
      </main>
    </div>
  );
}
