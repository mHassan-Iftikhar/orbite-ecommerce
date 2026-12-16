import Image from "next/image";
import { Suspense } from "react";
import { getProduct } from "@/lib/catalog";
import { Header } from "./header";
import { T } from "./i18n";

/** Shared layout for the sign-in and registration pages: floating product on the left, form card on the right. */
export function AuthShell({ title, lead, product, children }: { title: string; lead: string; product: string; children: React.ReactNode }) {
  const image = getProduct(product)?.image;
  return (
    <div className="min-h-dvh bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#f6f6f6_55%,#ececec_100%)]">
      <Header back />
      <main className="mx-auto grid max-w-[1100px] items-center gap-10 px-6 pb-20 pt-4 md:grid-cols-2 md:px-14 md:pt-10">
        <div className="hidden md:block">
          <h1 className="title-in font-display text-[clamp(3rem,6vw,5rem)] uppercase leading-[0.95]">
            <T k={title} />
          </h1>
          <p className="mt-4 max-w-sm text-sm text-ink/70 md:text-[15px]">
            <T k={lead} />
          </p>
          {image && (
            <div className="relative mt-6 aspect-[4/3] w-full max-w-md mix-blend-multiply">
              <Image src={image} alt="" fill sizes="440px" className="float object-contain" priority />
            </div>
          )}
        </div>

        <section className="w-full rounded-2xl border border-line bg-white p-6 shadow-[0_30px_50px_-30px_rgba(0,0,0,0.35)] md:p-8">
          <h1 className="font-display text-4xl uppercase md:hidden">
            <T k={title} />
          </h1>
          <p className="mb-6 mt-2 text-sm text-ink/70 md:hidden">
            <T k={lead} />
          </p>
          <Suspense fallback={<div className="h-80" />}>{children}</Suspense>
          <p className="mt-6 border-t border-line pt-4 text-center text-xs text-mute">
            <T k="demoNote" />
          </p>
        </section>
      </main>
    </div>
  );
}
