import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { T } from "@/components/i18n";
import { edgeClass, getProduct } from "@/lib/catalog";
import { formatDate, posts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#f6f6f6_55%,#ececec_100%)]">
      <Header />
      <main className="mx-auto max-w-[1200px] px-6 pb-24 pt-6 md:px-14">
        <h1 className="title-in font-display text-[clamp(3rem,7vw,5.5rem)] uppercase leading-none">
          <T k="Journal" /> <span className="outline-text"><T k="Stories" /></span>
        </h1>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {posts.map((post, i) => {
            const cover = getProduct(post.products[0])!;
            return (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-cloud">
                  <Image
                    src={cover.image}
                    alt=""
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className={`object-contain p-8 mix-blend-multiply transition-transform duration-700 group-hover:scale-105 ${
                      cover.category === "Shoes" ? "-rotate-12" : ""
                    } ${edgeClass(cover)}`}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[11px] md:text-xs font-medium uppercase tracking-[0.16em]">
                    {post.tag}
                  </span>
                </div>
                <p className="mt-4 text-[11px] md:text-xs uppercase tracking-[0.16em] text-mute">{formatDate(post.date)}</p>
                <h2 className="mt-1 text-lg font-medium leading-snug tracking-tight group-hover:underline group-hover:underline-offset-4">
                  {post.title}
                </h2>
                <p className="mt-2 text-[13px] md:text-sm leading-relaxed text-ink/60">{post.excerpt}</p>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
