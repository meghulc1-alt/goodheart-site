"use client";
import { useId, useMemo, useState } from "react";
import type { FigureId } from "@/lib/products/index.ts";

/* Line only, one colour on one ground. Curves appear only where something moves. */

const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const f = (n: number) => n.toFixed(1);

/** Two heaps of beans being pulled apart, and the threads between them. */
function NattoThreads() {
  const { beans, threads } = useMemo(() => {
    const r = rng(11);
    const beans: { x: number; y: number; a: number; s: number }[] = [];
    const heap = (cy: number, flip: number) => {
      [[5, 0], [6, 1], [4, 2]].forEach(([n, row]) => {
        for (let i = 0; i < n; i++)
          beans.push({ x: 400 + (i - (n - 1) / 2) * 92 + (r() - 0.5) * 20, y: cy + flip * row * 58 + (r() - 0.5) * 14, a: (r() - 0.5) * 70, s: 0.92 + r() * 0.16 });
      });
    };
    heap(215, -1);
    heap(650, 1);
    const threads = Array.from({ length: 34 }, (_, i) => {
      const u = i / 33;
      const x1 = 185 + u * 430, x2 = 205 + u * 390 + (r() - 0.5) * 60;
      const pinch = 0.34 + r() * 0.16;
      const m1 = 400 + (x1 - 400) * pinch, m2 = 400 + (x2 - 400) * pinch;
      return `M${f(x1)} ${f(236 + Math.abs(u - 0.5) * 20)}C${f(m1)} ${f(350 + r() * 40)} ${f(m2)} ${f(480 + r() * 50)} ${f(x2)} ${f(640)}`;
    });
    return { beans, threads };
  }, []);
  return (
    <svg viewBox="60 40 680 780" className="w-full" role="img" aria-label="Soybeans pulled apart, with fine threads stretched between them">
      <g fill="none" stroke="currentColor" strokeWidth="2.4">{threads.map((d) => <path key={d} d={d} />)}</g>
      <g stroke="currentColor" strokeWidth="4" fill="var(--figure-ground)">
        {beans.map((b, i) => (
          <g key={i} transform={`translate(${f(b.x)} ${f(b.y)}) rotate(${f(b.a)}) scale(${f(b.s)})`}>
            <ellipse rx="56" ry="42" />
            <path d="M-20 -24C-6 -32 10 -32 22 -24" fill="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}

type Edge = { x1: number; y1: number; x2: number; y2: number; bend: number };
function mesh(w: number, h: number, step: number, seed: number): Edge[] {
  const r = rng(seed);
  const nx = Math.ceil(w / step) + 1, ny = Math.ceil(h / step) + 1;
  const pt = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => [i * step + (r() - 0.5) * step * 0.5 + (j % 2) * step * 0.4 - step * 0.3, j * step + (r() - 0.5) * step * 0.5]));
  const out: Edge[] = [];
  const add = (a: number[], b: number[]) => out.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], bend: (r() - 0.5) * step * 0.35 });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (i + 1 < nx && r() > 0.06) add(pt[j][i], pt[j][i + 1]);
    if (j + 1 < ny && r() > 0.05) add(pt[j][i], pt[j + 1][i]);
    if (i + 1 < nx && j + 1 < ny && r() > 0.82) add(pt[j][i], pt[j + 1][i + 1]);
  }
  return out;
}
const edgePath = (e: Edge, a = 0, b = 1) => {
  const dx = e.x2 - e.x1, dy = e.y2 - e.y1, l = Math.hypot(dx, dy) || 1;
  const at = (t: number) => { const s = Math.sin(Math.PI * t) * e.bend; return [e.x1 + dx * t - (dy / l) * s, e.y1 + dy * t + (dx / l) * s]; };
  return [0, 0.25, 0.5, 0.75, 1].map((t, i) => { const p = at(a + (b - a) * t); return `${i ? "L" : "M"}${f(p[0])} ${f(p[1])}`; }).join("");
};

/** A fibrin mesh, with a path cut through it. */
function Fibrin() {
  const edges = useMemo(() => mesh(800, 640, 62, 23), []);
  const route = (x: number) => 430 - 190 * Math.sin((x / 800) * Math.PI * 1.15) + 40;
  const cuts = [70, 190, 318, 452, 590];
  return (
    <svg viewBox="0 0 800 640" className="w-full" role="img" aria-label="A mesh of fibrin strands with a clear path cut through it by enzymes">
      <g fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="butt">
        {edges.map((e, i) => {
          const mx = (e.x1 + e.x2) / 2, my = (e.y1 + e.y2) / 2;
          const near = Math.abs(my - route(mx)) < 46 && mx < 640;
          return near ? <g key={i}><path d={edgePath(e, 0, 0.2)} /><path d={edgePath(e, 0.8, 1)} /></g> : <path key={i} d={edgePath(e)} />;
        })}
      </g>
      <path d={`M0 ${f(route(0))}${Array.from({ length: 64 }, (_, i) => `L${(i + 1) * 10} ${f(route((i + 1) * 10))}`).join("")}`} fill="none" stroke="#F0523A" strokeWidth="4" />
      {cuts.concat(640).map((x) => <circle key={x} cx={x} cy={route(x)} r={x === 640 ? 20 : 9} fill="#F0523A" />)}
    </svg>
  );
}

function Dish({ work, name }: { work: number; name: string }) {
  const edges = useMemo(() => mesh(360, 360, 30, 41), []);
  const holes = [[180, 180, 1], [104, 128, 0.62], [256, 236, 0.7], [236, 104, 0.5], [122, 260, 0.56]];
  const id = useId();
  return (
    <figure>
      <svg viewBox="-4 -4 368 368" className="w-full" role="img" aria-label={`${name}: ${Math.round(work * 100)} percent of the mesh setting`}>
        <clipPath id={id}><circle cx="180" cy="180" r="178" /></clipPath>
        <g clipPath={`url(#${id})`} fill="none" stroke="currentColor" strokeWidth="2">
          {edges.map((e, i) => {
            const mx = (e.x1 + e.x2) / 2, my = (e.y1 + e.y2) / 2;
            return holes.some(([x, y, s]) => Math.hypot(mx - x, my - y) < 14 + work * 112 * s) ? null : <path key={i} d={edgePath(e)} />;
          })}
        </g>
        <circle cx="180" cy="180" r="178" fill="none" stroke="currentColor" strokeWidth="4" />
      </svg>
      <figcaption className="mt-3">{name}</figcaption>
    </figure>
  );
}

/** Same weight, different work. */
function FuField() {
  const [work, setWork] = useState(62);
  const id = useId();
  return (
    <div>
      <div className="grid grid-cols-2 gap-5 md:gap-8">
        <Dish work={0.1} name="Powder A" />
        <Dish work={work / 100} name="Powder B" />
      </div>
      <label htmlFor={id} className="mt-8 flex items-baseline justify-between gap-4"><span className="font-medium">Give Powder B more activity</span></label>
      <input id={id} type="range" min={10} max={100} value={work} onChange={(e) => setWork(+e.target.value)} className="text-salt" />
      <p className="small mt-2 max-w-[34rem] opacity-85">Both powders weigh the same. Only the activity changes, and that is what FU measures. This is an illustration, not a measurement.</p>
    </div>
  );
}

function Lobe({ cx, cy, face, iron }: { cx: number; cy: number; face: number; iron: boolean }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {Array.from({ length: 11 }, (_, i) => {
        const gap = iron ? 10 + i * 0.4 : 74 - i * 2.4;
        return (
          <ellipse key={i} className="lobe-ring" rx={34 + i * 14} ry={36 + i * 15.5} fill="none" stroke="#EDA65A" strokeWidth="3.4" pathLength={360}
            style={{ strokeDasharray: `${360 - gap} ${gap}`, transform: `rotate(${face + gap / 2}deg)` }} />
        );
      })}
      <circle className="iron" r="17" fill="#F0523A" style={{ transform: iron ? "translate(0px,0px)" : `translate(${Math.cos((face * Math.PI) / 180) * 262}px, ${Math.sin((face * Math.PI) / 180) * 262}px)` }} />
    </g>
  );
}

/** Two lobes, a short helix, and a cleft in each that closes on one iron atom. */
function TwoLobes() {
  const [iron, setIron] = useState(false);
  const helix = Array.from({ length: 61 }, (_, i) => `${i ? "L" : "M"}${f(372 + i * 1.95)} ${f(338 + i * 0.9 + 15 * Math.sin((i / 60) * Math.PI * 6))}`).join("");
  return (
    <div>
      <svg viewBox="0 0 860 720" className="w-full" role="img" aria-label={iron ? "Both lobes closed, each around one iron atom" : "Both lobes open, with two iron atoms outside"}>
        <Lobe cx={232} cy={300} face={-62} iron={iron} />
        <Lobe cx={628} cy={424} face={118} iron={iron} />
        <path d={helix} fill="none" stroke="#F6F2EC" strokeWidth="5" />
        <g fill="#F6F2EC" fontSize="22" className="mono">
          <text x="40" y="560">N-lobe</text><text x="740" y="180">C-lobe</text>
        </g>
      </svg>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" onClick={() => setIron(!iron)} className="btn btn-salt" aria-pressed={iron}>{iron ? "Take the iron away" : "Add iron"}</button>
        <p className="small max-w-[26rem] opacity-85" aria-live="polite">{iron ? "Closed. Each lobe holds one iron atom." : "Open. Each lobe has room for one iron atom."} Simplified drawing.</p>
      </div>
    </div>
  );
}

function MilkBars() {
  const rows = [{ name: "Cow’s colostrum", from: 2, to: 5, text: "2 to 5 mg" }, { name: "Cow’s milk", from: 0.1, to: 0.3, text: "0.1 to 0.3 mg" }];
  return (
    <div>
      <p className="font-medium">Lactoferrin in one millilitre</p>
      <div className="mt-6 space-y-8">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex items-baseline justify-between"><span>{r.name}</span><span className="mono">{r.text}</span></div>
            <div className="relative mt-2 h-16 border-b-2 border-l-2 border-night">
              <div className="absolute inset-y-0 left-0 bg-amber" style={{ width: `${r.from * 20}%` }} />
              <div className="absolute inset-y-0" style={{ left: `${r.from * 20}%`, width: `${(r.to - r.from) * 20}%`, background: "repeating-linear-gradient(90deg,#EDA65A 0 4px,transparent 4px 9px)" }} />
            </div>
          </div>
        ))}
      </div>
      <p className="small mt-4 opacity-80">Solid shows the lower figure, striped the range. From one 2023 review.</p>
    </div>
  );
}

/** Acidity along the bottom. The line stays up for as long as the protein keeps its iron. */
function IronGrip() {
  const x = (ph: number) => 60 + ((7.4 - ph) / (7.4 - 2.6)) * 700;
  const fall = (from: number, to: number, y: number) => `M${x(7.4)} ${y}H${x(from)}C${x((from + to) / 2)} ${y} ${x((from + to) / 2)} 400 ${x(to)} 400`;
  return (
    <div>
      <svg viewBox="0 0 800 500" className="w-full" role="img" aria-label="As acidity rises, transferrin lets go of iron first. Lactoferrin holds on for longer.">
        <path d={fall(6.1, 5, 210)} fill="none" stroke="#15171C" strokeWidth="5" strokeDasharray="3 11" />
        <path d={fall(4, 2.9, 110)} fill="none" stroke="#C98437" strokeWidth="14" />
        <path d="M60 402H760" stroke="#15171C" strokeWidth="2.5" />
        <g fill="#15171C" fontSize="25">
          <text x="60" y="78" fontWeight="600">Lactoferrin holds on</text>
          <text x="60" y="190">Transferrin lets go sooner</text>
          <text x="60" y="445">Neutral</text><text x="760" y="445" textAnchor="end">More acidic</text>
        </g>
      </svg>
      <p className="small mt-2 opacity-80">A sketch of the order, not a plot of data.</p>
    </div>
  );
}

export function Figure({ id, ground = "transparent" }: { id: FigureId; ground?: string }) {
  const C = { "natto-threads": NattoThreads, fibrin: Fibrin, "fu-field": FuField, "two-lobes": TwoLobes, "milk-bars": MilkBars, "iron-grip": IronGrip }[id];
  return <div style={{ "--figure-ground": ground } as React.CSSProperties}><C /></div>;
}
