import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KnownList, StudyList } from "@/components/evidence";
import { Documents } from "@/components/standard";
import { FactText } from "@/components/ui";
import { getProductByCode, products } from "@/lib/products/index.ts";

/** The page a pack's QR code opens. Short, and built for a phone. */
type P = { params: Promise<{ code: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ code: p.code.toLowerCase() }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProductByCode((await params).code)!;
  return { title: `${p.code} evidence`, description: `What is known, studied and not shown about ${p.ingredient.toLowerCase()}.` };
}

export default async function EvidencePage({ params }: P) {
  const p = getProductByCode((await params).code);
  if (!p) notFound();
  return (
    <>
      <style>{`.site-head{background:${p.colour.ground}!important}`}</style>
      <section style={{ background: p.colour.ground }}>
        <div className="wrap py-12 md:py-16">
          <p className="mono">{p.code}</p>
          <h1 className="d2 mt-3">{p.fullName}</h1>
          <dl className="mt-8 grid max-w-[52rem] gap-x-8 gap-y-4 sm:grid-cols-3">
            <div><dt className="small">Ingredient</dt><dd className="font-medium">{p.ingredient}</dd></div>
            <div><dt className="small">Strength</dt><dd><FactText fact={p.strength} /></dd></div>
            <div><dt className="small">Allergens</dt><dd className="font-medium">Contains {p.contains.join(", ").toLowerCase()}</dd></div>
          </dl>
          <p className="mt-8 max-w-[44rem] border-2 border-night px-5 py-4"><strong className="font-semibold">Read first.</strong> {p.readFirst}</p>
        </div>
      </section>
      <div className="wrap py-16">
        <h2 className="d3 mb-3">{p.evidence.headline}</h2>
        <p className="mb-10 max-w-[38rem]">The studies below tested {p.ingredient.toLowerCase()}, not this finished product.</p>
        <KnownList evidence={p.evidence} />
        <h2 className="d3 mt-16 mb-5">The studies</h2>
        <StudyList ids={p.evidence.studies} />
        <h2 className="d3 mt-16 mb-5">Documents</h2>
        <Documents only={p.slug} />
        <div className="mt-12 flex flex-wrap gap-3"><Link href={`/products/${p.slug}`} className="btn btn-night">View product</Link><Link href="/contact" className="btn btn-line">Report a concern</Link></div>
      </div>
    </>
  );
}
