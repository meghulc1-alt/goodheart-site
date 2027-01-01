import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { hasOptions, type Product } from "@/lib/products/index.ts";
import { CONCEPT } from "@/lib/pictures.ts";
import { AddToCart } from "./cart";
import { Drop, OpenBox } from "./scenes";
import { Price } from "./ui";

function Actions({ p }: { p: Product }) {
  return <div className="flex flex-wrap items-center gap-3"><Link href={`/products/${p.slug}`} className="btn btn-ink">Explore {p.name}</Link><AddToCart slug={p.slug} name={p.fullName} options={hasOptions(p)} quiet /></div>;
}

/** Natto. The carton from the opening lands here, and five sachets are laid beside it. */
export function NattoStory({ p }: { p: Product }) {
  const facts: [string, ReactNode][] = [["Inside", "Nattokinase, from fermented soybeans"], ["Each sachet", p.strength.value?.replace(/ per .*/, "")], ["Evidence", p.evidence.headline], ["Read first", p.readFirst], ["Price", <Price key="p" p={p} />]];
  return (
    <section id="natto" aria-labelledby="natto-t" className="first overflow-clip bg-mist">
      <div className="first-in grid items-center gap-y-4 pt-10 max-lg:pb-16 lg:grid-cols-[1.55fr_1fr] lg:py-10 min-[92rem]:mx-auto min-[92rem]:max-w-[100rem]">
        <OpenBox sizes="(min-width: 64rem) 60vw, 100vw" className="first-box max-lg:-mx-[7%]" />
        <div className="px-[clamp(1.25rem,4.2vw,4rem)] lg:pl-0">
          <h2 id="natto-t" className="d1 come" style={{ "--i": 0 } as React.CSSProperties}>{p.name}</h2>
          <p className="lead come mt-5 max-w-[28rem]" style={{ "--i": 1 } as React.CSSProperties}>One enzyme from a very old breakfast, in a sachet you stir into water.</p>
          <dl className="rows mt-8 mb-8">{facts.map(([k, v], i) => <div key={k} className="come grid grid-cols-[7.5rem_1fr] gap-4 py-3" style={{ "--i": 2 + i } as React.CSSProperties}><dt className="font-medium">{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="come" style={{ "--i": 7 } as React.CSSProperties}><Actions p={p} /></div>
        </div>
      </div>
    </section>
  );
}

/** Each flavour laid out flat, so you can read it. They slide in from the side they were cut from. */
export function Flavours({ p }: { p: Product }) {
  return (
    <section aria-label="The two flavours" className="overflow-clip bg-mist">
      <div className="wrap pt-[clamp(1.5rem,4vw,4rem)] pb-[clamp(4rem,8vw,8rem)]">
        <ul className="grid gap-y-10 md:gap-y-4">
          {p.flavours.map((f, i) => (
            <li key={f.id} className={`grid items-center gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-3 ${i ? "md:grid-cols-[1fr_2.5fr]" : "md:grid-cols-[2.5fr_1fr]"}`}>
              <div className={`${i ? "slide-right md:order-2" : "slide-left"} relative -mx-[2%]`} style={{ aspectRatio: 3.05 }}><Image src={`/product/wide-${f.id}.webp`} alt={`A ${f.name} sachet, lying across. It reads Longwave, Natto, Nattokinase 10,000 FU, ${f.name}.`} fill quality={88} sizes="(min-width: 48rem) 68vw, 96vw" className="object-contain" /></div>
              <div className={`up ${i ? "md:text-right" : ""}`}><h3 className="d3">{f.name}</h3><p className="mt-1.5">{f.note}</p></div>
            </li>
          ))}
        </ul>
        <p className="note mt-10">{CONCEPT} The label details marked XXXXX are still to be confirmed.</p>
      </div>
    </section>
  );
}

/** Lactoferrin. One picture, the full width of the screen, and one number. */
export function LactoStory({ p }: { p: Product }) {
  return (
    <section id="lactoferrin" aria-labelledby="lacto-t" className="overflow-clip bg-white">
      <div className="wrap grid items-end gap-x-[clamp(2rem,5vw,5rem)] gap-y-7 pt-[clamp(4rem,8vw,8rem)] pb-[clamp(2.5rem,4vw,4rem)] lg:grid-cols-[1.5fr_1fr]">
        <h2 id="lacto-t" className="dx up">{p.name}</h2>
        <p className="lead max-w-[28rem] lg:pb-4">Your own body makes a version of this protein. Ours comes from cow’s milk, and it has one unusual habit: it holds on to iron, tightly.</p>
      </div>
      <Drop className="aperture aspect-[4/3] md:aspect-[1680/946]" />
      <div className="wrap grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-[clamp(2.5rem,4.5vw,4.5rem)] pb-[clamp(4rem,8vw,8rem)] md:grid-cols-[1.15fr_1fr] lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="md:row-span-2 lg:row-span-1"><p className="d0 up">1,000 mg</p><p className="lead mt-3">in one softgel, once a day.</p></div>
        <div className="space-y-6"><div><p className="font-medium">Read first</p><p className="mt-1">{p.readFirst}</p></div><div><p className="font-medium">Evidence</p><p className="mt-1">{p.evidence.headline}</p></div></div>
        <div><p className="d3 mb-6"><Price p={p} /></p><Actions p={p} /><p className="note mt-6">Computer-made picture. The final softgel may look different.</p></div>
      </div>
    </section>
  );
}

/** The close. Both packs turned to the side that carries the line, with what comes out of them. */
export function Close() {
  return (
    <section aria-labelledby="close" className="part bg-[#050505] text-ivory">
      <div className="relative min-[110rem]:mx-auto min-[110rem]:max-w-[110rem]">
        <div className="wrap relative z-10 pt-[clamp(4rem,8vw,8rem)] lg:absolute lg:inset-x-0 lg:top-0">
          <h2 id="close" className="d0 up lg:max-w-[6ch]">Turn the pack round.</h2>
          <p className="lead mt-6 max-w-[24rem]">There’s a line on the side of every one. Start with the label, and take as long as you like.</p>
          <p className="mt-8"><Link href="/shop" className="btn btn-ivory">See the range</Link></p>
        </div>
        <div className="closing relative aspect-[3/2] lg:aspect-[2400/1350]"><Image src="/product/close.webp" alt="Both Longwave cartons seen from the side, with the words Go the distance on each. Two Natto sachets and four softgels lie in front." fill quality={88} sizes="(min-width: 64rem) 100vw, 120vw" className="object-cover object-right" /></div>
      </div>
    </section>
  );
}
