import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KnownList, StudyList } from "@/components/evidence";
import { Figure } from "@/components/figures";
import { BuyBox, Gallery, StickyBuy } from "@/components/product";
import { Documents } from "@/components/standard";
import { Crumbs, Faqs, FactText } from "@/components/ui";
import { rupees } from "@/lib/cart.ts";
import { fromPrice, getProduct, packImage, products, type Chapter, type Fact } from "@/lib/products/index.ts";
import { getStudy } from "@/lib/science.ts";
import { site } from "@/lib/site.ts";

const lines: Record<string, string> = { natto: "One enzyme, named for its breakfast", lactoferrin: "One protein, from ordinary milk" };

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
    ["Evidence", "evidence"], ["Formulation", "formula"], ["How to use", "use"], ["Safety", "safety"], ["Questions", "questions"],
  ];
  const specs: [string, Fact | string][] = [
    ["Product code", p.code], ["Main ingredient", p.ingredient], ["Source", p.source], ["Strength", p.strength], ["Format", p.format],
    ["Pack sizes", p.packs.map((x) => x.label).join(", ")], ...(p.flavours.length ? [["Flavours", p.flavours.map((f) => f.name).join(", ")] as [string, string]] : []), ["MRP, all taxes included", p.packs.map((x) => `${x.label}: ${rupees(x.mrpPaise)}`).join(", ")], ["Serving size", p.serving], ["Allergens", `Contains ${p.contains.join(", ").toLowerCase()}`],
    ["Shelf life", p.shelfLife], ["Country of origin", p.origin], ["Made by", p.manufacturer], ["Marketed by", site.company.legalName], ["FSSAI licence", p.licence],
  ];
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.fullName, sku: p.code, description: p.summary,
    brand: { "@type": "Brand", name: "Longwave Health" }, image: `${site.url}${packImage(p, "front")}`,
    offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: fromPrice(p) / 100, highPrice: Math.max(...p.packs.map((x) => x.pricePaise)) / 100, offerCount: p.packs.length * Math.max(1, p.flavours.length), availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" },
  };

  return (
    <>
      <div className="wrap pt-6 pb-5"><Crumbs trail={[["Shop", "/shop"], [p.fullName]]} /></div>
      <div className="grid gap-12 md:px-[clamp(1.25rem,4.2vw,4rem)] lg:grid-cols-[1.35fr_1fr] lg:gap-[clamp(3rem,6vw,6rem)] min-[92rem]:mx-auto min-[92rem]:max-w-[92rem]">
        <Gallery p={p} />
        <div className="max-md:px-[clamp(1.25rem,4.2vw,4rem)]">
          <div className="lg:sticky lg:top-24">
            <h1 className="d1 text-[clamp(2.9rem,4.5vw,4.6rem)]"><span className="block">Longwave</span>{p.name}</h1>
            <p className="lead mt-6 max-w-[26rem]">{p.summary}</p>
            <div id="choose" className="mt-9"><BuyBox p={p} /></div>
            <p className="small mt-8 border-t border-night/15 pt-6"><strong className="font-medium">Read first.</strong> {p.readFirst} <a href="#safety" className="link">Full safety notes</a></p>
            <StickyBuy p={p} />
          </div>
        </div>
      </div>

      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <p className="d2 max-w-[13ch]">{lines[p.slug] ?? p.summary}</p>
          <div className="space-y-5 self-end">{p.description.map((d) => <p key={d} className="lead max-w-[32rem]">{d}</p>)}</div>
        </div>
      </section>

      <div className="reveal relative aspect-[5/4] sm:aspect-[16/9] lg:aspect-auto lg:h-[min(50vw,48rem)]"><Image src={packImage(p, "still")} alt="" fill quality={85} sizes="100vw" className="object-cover object-[78%_50%] lg:object-center" /></div>

      <nav aria-label={`${p.fullName} page`} className="sticky top-[4.75rem] z-20 border-y border-night/15 bg-salt">
        <ul className="scroller wrap flex gap-8">
          {nav.map(([n, id]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="small flex min-h-13 items-center underline-offset-8 hover:underline">{n}</a></li>)}
        </ul>
      </nav>

      {p.chapters.map((c, i) => <ChapterBlock key={c.id} c={c} first={i === 0} flip={i % 2 === 0} />)}

      <section id="evidence" className="bg-sand">
        <div className="wrap band">
          <h2 className="d2 max-w-[14ch]">{p.evidence.headline}</h2>
          <p className="lead mt-8 max-w-[36rem]">These studies looked at {p.ingredient.toLowerCase()}, the ingredient. None of them tested {p.fullName}, the finished product.</p>
          <div className="mt-20"><KnownList evidence={p.evidence} /></div>
          <h3 id="references" className="d2 mt-28 mb-10">The studies</h3>
          <StudyList ids={p.evidence.studies} />
          <p className="mt-8"><Link href="/science#grading" className="link">How we grade evidence</Link></p>
        </div>
      </section>

      <section id="formula" className="band">
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.35fr] lg:gap-[clamp(4rem,9vw,9rem)]">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <div className="relative aspect-[100/186] max-w-[24rem]">
              <Image src={packImage(p, "back-flat")} alt={`Back of the ${p.fullName} carton, with placeholders for details still to be confirmed`} fill quality={85} sizes="(min-width:64rem) 24rem, 90vw" className="object-contain" />
            </div>
            <p className="note mt-4">Back of pack, design concept</p>
          </div>
          <div>
            <h2 className="d2">What’s in it</h2>
            <p className="lead mt-8 max-w-[32rem]">{p.ingredient}, from {p.source.toLowerCase()}. {p.strength.value}.</p>
            <dl className="rows mt-10">
              <Row k="Full ingredients"><FactText fact={p.otherIngredients} /></Row>
              <Row k="Nutrition"><FactText fact={p.nutrition} /></Row>
              {specs.map(([k, v]) => <Row key={k} k={k}>{typeof v === "string" ? v : <FactText fact={v} />}</Row>)}
            </dl>
            <h3 className="d3 mt-24">Quality and testing</h3>
            <p className="mt-4 mb-10 max-w-[32rem] text-night/75">We’ll only say this product is tested when there is a report you can open.</p>
            <Documents only={p.slug} />
          </div>
        </div>
      </section>

      <section id="use" className="border-t border-night/15">
        <div className="wrap band grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-[clamp(4rem,9vw,9rem)]">
          <h2 className="d2">How to use it</h2>
          <dl className="rows">
            <Row k="How much"><FactText fact={p.directions} /></Row>
            <Row k="Keep it"><FactText fact={p.storage} /></Row>
            <Row k="Missed a day?">Carry on the next day as normal. Don’t double up.</Row>
            <Row k="Alongside">Food, sleep and movement do most of the work. A supplement doesn’t replace a varied diet.</Row>
          </dl>
        </div>
      </section>

      <section id="safety" className="bg-night text-salt">
        <div className="wrap band grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-[clamp(4rem,9vw,9rem)]">
          <div><h2 className="d2 max-w-[9ch]">Read this before you buy</h2><p className="mt-8 max-w-[24rem] text-lg text-salt/80">{p.readFirst}</p></div>
          <ul className="[&>li]:border-t [&>li]:border-salt/20 [&>li]:py-5">{p.warnings.map((w) => <li key={w}>{w}</li>)}<li>Do not exceed the recommended daily usage. Keep out of reach of children. Not for medicinal use.</li></ul>
        </div>
      </section>

      <section id="questions" className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-[clamp(4rem,9vw,9rem)]"><h2 className="d2">Questions</h2><Faqs items={p.faqs} /></div>
      </section>

      <section id="buy" className="bg-sand">
        <div className="grid items-stretch lg:grid-cols-2">
          <div className="reveal relative aspect-[4/5] lg:aspect-auto lg:min-h-[48rem]" style={{ background: p.colour.ground }}><Image src={packImage(p, "hero")} alt="" fill quality={85} sizes="(min-width:64rem) 50vw, 100vw" className="object-contain object-bottom px-[9%] pt-[10%] pb-[8%]" /></div>
          <div className="self-center px-[clamp(1.25rem,4.2vw,4rem)] py-20"><div className="max-w-[30rem]"><BuyBox p={p} heading /></div></div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="wrap py-24">
          <h2 className="d3">Also from Longwave</h2>
          <ul className="rows mt-8">{others.map((o) => <li key={o.slug}><Link href={`/products/${o.slug}`} className="group grid items-baseline gap-x-8 gap-y-1 py-7 md:grid-cols-2"><span className="q underline-offset-4 group-hover:underline group-hover:decoration-1">{o.fullName}</span><span className="text-night/75">{o.summary}</span></Link></li>)}</ul>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return <div className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-medium">{k}</dt><dd>{children}</dd></div>;
}

/** Words beside a drawing where one helps, or a heading beside its words where it doesn't. */
function ChapterBlock({ c, first, flip }: { c: Chapter; first: boolean; flip: boolean }) {
  const sources = (c.sources ?? []).map(getStudy).filter((s) => !!s);
  const words = (
    <div className="space-y-5">
      {c.body.map((b) => <p key={b} className="lead max-w-[32rem]">{b}</p>)}
      {sources.length > 0 && <p className="note pt-2">Source: {sources.map((s) => <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="link">{s.short}</a>)}</p>}
    </div>
  );
  return (
    <section id={c.id} className={first ? "" : "border-t border-night/15"}>
      <div className={`wrap band grid gap-12 lg:grid-cols-2 lg:gap-[clamp(4rem,9vw,9rem)] ${c.figure ? "items-center" : ""}`}>
        {c.figure ? <><div className={flip ? "lg:order-2" : ""}><h2 className="d2 max-w-[13ch]">{c.title}</h2><div className="mt-9">{words}</div></div><div className="mx-auto w-full max-w-[38rem]"><Figure id={c.figure} /></div></> : <><h2 className="d2 max-w-[13ch]">{c.title}</h2>{words}</>}
      </div>
    </section>
  );
}
