import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KnownList, StudyList } from "@/components/evidence";
import { Figure } from "@/components/figures";
import { BuyBox, Gallery, StickyBuy } from "@/components/product";
import { Documents } from "@/components/standard";
import { Crumbs, FactText } from "@/components/ui";
import { Wave } from "@/components/wave";
import { getProduct, packImage, products, type Chapter, type Fact } from "@/lib/products/index.ts";
import { getStudy } from "@/lib/science.ts";
import { site } from "@/lib/site.ts";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProduct((await params).slug)!;
  return { title: p.fullName, description: `${p.summary} ${p.readFirst}` };
}

export default async function ProductPage({ params }: P) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  const nav: [string, string][] = [
    ...p.chapters.map((c): [string, string] => [c.nav, c.id]),
    ["Evidence", "evidence"], ["Formula", "formula"], ["How to use", "use"], ["Safety", "safety"], ["Questions", "questions"],
  ];
  const specs: [string, Fact | string][] = [
    ["Product code", p.code], ["Main ingredient", p.ingredient], ["Source", p.source], ["Strength", p.strength], ["Format", p.format],
    ["Pack size", p.packSize], ["Serving size", p.serving], ["Allergens", `Contains ${p.contains.join(", ").toLowerCase()}`],
    ["Shelf life", p.shelfLife], ["Country of origin", p.origin], ["Made by", p.manufacturer], ["Marketed by", site.company.legalName], ["FSSAI licence", p.licence],
  ];
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.fullName, sku: p.code, description: p.summary,
    brand: { "@type": "Brand", name: "Longwave Health" }, image: `${site.url}${packImage(p, "front")}`,
    ...(p.pricePaise.value !== null && { offers: { "@type": "Offer", priceCurrency: "INR", price: p.pricePaise.value / 100, availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } }),
  };

  return (
    <>
      <div data-head="salt" className="grid lg:grid-cols-[1.15fr_1fr]">
        <Gallery p={p} />
        <div className="px-[clamp(1.25rem,4.2vw,4rem)] pt-7 pb-12 lg:max-w-[46rem]">
          <Crumbs trail={[["Shop", "/shop"], [p.fullName]]} />
          <div className="mt-8 flex items-start justify-between gap-5">
            <h1 className="text-[clamp(2.6rem,4.6vw,4.5rem)] leading-[0.95]">Longwave<br />{p.name}</h1>
            <span className="mono pt-1 whitespace-nowrap">{p.code}</span>
          </div>
          <p className="lead mt-5">{p.summary}</p>
          <p className="mt-6 border-2 border-night px-5 py-4"><strong className="font-semibold">Read first.</strong> {p.readFirst} <a href="#safety" className="link">Full safety notes</a></p>
          <div className="mt-6"><BuyBox p={p} /></div>
          <StickyBuy p={p} />
        </div>
      </div>

      <nav aria-label={`${p.fullName} page`} className="sticky top-[4.5rem] z-20 border-y-[1.5px] border-night bg-salt">
        <ul className="scroller wrap flex gap-7">
          {nav.map(([n, id]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="flex min-h-12 items-center font-medium tracking-tight underline-offset-8 hover:underline">{n}</a></li>)}
        </ul>
      </nav>

      <section className="band">
        <div className="wrap grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <p className="d2 max-w-[13ch]">{p.slug === "natto" ? "One enzyme, named for its breakfast" : p.slug === "lactoferrin" ? "One protein, from ordinary milk" : p.summary}</p>
          <div className="space-y-5 self-end">{p.description.map((d) => <p key={d} className="lead max-w-[34rem]">{d}</p>)}</div>
        </div>
      </section>

      {p.chapters.map((c) => <ChapterBlock key={c.id} c={c} ground={p.colour.ground} line={p.colour.line} waves={p.waves} />)}

      <section id="evidence" className="band">
        <div className="wrap">
          <h2 className="d2 max-w-[14ch]">{p.evidence.headline}</h2>
          <p className="lead mt-6 max-w-[38rem]">These studies looked at {p.ingredient.toLowerCase()}, the ingredient. None of them tested {p.fullName}, the finished product.</p>
          <div className="mt-14"><KnownList evidence={p.evidence} /></div>
          <h3 id="references" className="d3 mt-20 mb-6">The studies</h3>
          <StudyList ids={p.evidence.studies} />
          <p className="mt-6"><Link href="/science#grading" className="link font-medium">How we grade evidence</Link></p>
        </div>
      </section>

      <section id="formula" className="band bg-sand">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <h2 className="d2">What’s in it</h2>
            <dl className="mt-8 space-y-6">
              <div><dt className="font-semibold">Main ingredient</dt><dd className="lead mt-1">{p.ingredient}, from {p.source.toLowerCase()}. <FactText fact={p.strength} named /></dd></div>
              <div><dt className="font-semibold">Everything else</dt><dd className="mt-1"><FactText fact={p.otherIngredients} /></dd></div>
              <div><dt className="font-semibold">Nutrition</dt><dd className="mt-1"><FactText fact={p.nutrition} /></dd></div>
            </dl>
            <div className="relative mt-10 aspect-[100/186] max-w-[26rem]">
              <Image src={packImage(p, "back-flat")} alt={`Back of the ${p.fullName} carton, with placeholders for details still to be confirmed`} fill quality={85} sizes="(min-width:64rem) 26rem, 90vw" className="object-contain" />
            </div>
            <p className="small mt-3">Back of pack, design concept</p>
          </div>
          <div>
            <h3 className="d3 mb-6">Specifications</h3>
            <dl className="rows">{specs.map(([k, v]) => <div key={k} className="grid gap-x-6 py-3.5 sm:grid-cols-[11rem_1fr]"><dt className="font-medium">{k}</dt><dd>{typeof v === "string" ? v : <FactText fact={v} />}</dd></div>)}</dl>
            <h3 className="d3 mt-16 mb-3">Quality</h3>
            <p className="mb-6 max-w-[36rem]">We’ll only say this product is tested when there is a report you can open.</p>
            <Documents only={p.slug} />
          </div>
        </div>
      </section>

      <section id="use" className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2 className="d2">How to use it</h2>
          <dl className="rows">
            <div className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">How much</dt><dd><FactText fact={p.directions} /></dd></div>
            <div className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">Keep it</dt><dd><FactText fact={p.storage} /></dd></div>
            <div className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">Missed a day?</dt><dd>Carry on the next day as normal. Don’t double up.</dd></div>
            <div className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">Alongside</dt><dd>Food, sleep and movement do most of the work. A supplement doesn’t replace a varied diet.</dd></div>
          </dl>
        </div>
      </section>

      <section id="safety" className="band bg-night text-salt">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div><h2 className="d2">Read this before you buy</h2><p className="lead mt-6 max-w-[26rem]">{p.readFirst}</p></div>
          <ul className="rows">{p.warnings.map((w) => <li key={w} className="py-4">{w}</li>)}<li className="py-4">Do not exceed the recommended daily usage. Keep out of reach of children. Not for medicinal use.</li></ul>
        </div>
      </section>

      <section id="questions" className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2 className="d2">Questions</h2>
          <div className="rows">{p.faqs.map((f) => <details key={f.q} className="acc"><summary><span className="text-xl font-medium tracking-tight">{f.q}</span></summary><p className="max-w-[38rem] pb-6">{f.a}</p></details>)}</div>
        </div>
      </section>

      <section id="buy" className="relative overflow-hidden" style={{ background: p.colour.ground }}>
        <div className="absolute inset-0"><Wave waves={p.waves * 1.5} color={p.colour.line} lines={20} swing={0.1} /></div>
        <div className="wrap relative grid items-end gap-8 pt-14 lg:grid-cols-2">
          <div className="relative order-2 h-[26rem] lg:order-1 lg:h-[40rem]"><Image src={packImage(p, "hero")} alt="" fill quality={85} sizes="50vw" className="object-contain object-bottom" /></div>
          <div className="order-1 bg-salt p-6 md:p-10 lg:order-2 lg:mb-14"><BuyBox p={p} heading /></div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="wrap py-16">
          <h2 className="d3">Also from Longwave</h2>
          <ul className="rows mt-6">{others.map((o) => <li key={o.slug}><Link href={`/products/${o.slug}`} className="group grid items-baseline gap-x-8 gap-y-1 py-5 md:grid-cols-[1fr_1.4fr_5rem]"><span className="text-xl font-medium tracking-tight underline-offset-4 group-hover:underline">{o.fullName}</span><span>{o.summary}</span><span className="mono md:text-right">{o.code}</span></Link></li>)}</ul>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

function ChapterBlock({ c, ground, line, waves }: { c: Chapter; ground: string; line: string; waves: number }) {
  const night = c.tone === "night";
  const bg = night ? "#15171C" : c.tone === "ground" ? ground : "#F6F2EC";
  const sources = (c.sources ?? []).map(getStudy).filter((s) => !!s);
  return (
    <section id={c.id} className={`relative overflow-hidden ${night ? "text-salt" : ""}`} style={{ background: bg }}>
      {!c.figure && <div className="absolute inset-x-0 bottom-0 h-56 lg:inset-y-0 lg:left-auto lg:h-auto lg:w-1/2"><Wave waves={waves * 0.6} color={line} lines={24} swing={0.14} weight={2.5} /></div>}
      <div className={`wrap band relative grid items-center gap-12 lg:gap-20 ${c.figure ? "lg:grid-cols-2" : "max-lg:pb-72"}`}>
        <div className={c.figure ? "" : "max-w-[40rem] lg:py-10"}>
          <h2 className="d2 max-w-[11ch]">{c.title}</h2>
          <div className="mt-8 space-y-5">{c.body.map((b) => <p key={b} className="lead max-w-[34rem]">{b}</p>)}</div>
          {sources.length > 0 && <p className="small mt-7">Source: {sources.map((s) => <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="link">{s.short}</a>)}</p>}
        </div>
        {c.figure && <div className="mx-auto w-full max-w-[42rem]"><Figure id={c.figure} ground={bg} /></div>}
      </div>
    </section>
  );
}
