import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Documents, Standard } from "@/components/standard";
import { PageHead } from "@/components/ui";
import { products } from "@/lib/products/index.ts";

export const metadata: Metadata = { title: "Our approach", description: "How Longwave chooses ingredients, writes labels and decides what it can say." };

const pack: [string, string][] = [
  ["The name runs up the side", "You can read it from across a kitchen, or sideways in a drawer."],
  ["The amount comes next", "Ingredient and strength are the second largest thing on the pack."],
  ["The warning is on the front", "If some people shouldn’t take it, you’ll know before you pick it up."],
  ["A code on the back", "Scan it for the studies, their limits and the documents for your batch."],
];

export default function Approach() {
  return (
    <>
      <PageHead title="Slow on purpose" lead="Supplements are easy to sell and hard to be honest about. This is how we try to do the second part." />
      <section className="band bg-night text-salt">
        <div className="wrap"><h2 className="d2 max-w-[12ch] pb-12">The Longwave standard</h2><Standard detail /></div>
      </section>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 className="d2 max-w-[11ch]">How an ingredient gets in</h2>
          <ol className="rows">
            {[
              ["It has been studied in people", "We look for trials in people before anything else. Work in cells or mice is useful background, and we label it that way."],
              ["We can say how much", "The amount has to be a number that means something, in the unit researchers use."],
              ["We know who shouldn’t take it", "We write the safety questions before we design the pack."],
              ["A regulatory adviser agrees", "Ingredients, amounts and wording are reviewed against Indian food law before sale."],
            ].map(([t, b], i) => <li key={t} className="grid grid-cols-[2.5rem_1fr] py-6"><span className="mono pt-1">{i + 1}</span><div><h3 className="text-2xl font-medium tracking-tight">{t}</h3><p className="mt-2">{b}</p></div></li>)}
          </ol>
        </div>
      </section>
      <section className="grid bg-light lg:grid-cols-[1.1fr_1fr]">
        <div className="relative min-h-[28rem] lg:min-h-[46rem]"><Image src="/packs/duo.webp" alt="Two Longwave cartons, design concepts" fill quality={85} sizes="(min-width:64rem) 52vw, 100vw" className="object-contain object-bottom" /></div>
        <div className="self-center px-[clamp(1.25rem,4.2vw,4rem)] py-16">
          <h2 className="d2 max-w-[10ch]">A pack you can argue with</h2>
          <dl className="rows mt-10">{pack.map(([t, b]) => <div key={t} className="py-4"><dt className="text-xl font-medium tracking-tight">{t}</dt><dd className="mt-1">{b}</dd></div>)}</dl>
        </div>
      </section>
      <section id="documents" className="band bg-sand">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20"><div><h2 className="d2">Show the paperwork</h2><p className="lead mt-6 max-w-[28rem]">What you can open today, and what you can’t yet.</p></div><Documents /></div>
      </section>
      <section className="band"><div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"><h2 className="d2 max-w-[13ch]">Now read a label</h2><div className="flex flex-wrap gap-3">{products.map((p) => <Link key={p.slug} href={`/evidence/${p.code.toLowerCase()}`} className="btn btn-line">{p.fullName}</Link>)}</div></div></section>
    </>
  );
}
