"use client";
import Link from "next/link";
import { useState } from "react";
import { products, type Product } from "@/lib/products/index.ts";
import { studiesFor, WEIGHTS, type Study } from "@/lib/science.ts";
import { Figure } from "./figures";

/** What is known, what is being studied, what is not established. */
export function KnownList({ evidence }: { evidence: Product["evidence"] }) {
  const cols: [string, string[]][] = [["What is known", evidence.known], ["What is being studied", evidence.studied], ["What nobody has shown", evidence.open]];
  return (
    <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
      {cols.map(([t, items]) => (
        <div key={t}>
          <h3 className="text-xl font-semibold tracking-tight">{t}</h3>
          <ul className="rows mt-4">{items.map((i) => <li key={i} className="py-3.5">{i}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

/** Strength as a wave: weaker evidence is short and choppy, stronger evidence is long. */
export function Strength({ weight }: { weight: Study["weight"] }) {
  const n = [0, 7, 4, 2, 1][weight];
  const d = Array.from({ length: 121 }, (_, i) => `${i ? "L" : "M"}${i} ${(13 - 9 * Math.cos((i / 120) * Math.PI * 2 * n)).toFixed(1)}`).join("");
  return <svg viewBox="-2 0 124 26" className="h-7 w-32" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="3.4" /></svg>;
}

export function StudyList({ ids }: { ids: string[] }) {
  return (
    <div className="rows">
      {studiesFor(ids).map((s) => (
        <details key={s.id} id={s.id} className="acc group">
          <summary>
            <span className="grid flex-1 items-center gap-x-6 gap-y-1 md:grid-cols-[13rem_9rem_1fr]">
              <span className="text-xl font-medium tracking-tight">{s.short}</span>
              <Strength weight={s.weight} />
              <span><span className="font-medium">{WEIGHTS[s.weight].name}.</span> {s.kind}, {s.people.toLowerCase()}</span>
            </span>
          </summary>
          <div className="grid gap-x-10 gap-y-5 pb-8 md:grid-cols-[13rem_1fr_1fr]">
            <a href={s.url} target="_blank" rel="noreferrer" className="link self-start">Read the paper</a>
            <div><h4 className="font-semibold">What it found</h4><p className="mt-1">{s.found}</p></div>
            <div><h4 className="font-semibold">What to keep in mind</h4><p className="mt-1">{s.limits}</p></div>
            <p className="small opacity-80 md:col-span-2 md:col-start-2">{s.authors} {s.title}. {s.journal}, {s.year}.</p>
          </div>
        </details>
      ))}
    </div>
  );
}

/** Home page: switch between ingredients. */
export function ScienceSwitch() {
  const [at, setAt] = useState(0);
  const p = products[at];
  return (
    <div>
      <div role="tablist" aria-label="Ingredient" className="flex flex-wrap gap-x-8 gap-y-2 border-b-[1.5px] border-night"
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!d) return;
          const n = (at + d + products.length) % products.length;
          setAt(n);
          (e.currentTarget.children[n] as HTMLElement).focus();
        }}>
        {products.map((x, i) => (
          <button key={x.slug} role="tab" id={`tab-${x.slug}`} aria-controls="science-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}
            className="d3 -mb-[1.5px] border-b-[6px] border-transparent pt-2 pb-3 opacity-60 hover:opacity-100 aria-selected:opacity-100" style={i === at ? { borderColor: x.colour.ground } : undefined}>
            {x.ingredient}
          </button>
        ))}
      </div>
      <div id="science-panel" role="tabpanel" aria-labelledby={`tab-${p.slug}`} className="grid gap-12 pt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="bg-night p-6 text-salt md:p-10"><Figure key={p.slug} id={p.slug === "natto" ? "fu-field" : p.slug === "lactoferrin" ? "two-lobes" : p.chapters.find((c) => c.figure)!.figure!} ground="#15171C" /></div>
        <div>
          <p className="d3">{p.evidence.headline}</p>
          <dl className="rows mt-8">
            {([["Known", p.evidence.known[0]], ["Being studied", p.evidence.studied[0]], ["Not shown", p.evidence.open[0]]] as const).map(([k, v]) => (
              <div key={k} className="grid gap-x-6 gap-y-1 py-5 md:grid-cols-[9rem_1fr]"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <Link href={`/science/${p.ingredient.toLowerCase()}`} className="btn btn-line mt-8">See the {p.ingredient.toLowerCase()} studies</Link>
        </div>
      </div>
    </div>
  );
}
