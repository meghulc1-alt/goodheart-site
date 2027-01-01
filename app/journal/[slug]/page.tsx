import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure } from "@/components/figures";
import { Crumbs } from "@/components/ui";
import { getPost, posts } from "@/lib/journal.ts";
import { getProduct, type FigureId } from "@/lib/products/index.ts";
import { studiesFor } from "@/lib/science.ts";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPost((await params).slug)!;
  return { title: p.title, description: p.summary, openGraph: { type: "article" } };
}
const figure: Record<string, FigureId> = { "what-is-an-fu": "fu-field", "holding-iron-is-not-giving-iron": "two-lobes" };

export default async function Post({ params }: P) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const product = p.product ? getProduct(p.product) : undefined;
  const next = posts[(posts.indexOf(p) + 1) % posts.length];
  return (
    <article>
      <header className="bg-tide" data-head="tide"><div className="wrap pt-8 pb-14 md:pb-20"><Crumbs trail={[["Journal", "/journal"], [p.title]]} /><h1 className="d2 mt-10 max-w-[16ch]">{p.title}</h1><p className="lead mt-6 max-w-[34rem]">{p.summary}</p><p className="mono small mt-6">{p.minutes} min read</p></div></header>
      <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,40rem)_1fr] lg:gap-20">
        <div className="prose text-[1.125rem] leading-[1.55]">
          {p.body.map((b, i) => "h" in b ? <h2 key={i}>{b.h}</h2> : "p" in b ? <p key={i}>{b.p}</p> : <ul key={i}>{b.ul.map((l) => <li key={l}>{l}</li>)}</ul>)}
          {p.sources && <div className="border-t-[1.5px] border-night pt-5 !mt-12"><h2 className="!mt-0 !text-xl">Sources</h2><ul className="small mt-3">{studiesFor(p.sources).map((s) => <li key={s.id}>{s.authors} <a href={s.url} target="_blank" rel="noreferrer" className="link">{s.title}</a>. {s.journal}, {s.year}.</li>)}</ul></div>}
        </div>
        {figure[p.slug] && <aside className="self-start bg-night p-6 text-salt md:p-10 lg:sticky lg:top-28"><Figure id={figure[p.slug]} ground="#15171C" /></aside>}
      </div>
      <div className="wrap pb-20"><div className="rows">
        {product && <Link href={`/products/${product.slug}`} className="grid gap-x-8 py-5 md:grid-cols-[9rem_1fr]"><span>Product</span><span className="text-xl font-medium tracking-tight hover:underline">{product.fullName}</span></Link>}
        <Link href={`/journal/${next.slug}`} className="grid gap-x-8 py-5 md:grid-cols-[9rem_1fr]"><span>Next</span><span className="text-xl font-medium tracking-tight hover:underline">{next.title}</span></Link>
      </div><p className="small mt-8 max-w-[44rem]">General information, not medical advice. Speak to your doctor about your own health.</p></div>
    </article>
  );
}
