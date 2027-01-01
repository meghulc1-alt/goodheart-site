"use client";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/products/index.ts";

/** Home page: one ingredient at a time, in three plain columns. */
export function Known() {
  const [at, setAt] = useState(0);
  const p = products[at];
  const cols: [string, string][] = [["What is known", p.evidence.known[0]], ["Being studied", p.evidence.studied[0]], ["Not shown", p.evidence.open[0]]];
  return (
    <div>
      <div role="tablist" aria-label="Ingredient" className="flex gap-8"
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!d) return;
          const n = (at + d + products.length) % products.length;
          setAt(n);
          (e.currentTarget.children[n] as HTMLElement).focus();
        }}>
        {products.map((x, i) => (
          <button key={x.slug} role="tab" id={`tab-${x.slug}`} aria-controls="known" aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}
            className="min-h-12 border-b-2 border-transparent text-xl font-medium tracking-tight text-night/65 transition-colors hover:text-night aria-selected:border-sea aria-selected:text-night">{x.ingredient}</button>
        ))}
      </div>
      <div id="known" role="tabpanel" aria-labelledby={`tab-${p.slug}`}>
        <dl className="mt-14 grid gap-x-16 gap-y-12 md:mt-20 md:grid-cols-3">
          {cols.map(([t, b]) => <div key={t}><dt className="font-medium text-sea">{t}</dt><dd className="mt-4 max-w-[24rem] text-xl leading-snug tracking-tight">{b}</dd></div>)}
        </dl>
        <Link href={`/science/${p.ingredient.toLowerCase()}`} className="link mt-14 inline-block font-medium">Read the {p.ingredient.toLowerCase()} studies</Link>
      </div>
    </div>
  );
}
