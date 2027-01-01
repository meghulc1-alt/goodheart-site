import type { Metadata } from "next";
import Link from "next/link";
import { Carton } from "@/components/carton";
import { Documents, Principles } from "@/components/standard";
import { PageHead } from "@/components/ui";
import { products } from "@/lib/products/index.ts";

export const metadata: Metadata = { title: "Our approach", description: "How Longwave chooses ingredients, writes labels and decides what it can say." };

const pack: [string, string][] = [
  ["The name runs up the side", "You can read it from across a room, or sideways in a drawer."],
  ["The amount comes next", "Ingredient and strength are the second largest thing on the pack."],
  ["The warning is on the front", "If some people shouldn’t take it, you’ll know before you pick it up."],
  ["A code on the back", "Scan it for the studies, their limits and the documents for your batch."],
];
const steps: [string, string][] = [
  ["It has been studied in people", "We look for trials in people before anything else. Work in cells or mice is useful background, and we label it that way."],
  ["We can say how much", "The amount has to be a number that means something, in the unit researchers use."],
  ["We know who shouldn’t take it", "We write the safety questions before we design the pack."],
  ["A regulatory adviser agrees", "Ingredients, amounts and wording are reviewed against the food law of each country before we sell there."],
];

export default function Philosophy() {
  return (
    <>
      <PageHead title="Slow on purpose" lead="Supplements are easy to sell and hard to be honest about. This is how we try to do the second part." />
      <section className="pb-[clamp(6rem,12vw,11rem)]">
        <div className="wrap border-t border-ink/15 pt-14 md:pt-20">
          <h2 className="d2 max-w-[13ch]">Four rules we can be held to</h2>
          <div className="mt-14 md:mt-20"><Principles /></div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="wrap band grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-[clamp(4rem,9vw,9rem)]">
          <h2 className="d2 max-w-[11ch]">How an ingredient gets in</h2>
          <ol className="rows">{steps.map(([t, b], i) => <li key={t} className="grid grid-cols-[3rem_1fr] py-8"><span className="q text-ink/75">{i + 1}</span><div><h3 className="q">{t}</h3><p className="mt-3 max-w-[30rem] text-ink/75">{b}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-[clamp(4rem,9vw,9rem)]">
          <div><div className="grid aspect-square place-items-center overflow-clip bg-mist"><div className="w-[62%]"><Carton p={products[1]} turn={-28} sway={4} drag label="Longwave Lactoferrin carton. Pack design concept. Drag to turn it." /></div></div><p className="note mt-3">Pack design concept. Drag to turn it round.</p></div>
          <div><h2 className="d2 max-w-[10ch]">A pack you can argue with</h2><dl className="mt-12 space-y-9">{pack.map(([t, b]) => <div key={t}><dt className="q">{t}</dt><dd className="mt-2 max-w-[28rem] text-ink/75">{b}</dd></div>)}</dl></div>
        </div>
      </section>

      <section id="documents" className="bg-stone">
        <div className="wrap band grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-[clamp(4rem,9vw,9rem)]"><div><h2 className="d2">The paperwork</h2><p className="lead mt-8 max-w-[26rem]">What you can open today, and what you can’t yet.</p></div><Documents /></div>
      </section>
      <section className="wrap band text-center"><h2 className="d2">Now read a label</h2><div className="mt-10 flex flex-wrap justify-center gap-4">{products.map((p) => <Link key={p.slug} href={`/evidence/${p.code.toLowerCase()}`} className="btn btn-line">{p.fullName}</Link>)}</div></section>
    </>
  );
}
