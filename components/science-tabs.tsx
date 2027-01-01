"use client";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/products/index.ts";
import { Figure } from "./figures";

/** Home page: one ingredient at a time. What it is, one drawing you can use, then what is and isn't known. */
export function ScienceTabs() {
  const [at, setAt] = useState(0);
  const p = products[at], s = p.science;
  const cols: [string, string][] = [["Established", p.evidence.known[0]], ["Being studied in people", p.evidence.studied[0]], ["Not shown", p.evidence.open[0]]];
  return (
    <div>
      <div role="tablist" aria-label="Ingredient" className="flex gap-9 border-b border-ink/20"
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!d) return;
          const n = (at + d + products.length) % products.length;
          setAt(n);
          (e.currentTarget.children[n] as HTMLElement).focus();
        }}>
        {products.map((x, i) => (
          <button key={x.slug} role="tab" id={`tab-${x.slug}`} aria-controls="science-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}
            className="d3 -mb-px min-h-14 border-b-2 border-transparent text-ink/65 transition-colors hover:text-ink aria-selected:border-ink aria-selected:text-ink">{x.ingredient}</button>
        ))}
      </div>
      <div id="science-panel" role="tabpanel" aria-labelledby={`tab-${p.slug}`}>
        <div key={p.slug} className="grid gap-14 pt-12 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-[clamp(4rem,8vw,8rem)]">
          <dl className="rows self-start">
            {s.map(([t, b]) => <div key={t} className="grid gap-x-8 gap-y-1.5 py-6 sm:grid-cols-[9.5rem_1fr]"><dt className="font-medium">{t}</dt><dd>{b}</dd></div>)}
          </dl>
          <div className="self-center"><Figure id={p.figure} /></div>
        </div>
        <dl className="mt-16 grid gap-x-14 gap-y-10 md:mt-24 md:grid-cols-3">
          {cols.map(([t, b], i) => <div key={t} className="border-t-2 border-ink pt-5" style={{ borderTopStyle: i === 0 ? "solid" : i === 1 ? "dashed" : "dotted" }}><dt className="font-medium">{t}</dt><dd className="lead mt-3 max-w-[25rem]">{b}</dd></div>)}
        </dl>
        <p className="mt-12"><Link href={`/science/${p.ingredient.toLowerCase()}`} className="link font-medium">Read the {p.ingredient.toLowerCase()} studies</Link></p>
      </div>
    </div>
  );
}
