import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPanel } from "@/components/product";
import { Crumbs } from "@/components/ui";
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
      <div className="wrap pt-8 pb-14">
        <Crumbs trail={[["Categories", "/categories"], [c.name]]} />
        <h1 className="d2 mt-10 max-w-[14ch]">{c.name}</h1>
        <p className="lead mt-6 max-w-[36rem]">{c.blurb}</p>
        {c.note && <p className="mt-4 max-w-[36rem]">{c.note}</p>}
      </div>
      <div className={list.length > 1 ? "grid lg:grid-cols-2" : "grid lg:grid-cols-[1.25fr_1fr]"}>
        {list.map((p) => <ProductPanel key={p.slug} p={p} priority />)}
        {list.length === 1 && (
          <div className="flex flex-col justify-between gap-10 bg-sand p-[clamp(1.25rem,4.2vw,4rem)]">
            <div><h2 className="d3">What the research says</h2><p className="lead mt-5">{list[0].evidence.headline}</p>
              <ul className="rows mt-8">{list[0].evidence.studied.map((s) => <li key={s} className="py-4">{s}</li>)}</ul></div>
            <Link href={`/science/${list[0].ingredient.toLowerCase()}`} className="btn btn-line self-start">See the studies</Link>
          </div>
        )}
      </div>
      <div className="wrap py-14"><Link href="/shop" className="link font-medium">See all products</Link></div>
    </>
  );
}
