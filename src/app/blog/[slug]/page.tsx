import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { T } from "@/components/i18n";
import { ProductCard } from "@/components/product-card";
import { edgeClass, getProduct } from "@/lib/catalog";
import { formatDate, getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f6f6f6]" />}>
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const featured = post.products.flatMap((s) => {
    const p = getProduct(s);
    return p ? [p] : [];
  });
  const cover = featured[0];

  return (
    <div className="min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#f6f6f6_55%,#ececec_100%)]">
      <Header back />
      <article className="mx-auto max-w-[1200px] px-6 pb-24 md:px-14">
        <div className="relative mx-auto h-[36vh] min-h-[240px] max-w-[520px]">
          <div className={`${cover.category === "Shoes" ? "float" : "float-flat"} absolute inset-0 mix-blend-multiply`}>
            <Image src={cover.image} alt="" fill priority sizes="520px" className={`object-contain mix-blend-multiply ${edgeClass(cover)}`} />
          </div>
        </div>

        <header className="title-in mx-auto mt-6 max-w-[680px] text-center">
          <p className="text-[11px] md:text-xs uppercase tracking-[0.16em] text-mute">
            {post.tag} · {formatDate(post.date)}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.6rem)] uppercase leading-[0.95]">{post.title}</h1>
        </header>

        <div className="mx-auto mt-10 max-w-[620px] space-y-5 text-[15px] leading-relaxed text-ink/80">
          {post.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <section className="mt-20">
          <h2 className="mb-6 font-display text-2xl uppercase"><T k="shopStory" /></h2>
          <div className="grid grid-cols-1 gap-x-4 gap-y-10 min-[440px]:grid-cols-2 md:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
