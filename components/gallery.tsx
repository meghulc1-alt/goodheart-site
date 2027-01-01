"use client";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products/index.ts";
import { CONCEPT } from "@/lib/pictures.ts";
import { Carton } from "./carton";

type View = { name: string; thumb: string; note: string } & ({ turn: number } | { pictures: { src: string; alt: string }[]; fill?: boolean });

const views = (p: Product): View[] => {
  const c = p.code.toLowerCase();
  const sides: View[] = [
    { name: "Front", thumb: `/packs/${c}-front.webp`, turn: -24, note: "Pack design concept. Drag to turn it." },
    { name: "Side", thumb: `/packs/${c}-side.webp`, turn: -82, note: "Pack design concept. Drag to turn it." },
    { name: "Back", thumb: `/packs/${c}-back.webp`, turn: -180, note: "Pack design concept. XXXXX marks a detail still to be confirmed." },
  ];
  const label: View = { name: "Label", thumb: `/packs/faces/${c}-info.webp`, note: "The printed panel, laid flat. XXXXX marks a detail still to be confirmed.", pictures: [
    { src: `/packs/faces/${c}-info.webp`, alt: `${p.fullName} side panel: how to take it, ingredients, allergens, storage, marketed by, customer care and licence number, with XXXXX where a detail isn’t confirmed` },
    { src: `/packs/faces/${c}-back.webp`, alt: `${p.fullName} back panel: amounts per serving, safety note and batch details, with XXXXX where a detail isn’t confirmed` },
  ] };
  return p.slug === "natto"
    ? [...sides, label, { name: "Sachets", thumb: "/product/stick-cocoa.webp", note: `${CONCEPT} Front of both flavours, and the back.`, pictures: [
        { src: "/product/stick-cocoa.webp", alt: "Real Cocoa sachet, front: black, with Longwave, Natto, Nattokinase 10,000 FU" },
        { src: "/product/stick-orange.webp", alt: "Natural Orange sachet, front: white, with Longwave, Natto, Nattokinase 10,000 FU" },
        { src: "/product/stick-orange-back.webp", alt: "Natural Orange sachet, back: how to take it, the blood thinner warning, allergens, and batch details marked XXXXX" },
      ] }]
    : [...sides, label,
        { name: "Softgels", thumb: "/product/macro.webp", fill: true, note: "Computer-made. The final softgel may look different.", pictures: [{ src: "/product/macro.webp", alt: "Five amber softgels up close, with the fine seam along each one" }] }];
};

/** The product, from every side. Front, side and back are one carton you can turn by hand. Nothing is ever cropped. */
export function Gallery({ p }: { p: Product }) {
  const [at, setAt] = useState(0);
  const all = views(p), v = all[at];
  const turn = "turn" in v ? v.turn : null;
  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <div className="relative aspect-[1/1.08] overflow-hidden lg:aspect-auto lg:h-[min(calc(100svh-14rem),50rem)] lg:min-h-[32rem]" style={{ background: p.colour.stage }}>
        <div inert={turn === null} className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${turn === null ? "opacity-0" : ""}`}>
          <div className="w-[60%] lg:w-[min(64%,calc((min(100svh-14rem,50rem))*0.6))]"><Carton p={p} turn={turn ?? -24} sway={at === 0 ? 4 : 0} intro={-50} drag priority label={`${p.fullName} carton, ${v.name.toLowerCase()} view. Pack design concept.`} /></div>
        </div>
        {all.map((x, i) => "pictures" in x && (
          <div key={x.name} inert={i !== at} className={`absolute inset-0 flex items-center justify-center gap-[3%] transition-[opacity,scale] duration-500 ${x.fill ? "" : "px-[7%] py-[6%]"} ${i === at ? "" : "pointer-events-none scale-[0.985] opacity-0"}`}>
            {x.pictures.map((s) => <div key={s.src} className={`relative h-full ${x.fill ? "w-full" : "flex-1"}`}><Image src={s.src} alt={s.alt} fill quality={90} loading="lazy" sizes={x.fill ? "(min-width: 64rem) 56vw, 100vw" : "(min-width: 64rem) 26vw, 46vw"} className={x.fill ? "object-cover object-[50%_42%]" : "object-contain"} /></div>)}
          </div>
        ))}
      </div>
      <div className="mt-3 max-md:px-[clamp(1.25rem,4.2vw,4rem)]">
        <div role="group" aria-label="Views of the product" className="grid grid-cols-5 gap-2">
          {all.map((x, i) => (
            <button key={x.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="group text-left">
              <span className="relative block aspect-square outline-offset-0 outline-ink group-aria-pressed:outline-2" style={{ background: p.colour.stage }}><Image src={x.thumb} alt="" fill sizes="8rem" className={"pictures" in x && x.fill ? "object-cover object-[50%_38%]" : "object-contain p-[12%]"} /></span>
              <span className="small mt-1.5 block text-ink/75 group-aria-pressed:font-medium group-aria-pressed:text-ink">{x.name}</span>
            </button>
          ))}
        </div>
        <p className="note mt-2" aria-live="polite">{v.note}</p>
      </div>
    </div>
  );
}

/** The front of the pack, whole, with one part of it held up close. */
export function LabelReader({ p }: { p: Product }) {
  // x, y and width on the 1000 by 1860 artwork. The window is always 8 by 5.
  const parts: { title: string; text: string; at: [number, number, number] }[] = [
    { title: "What it is, and how much", text: `${p.ingredient}, ${p.strength.value}. The amount is on the front, in the unit researchers use.`, at: [40, 1534, 470] },
    { title: "Who should stop and ask", text: p.readFirst, at: [572, 1566, 400] },
    { title: "Whose it is", text: `Every product has its own number. ${p.code} will never be used for anything else.`, at: [40, 30, 920] },
  ];
  const [on, setOn] = useState(0);
  const [x, y, w] = parts[on].at, h = (w * 5) / 8, ease = "transition-all duration-700 ease-(--ease-long)";
  const src = `/packs/label/${p.code.toLowerCase()}.webp`;
  return (
    <section aria-labelledby="label" className="wrap grid items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 py-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-[0.62fr_1.5fr]">
      <div className="relative mx-auto aspect-[1000/1860] w-full max-w-[21rem] max-lg:max-w-[13rem]">
        <Image src={src} alt={`The whole front panel of ${p.fullName}`} fill quality={85} sizes="21rem" className="object-contain" />
        <span aria-hidden="true" className={`absolute border-2 border-ivory shadow-[0_0_0_1.5px_var(--color-ink)] ${ease}`} style={{ left: `${x / 10}%`, top: `${y / 18.6}%`, width: `${w / 10}%`, height: `${h / 18.6}%` }} />
      </div>
      <div>
        <h2 id="label" className="d2">The front of the pack, up close</h2>
        <div className="relative mt-8 aspect-[8/5] max-w-[46rem] overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" loading="lazy" decoding="async" width={2000} height={3720} className={`absolute max-w-none ${ease}`} style={{ width: `${100000 / w}%`, height: "auto", left: `${(-100 * x) / w}%`, top: `${(-100 * y) / h}%` }} />
        </div>
        <div role="group" aria-label="Parts of the label" className="rows mt-6 max-w-[46rem]">
          {parts.map((q, i) => <button key={q.title} type="button" aria-pressed={i === on} onClick={() => setOn(i)} className="group grid w-full gap-x-8 gap-y-1 py-4 text-left sm:grid-cols-[14rem_1fr]"><span className="font-medium decoration-1 underline-offset-4 group-hover:underline group-aria-pressed:underline">{q.title}</span><span className="text-ink/85">{q.text}</span></button>)}
        </div>
      </div>
    </section>
  );
}
