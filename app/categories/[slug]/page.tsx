import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product";
import { Crumbs, PageHead } from "@/components/ui";
import { activeCategories, getCategory, productsIn } from "@/lib/products/index.ts";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => activeCategories.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = getCategory((await params).slug);
  return { title: c?.name, description: c?.blurb };
}

export default async function CategoryPage({ params }: P) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const list = productsIn(c.slug);
  return (
    <>
      <div className="wrap pt-6"><Crumbs trail={[["Categories", "/categories"], [c.name]]} /></div>
      <PageHead title={c.name} lead={<>{c.blurb}{c.note && <span className="note mt-5 block">{c.note}</span>}</>} />
      <div className="wrap grid gap-x-[clamp(3rem,7vw,7rem)] gap-y-20 md:grid-cols-2">
        {list.map((p) => <ProductCard key={p.slug} p={p} priority />)}
        {list.length === 1 && (
          <div><h2 className="d3">What the research says</h2><p className="lead mt-5">{list[0].evidence.headline}</p>
            <ul className="rows mt-10">{list[0].evidence.studied.map((s) => <li key={s} className="py-5">{s}</li>)}</ul>
            <Link href={`/science/${list[0].ingredient.toLowerCase()}`} className="btn btn-line mt-10">See the studies</Link></div>
        )}
      </div>
      <div className="wrap py-24"><Link href="/shop" className="link">See all products</Link></div>
    </>
  );
}
