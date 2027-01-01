import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KnownList, StudyList } from "@/components/evidence";
import { Figure } from "@/components/figures";
import { Crumbs } from "@/components/ui";
import { getProduct } from "@/lib/products/index.ts";
import { ingredients } from "@/lib/science.ts";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ingredients.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const hit = ingredients.find((x) => x.slug === slug);
  return { title: `${hit?.name}: the evidence`, description: hit?.line };
}

export default async function IngredientPage({ params }: P) {
  const { slug } = await params;
  const i = ingredients.find((x) => x.slug === slug);
  const p = i && getProduct(i.product);
  if (!i || !p) notFound();
  return (
    <>
      <style>{`.site-head{background:${p.colour.ground}!important}`}</style>
      <section style={{ background: p.colour.ground }}>
        <div className="wrap pt-8 pb-16">
          <Crumbs trail={[["Our science", "/science"], [i.name]]} />
          <h1 className="d1 mt-12 -ml-[0.04em] text-[clamp(3rem,10.5vw,10.5rem)]">{i.name}</h1>
          <p className="lead mt-8 max-w-[34rem]">{i.line}</p>
        </div>
      </section>
      {p.chapters.filter((c) => c.figure).map((c, n) => (
        <section key={c.id} className="wrap grid items-center gap-10 border-b-[1.5px] border-night py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div className={n % 2 ? "lg:order-2" : ""}><h2 className="d3">{c.title}</h2><div className="mt-5 max-w-[34rem] space-y-4">{c.body.map((b) => <p key={b}>{b}</p>)}</div></div>
          <div className={c.tone === "night" ? "bg-night p-6 text-salt md:p-10" : c.tone === "ground" ? "p-6 md:p-10" : ""} style={c.tone === "ground" ? { background: p.colour.ground } : undefined}>
            <Figure id={c.figure!} ground={c.tone === "ground" ? p.colour.ground : c.tone === "night" ? "#15171C" : "#F6F2EC"} />
          </div>
        </section>
      ))}
      <section className="wrap band">
        <h2 className="d2 max-w-[14ch]">{p.evidence.headline}</h2>
        <div className="mt-12"><KnownList evidence={p.evidence} /></div>
        <h2 className="d3 mt-20 mb-6">The studies</h2>
        <StudyList ids={p.evidence.studies} />
        <div className="mt-12 flex flex-wrap gap-3"><Link href={`/products/${p.slug}`} className="btn btn-night">View {p.fullName}</Link><Link href="/science#grading" className="btn btn-line">How we grade evidence</Link></div>
        <p className="small mt-10 max-w-[44rem]">This page summarises published research for information. It isn’t medical advice, and it doesn’t describe what {p.fullName} will do for you.</p>
      </section>
    </>
  );
}
