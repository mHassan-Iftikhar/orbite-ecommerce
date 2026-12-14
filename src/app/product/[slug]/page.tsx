import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { T } from "@/components/i18n";
import { ChevronDown } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { edgeClass, getProduct, price, products, sizesFor } from "@/lib/catalog";
import { Buy } from "./buy";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: `${p.brand} ${p.name}`, description: p.description } : {};
}

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f6f6f6]" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: PageProps<"/product/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const same = products.filter((x) => x.category === p.category);
  const next = same[(same.indexOf(p) + 1) % same.length];
  const related = same.filter((x) => x !== p && x.type === p.type).concat(same.filter((x) => x !== p && x.type !== p.type)).slice(0, 3);
  const shoe = p.category === "Shoes";

  return (
    <div className="overflow-x-clip bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#f6f6f6_50%,#ededed_100%)]">
      <Header back />

      {/* Hero */}
      <section className="relative mx-auto h-[46vh] min-h-[320px] max-w-[1200px]">
        {next !== p && (
          <div
            className={`absolute left-[8%] top-[18%] aspect-square w-[min(28vw,260px)] opacity-50 mix-blend-multiply blur-[6px] ${shoe ? "-rotate-12" : ""}`}
          >
            <Image src={next.image} alt="" fill sizes="260px" className={`object-contain mix-blend-multiply ${edgeClass(next)}`} />
          </div>
        )}
        <div
          className={`${shoe ? "float" : "float-flat"} absolute left-1/2 top-1/2 aspect-square w-[min(88vw,440px)] md:w-[min(52vw,440px)] -translate-x-1/2 -translate-y-1/2 mix-blend-multiply`}
        >
          <Image
            src={p.image}
            alt={`${p.brand} ${p.name}`}
            fill
            priority
            sizes="440px"
            className={`object-contain mix-blend-multiply ${shoe ? "" : "p-[8%]"} ${edgeClass(p)}`}
          />
        </div>
        <div className="absolute bottom-2 left-1/2 h-4 w-44 -translate-x-1/2 rounded-[50%] bg-black/10 blur-md" />
      </section>

      {/* Title row */}
      <section className="mx-auto grid max-w-[1200px] gap-8 px-6 pb-10 md:grid-cols-[1fr_340px] md:px-14">
        <div className="title-in">
          <h1 className="font-display text-[clamp(3rem,6vw,4.8rem)] uppercase leading-none">
            {p.brand}{" "}
            <Link
              href={p.category === "Shoes" ? "/" : `/?c=${p.category}`}
              className="outline-text align-baseline text-[0.45em] transition hover:text-ink"
            >
              <T k={p.category} />
            </Link>
          </h1>
          <p className="mt-2 text-xs md:text-[13px] text-ink/70">
            {p.name} · <T k={p.type} />
          </p>
        </div>
        <div className="md:text-right">
          <p className="font-display text-3xl">{price(p.price)}</p>
        </div>
      </section>

      {/* Gallery + buy column */}
      <section className="mx-auto grid max-w-[1200px] gap-10 px-6 pb-20 md:grid-cols-[1fr_340px] md:px-14">
        <div className="space-y-4">
          {[
            { cls: "", label: "Front" },
            { cls: "-scale-x-100", label: "Mirrored" },
            { cls: "scale-[1.8] object-[30%_60%]", label: "Detail" },
          ].map((v) => (
            <figure key={v.label} className="relative aspect-[4/3] overflow-hidden bg-white shadow-[0_20px_40px_-30px_rgba(0,0,0,0.35)]">
              <Image
                src={p.image}
                alt={`${p.brand} ${p.name}, ${v.label.toLowerCase()}`}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className={`object-contain p-10 mix-blend-multiply ${v.cls} ${edgeClass(p)}`}
              />
            </figure>
          ))}
        </div>

        <div className="md:sticky md:top-6 md:self-start">
          <Buy slug={p.slug} colors={p.colors} sizes={sizesFor(p)} />
          <p className="mt-8 text-[13px] md:text-sm leading-relaxed text-ink/75">{p.description}</p>
          <div className="mt-8 divide-y divide-line border-y border-line font-display text-sm uppercase md:text-[15px]">
            <details className="group py-4" open>
              <summary className="flex cursor-pointer list-none justify-between">
                <T k="Details" /> <ChevronDown className="transition group-open:rotate-180" />
              </summary>
              <ul className="mt-3 space-y-1 font-sans text-[13px] md:text-sm normal-case text-ink/70">
                {p.details.map((d) => (
                  <li key={d}>— {d}</li>
                ))}
              </ul>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none justify-between">
                <T k="delivery" /> <ChevronDown className="transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 font-sans text-[13px] md:text-sm normal-case text-ink/70">
                <T k="deliveryText" />
              </p>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none justify-between">
                <T k="Reviews" /> (29) <ChevronDown className="transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 font-sans text-[13px] md:text-sm normal-case text-ink/70">★★★★★ “Exactly as pictured and even better in person.”</p>
            </details>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-24 md:px-14">
          <h2 className="mb-6 font-display text-2xl uppercase"><T k="alsoLike" /></h2>
          <div className="grid grid-cols-1 gap-x-4 gap-y-10 min-[440px]:grid-cols-2 md:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
