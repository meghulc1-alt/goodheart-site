import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/covers";
import { Crumbs } from "@/components/ui";
import { getPost, posts } from "@/lib/journal.ts";
import { getProduct } from "@/lib/products/index.ts";
import { studiesFor } from "@/lib/science.ts";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPost((await params).slug)!;
  return { title: p.title, description: p.summary, openGraph: { type: "article" } };
}
export default async function Post({ params }: P) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const product = p.product ? getProduct(p.product) : undefined;
  const next = posts[(posts.indexOf(p) + 1) % posts.length];
  return (
    <article>
      <header className="wrap pt-6"><Crumbs trail={[["Journal", "/journal"], [p.title]]} />
        <div className="max-w-[56rem] pt-14 pb-16 md:pt-24 md:pb-24"><h1 className="d1">{p.title}</h1><p className="lead mt-8">{p.summary}</p><p className="note mt-6">{p.minutes} minute read</p></div><Cover slug={p.slug} className="aspect-[16/9] md:aspect-[16/7]" /></header>
      <div className="wrap pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="prose max-w-[40rem] lg:ml-[25%] text-[1.1875rem] leading-[1.68]">
          {p.body.map((b, i) => "h" in b ? <h2 key={i}>{b.h}</h2> : "p" in b ? <p key={i}>{b.p}</p> : <ul key={i}>{b.ul.map((l) => <li key={l}>{l}</li>)}</ul>)}
          {p.sources && <div className="border-t border-ink/15 pt-8 !mt-16"><h2 className="!mt-0 !text-2xl">Sources</h2><ul className="small mt-3">{studiesFor(p.sources).map((s) => <li key={s.id}>{s.authors} <a href={s.url} target="_blank" rel="noreferrer" className="link">{s.title}</a>. {s.journal}, {s.year}.</li>)}</ul></div>}
        </div>
      </div>
      <div className="wrap pb-28"><div className="rows">
        {product && <Link href={`/products/${product.slug}`} className="grid gap-x-8 py-7 md:grid-cols-[9rem_1fr] items-baseline"><span>Product</span><span className="q hover:underline hover:decoration-1 underline-offset-4">{product.fullName}</span></Link>}
        <Link href={`/journal/${next.slug}`} className="grid gap-x-8 py-7 md:grid-cols-[9rem_1fr] items-baseline"><span>Next</span><span className="q hover:underline hover:decoration-1 underline-offset-4">{next.title}</span></Link>
      </div><p className="small mt-8 max-w-[44rem]">General information, not medical advice. Speak to your doctor about your own health.</p></div>
    </article>
  );
}
