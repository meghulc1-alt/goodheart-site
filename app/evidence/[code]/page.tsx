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
      <section className="bg-sand">
        <div className="wrap py-14 md:py-20">
          <p className="note">Evidence for {p.code}</p>
          <h1 className="d1 mt-4">{p.fullName}</h1>
          <dl className="mt-10 grid max-w-[52rem] gap-x-8 gap-y-5 sm:grid-cols-3">
            <div><dt className="note">Ingredient</dt><dd>{p.ingredient}</dd></div>
            <div><dt className="note">Strength</dt><dd><FactText fact={p.strength} /></dd></div>
            <div><dt className="note">Allergens</dt><dd>Contains {p.contains.join(", ").toLowerCase()}</dd></div>
          </dl>
          <p className="mt-10 max-w-[44rem] border-t border-night pt-5"><strong className="font-medium">Read first.</strong> {p.readFirst}</p>
        </div>
      </section>
      <div className="wrap py-20">
        <h2 className="d2 mb-5">{p.evidence.headline}</h2>
        <p className="lead mb-16 max-w-[38rem]">The studies below tested {p.ingredient.toLowerCase()}, not this finished product.</p>
        <KnownList evidence={p.evidence} />
        <h2 className="d2 mt-24 mb-8">The studies</h2>
        <StudyList ids={p.evidence.studies} />
        <h2 className="d2 mt-24 mb-8">Documents</h2>
        <Documents only={p.slug} />
        <div className="mt-12 flex flex-wrap gap-3"><Link href={`/products/${p.slug}`} className="btn btn-night">View product</Link><Link href="/contact" className="btn btn-line">Report a concern</Link></div>
      </div>
    </>
  );
}
