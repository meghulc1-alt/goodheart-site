import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KnownList, StudyList } from "@/components/evidence";
import { Figure } from "@/components/figures";
import { Crumbs, PageHead } from "@/components/ui";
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
      <div className="wrap pt-6"><Crumbs trail={[["Our science", "/science"], [i.name]]} /></div>
      <PageHead title={i.name} lead={i.line} />
      {p.chapters.map((c, n) => (
        <section key={c.id} className="border-t border-night/15">
          <div className={`wrap band grid gap-14 lg:grid-cols-2 lg:gap-[clamp(4rem,9vw,9rem)] ${c.figure ? "items-center" : ""}`}>
            <div className={c.figure && n % 2 ? "lg:order-2" : ""}><h2 className="d2 max-w-[12ch]">{c.title}</h2>{c.figure && <div className="lead mt-8 max-w-[32rem] space-y-5">{c.body.map((b) => <p key={b}>{b}</p>)}</div>}</div>
            {c.figure ? <Figure id={c.figure} /> : <div className="lead max-w-[32rem] space-y-5 self-end">{c.body.map((b) => <p key={b}>{b}</p>)}</div>}
          </div>
        </section>
      ))}
      <section className="border-t border-night/15"><div className="wrap band">
        <h2 className="d2 max-w-[14ch]">{p.evidence.headline}</h2>
        <div className="mt-16"><KnownList evidence={p.evidence} /></div>
        <h2 className="d2 mt-28 mb-10">The studies</h2>
        <StudyList ids={p.evidence.studies} />
        <div className="mt-12 flex flex-wrap gap-3"><Link href={`/products/${p.slug}`} className="btn btn-night">View {p.fullName}</Link><Link href="/science#grading" className="btn btn-line">How we grade evidence</Link></div>
        <p className="note mt-10 max-w-[44rem]">This page summarises published research for information. It isn’t medical advice, and it doesn’t describe what {p.fullName} will do for you.</p>
      </div></section>
    </>
  );
}
