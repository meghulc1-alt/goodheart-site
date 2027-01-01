"use client";
import Image from "next/image";
import { useId, useMemo, useState } from "react";
import type { FigureId } from "@/lib/products/index.ts";
import { Chain } from "./chain";

/* A few drawings, each here because it shows something the words can't. */

const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const f = (n: number) => n.toFixed(1);

function Dish({ work, name }: { work: number; name: string }) {
  const id = useId();
  const lines = useMemo(() => {
    const r = rng(41), n = 15, step = 360 / (n - 2);
    const at = Array.from({ length: n }, (_, j) => Array.from({ length: n }, (_, i) => [i * step - step / 2 + (r() - 0.5) * step * 0.55, j * step - step / 2 + (r() - 0.5) * step * 0.55]));
    const out: number[][] = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      if (i + 1 < n && r() > 0.05) out.push([...at[j][i], ...at[j][i + 1]]);
      if (j + 1 < n && r() > 0.05) out.push([...at[j][i], ...at[j + 1][i]]);
    }
    return out;
  }, []);
  return (
    <figure>
      <svg viewBox="-2 -2 364 364" className="w-full" role="img" aria-label={`${name}: about ${Math.round(work * 100)} percent of its possible clearing`}>
        <clipPath id={id}><circle cx="180" cy="180" r="179" /></clipPath>
        <g clipPath={`url(#${id})`} stroke="var(--color-graphite)" strokeWidth="1.5">
          {lines.map(([x1, y1, x2, y2], i) => Math.hypot((x1 + x2) / 2 - 180, (y1 + y2) / 2 - 180) < 12 + work * 150 ? null : <path key={i} d={`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`} />)}
        </g>
        <circle cx="180" cy="180" r="179" fill="none" stroke="var(--color-graphite)" strokeWidth="1.5" />
      </svg>
      <figcaption className="small mt-4">{name}</figcaption>
    </figure>
  );
}

/** Same weight, different work. */
function FuField() {
  const [work, setWork] = useState(62);
  const id = useId();
  return (
    <div>
      <div className="grid grid-cols-2 gap-6 md:gap-12"><Dish work={0.1} name="Powder A" /><Dish work={work / 100} name="Powder B" /></div>
      <label htmlFor={id} className="mt-10 block font-medium">Give Powder B more activity</label>
      <input id={id} type="range" min={10} max={100} value={work} onChange={(e) => setWork(+e.target.value)} />
      <p className="note mt-2 max-w-[32rem]">Both powders weigh the same. Only the activity changes, and that is what FU measures. An illustration, not a measurement.</p>
    </div>
  );
}

function Lobe({ cx, cy, face, iron }: { cx: number; cy: number; face: number; iron: boolean }) {
  const a = (face * Math.PI) / 180, gap = iron ? 8 : 70;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="lobe" r={62 + i * 42} fill="none" stroke="var(--color-graphite)" strokeWidth="2" pathLength={360} style={{ strokeDasharray: `${360 - gap + i * 8} ${gap - i * 8}`, transform: `rotate(${face + gap / 2}deg)` }} />
      ))}
      <circle className="iron" r="15" fill="var(--color-ink)" style={{ transform: iron ? "translate(0px,0px)" : `translate(${f(Math.cos(a) * 232)}px, ${f(Math.sin(a) * 232)}px)` }} />
    </g>
  );
}

/** Two lobes, and a cleft in each that closes on one iron atom. */
function TwoLobes() {
  const [iron, setIron] = useState(false);
  return (
    <div>
      <svg viewBox="0 0 860 620" className="w-full" role="img" aria-label={iron ? "Both lobes closed, each around one iron atom" : "Both lobes open, with two iron atoms outside"}>
        <path d="M352 290L508 342" stroke="var(--color-graphite)" strokeWidth="2" />
        <Lobe cx={210} cy={262} face={-58} iron={iron} />
        <Lobe cx={650} cy={370} face={122} iron={iron} />
      </svg>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button type="button" onClick={() => setIron(!iron)} className="btn btn-line" aria-pressed={iron}>{iron ? "Take the iron away" : "Add iron"}</button>
        <p className="note max-w-[24rem]" aria-live="polite">{iron ? "Closed. Each lobe holds one iron atom." : "Open. Each lobe has room for one iron atom."} Simplified drawing.</p>
      </div>
    </div>
  );
}

function MilkBars() {
  const rows = [{ name: "Cow’s colostrum", from: 2, to: 5, text: "2 to 5 mg" }, { name: "Cow’s milk", from: 0.1, to: 0.3, text: "0.1 to 0.3 mg" }];
  return (
    <div>
      <p className="font-medium">Lactoferrin in one millilitre</p>
      <div className="mt-8 space-y-10">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex items-baseline justify-between"><span>{r.name}</span><span>{r.text}</span></div>
            <div className="mt-3 flex h-5 bg-ink/10">
              <div className="bg-graphite" style={{ width: `${r.from * 20}%` }} /><div className="bg-graphite/40" style={{ width: `${(r.to - r.from) * 20}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="note mt-6">Dark shows the lower figure, light the range above it. From one 2023 review.</p>
    </div>
  );
}

function Threads() {
  return (
    <figure>
      <div className="relative aspect-[4/4.6] overflow-clip bg-black"><Image src="/ingredients/natto.webp" alt="Two clumps of fermented soybeans pulled apart, with fine threads stretched between them" fill quality={85} sizes="(min-width: 64rem) 38rem, 90vw" className="object-cover" /></div>
      <figcaption className="note mt-3">Fermented soybeans and their threads. A computer-made picture.</figcaption>
    </figure>
  );
}

function Beads() {
  return (
    <figure>
      <div className="bg-mist"><Chain className="aspect-[1/0.86]" /></div>
      <figcaption className="note mt-3">689 beads, one for each amino acid. The fold is our own drawing, not a measured structure. Drag it to turn it.</figcaption>
    </figure>
  );
}

export function Figure({ id }: { id: FigureId }) {
  const C = { "fu-field": FuField, "two-lobes": TwoLobes, "milk-bars": MilkBars, threads: Threads, chain: Beads }[id];
  return <C />;
}
