import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KnownList, StudyList } from "@/components/evidence";
import { Figure } from "@/components/figures";
import { Stage } from "@/components/arch";
import { Carton } from "@/components/carton";
import { BuyBox, Gallery, StickyBuy } from "@/components/product";
import { Documents } from "@/components/standard";
import { Tabs } from "@/components/tabs";
import { Crumbs, Faqs, FactText } from "@/components/ui";
import { scenes } from "@/lib/photos.ts";
import { rupees } from "@/lib/cart.ts";
import { fromPrice, getProduct, packImage, products, type Chapter, type Fact } from "@/lib/products/index.ts";
import { getStudy } from "@/lib/science.ts";
import { site } from "@/lib/site.ts";

/** What is in the box, and the front of the label up close. Made from the real pack artwork. */
const looks = { natto: [scenes.sachets, scenes.labelNatto], lactoferrin: [scenes.softgels, scenes.labelLacto] } as Record<string, { src: string; alt: string }[]>;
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
  const specs: [string, Fact | string][] = [
    ["Product code", p.code], ["Main ingredient", p.ingredient], ["Source", p.source], ["Strength", p.strength], ["Format", p.format],
    ["Pack sizes", p.packs.map((x) => x.label).join(", ")], ...(p.flavours.length ? [["Flavours", p.flavours.map((f) => f.name).join(", ")] as [string, string]] : []), ["MRP, all taxes included", p.packs.map((x) => `${x.label}: ${rupees(x.mrpPaise)}`).join(", ")], ["Serving size", p.serving], ["Allergens", `Contains ${p.contains.join(", ").toLowerCase()}`],
    ["Shelf life", p.shelfLife], ["Country of origin", p.origin], ["Made by", p.manufacturer], ["Marketed by", site.company.legalName], ["FSSAI licence", p.licence],
  ];
  const known = specs.filter(([, v]) => typeof v === "string" || v.value !== null);
  const waiting = [...(p.nutrition.value === null ? [p.nutrition.pending] : []), ...specs.flatMap(([, v]) => (typeof v !== "string" && v.value === null ? [v.pending] : []))].map((t, i) => (i ? t.replace(/^[A-Z](?![A-Z])/, (c) => c.toLowerCase()) : t));
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.fullName, sku: p.code, description: p.summary,
    brand: { "@type": "Brand", name: "Longwave Health" }, image: `${site.url}${packImage(p, "front")}`,
    offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: fromPrice(p) / 100, highPrice: Math.max(...p.packs.map((x) => x.pricePaise)) / 100, offerCount: p.packs.length * Math.max(1, p.flavours.length), availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" },
  };

  return (
    <>
      <div className="wrap pt-6 pb-5"><Crumbs trail={[["Shop", "/shop"], [p.fullName]]} /></div>
      <div className="grid gap-12 md:px-[clamp(1.25rem,4.2vw,4rem)] lg:grid-cols-[1.4fr_1fr] lg:gap-[clamp(2.5rem,5vw,5rem)] min-[92rem]:mx-auto min-[92rem]:max-w-[92rem]">
        <Gallery p={p} />
        <div className="max-md:px-[clamp(1.25rem,4.2vw,4rem)]">
          <div className="lg:sticky lg:top-24">
            <h1 className="d1 text-[clamp(2.9rem,4.7vw,4.9rem)]"><span className="block">Longwave</span>{p.name}</h1>
            <p className="lead mt-6 max-w-[26rem]">{p.summary}</p>
            <div id="choose" className="mt-9"><BuyBox p={p} /></div>
            <StickyBuy p={p} />
          </div>
        </div>
      </div>

      {/* The short version */}
      <section className="mt-[clamp(4rem,7vw,6.5rem)] bg-white">
        <div className="grid items-stretch lg:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[1/0.9] overflow-clip lg:aspect-auto lg:min-h-[44rem]"><Image src={looks[p.slug]?.[0].src ?? packImage(p, "still")} alt={looks[p.slug]?.[0].alt ?? ""} fill quality={85} sizes="(min-width:64rem) 48vw, 100vw" className={`object-cover ${p.slug === "natto" ? "object-[22%_50%]" : "object-[62%_50%]"}`} /></div>
          <div className="self-center px-[clamp(1.25rem,5vw,5.5rem)] py-16">
            <h2 className="d2 max-w-[13ch]">{lines[p.slug] ?? p.summary}</h2>
            <dl className="rows mt-9">
              <Row k="What it is">{p.description[0]}</Row>
              <Row k="What you get">{p.description[1]}</Row>
              <Row k="Why we chose it">{p.why}</Row>
              <Row k="What studies show">{p.evidence.headline}</Row>
              <Row k="What they don’t">{p.evidence.open[0]}</Row>
            </dl>
          </div>
        </div>
        {looks[p.slug] && <figure className="relative"><div className="relative aspect-[3/2] overflow-clip lg:aspect-[2/1]"><Image src={looks[p.slug][1].src} alt={looks[p.slug][1].alt} fill quality={85} sizes="100vw" className="ease-in-place object-cover object-[50%_92%]" /></div><figcaption className="wrap note py-4">The front of the pack, up close. Pictures are computer-made from our pack design. The final {p.format.value?.toLowerCase()}s may look different.</figcaption></figure>}
      </section>

      {/* Use and safety stay open. Nobody should have to look for a warning. */}
      <section id="safety" className="bg-black text-ivory">
        <div className="wrap grid gap-x-[clamp(3rem,7vw,7rem)] gap-y-14 py-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-[1.35fr_1fr]">
          <div><h2 className="d2">Read this before you buy</h2><ul className="mt-9 [&>li]:border-t [&>li]:border-ivory/25 [&>li]:py-3.5">{p.warnings.map((w) => <li key={w}>{w}</li>)}<li>Do not exceed the recommended daily usage. Keep out of reach of children. Not for medicinal use.</li></ul></div>
          <div id="use"><h2 className="d2">How to use it</h2>
            <dl className="mt-9 [&>div]:border-t [&>div]:border-ivory/25 [&>div]:py-3.5 [&_dt]:mb-1 [&_dt]:font-medium">
              <div><dt>Every day</dt><dd><FactText fact={p.directions} /></dd></div>
              <div><dt>Keep it</dt><dd><FactText fact={p.storage} named /></dd></div>
              <div><dt>Missed a day?</dt><dd>Carry on the next day as normal. Don’t double up.</dd></div>
              <div><dt>Alongside</dt><dd>Food, sleep and movement do most of the work. A supplement doesn’t replace a varied diet.</dd></div>
            </dl></div>
        </div>
      </section>

      {/* The whole story, one subject at a time */}
      <Tabs label={`More about ${p.fullName}`} items={[
        { id: "ingredient", name: "The ingredient", body: <div className="wrap py-[clamp(3rem,6vw,5.5rem)]">{p.chapters.map((c, i) => <ChapterBlock key={c.id} c={c} first={i === 0} flip={i % 2 === 0} />)}<p className="mt-12"><Link href={`/science/${p.ingredient.toLowerCase()}`} className="link font-medium">Everything we know about {p.ingredient.toLowerCase()}, on one page</Link></p></div> },
        { id: "evidence", name: "The evidence", body: (
          <div className="wrap py-[clamp(3rem,6vw,5.5rem)]">
            <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2"><h2 className="d2 max-w-[14ch]">{p.evidence.headline}</h2><p className="lead max-w-[34rem]">These studies looked at {p.ingredient.toLowerCase()}, the ingredient. None of them tested {p.fullName}, the finished product.</p></div>
            <div className="mt-12"><KnownList evidence={p.evidence} /></div>
            <h3 id="references" className="d3 mt-16 mb-6">The studies, with their limits</h3>
            <StudyList ids={p.evidence.studies} />
            <p className="mt-7"><Link href="/science#grading" className="link">How we grade evidence</Link></p>
          </div>) },
        { id: "formula", name: "What’s in it", body: (
          <div className="wrap grid gap-12 py-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[1fr_1.9fr] lg:gap-[clamp(3rem,6vw,6rem)]">
            <div className="lg:sticky lg:top-40 lg:self-start">
              <div className="relative aspect-[100/186] max-w-[21rem]"><Image src={`/packs/faces/${p.code.toLowerCase()}-back.webp`} alt={`Back of the ${p.fullName} carton, with placeholders for details still to be confirmed`} fill quality={85} sizes="(min-width:64rem) 21rem, 90vw" className="object-contain" /></div>
              <p className="note mt-4">Back of pack, design concept</p>
            </div>
            <div>
              <h2 className="d2">What’s in it</h2>
              <dl className="rows mt-8">
                <Row k="Ingredients"><FactText fact={p.otherIngredients} /></Row>
                {known.map(([k, v]) => <Row key={k} k={k}>{typeof v === "string" ? v : <FactText fact={v} />}</Row>)}
              </dl>
              <div className="mt-10 border border-dashed border-ink/60 px-6 py-6"><h3 className="q">Still to be confirmed</h3><p className="mt-2">{waiting.join(", ")}. We’ll publish each one before the first pack goes on sale.</p></div>
              <h3 className="d3 mt-16">Quality and testing</h3>
              <p className="mt-3 mb-8 max-w-[34rem]">We’ll only say this product is tested when there is a report you can open.</p>
              <Documents only={p.slug} />
            </div>
          </div>) },
        { id: "questions", name: "Questions", body: <div className="wrap grid gap-10 py-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[1fr_1.9fr] lg:gap-[clamp(3rem,6vw,6rem)]"><h2 className="d2">Questions</h2><Faqs items={p.faqs} /></div> },
      ]} />

      {others.map((o) => (
        <section key={o.slug} className="border-t border-ink/15 bg-white">
          <Link href={`/products/${o.slug}`} className="group wrap grid items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 py-[clamp(3rem,5vw,4.5rem)] md:grid-cols-[1fr_1.3fr]">
            <Stage slug={o.slug} className="aspect-[1/0.95]"><div className="absolute bottom-[12%] left-1/2 w-[52%] -translate-x-1/2"><Carton p={o} turn={-35} sway={3} hover={-24} /></div></Stage>
            <div><p>The other thing we make</p><p className="d1 mt-3 underline-offset-[0.1em] group-hover:underline group-hover:decoration-1">{o.name}</p><p className="lead mt-4 max-w-[30rem]">{o.summary} It does a different job, and you don’t need one to use the other.</p></div>
          </Link>
        </section>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return <div className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[10rem_1fr]"><dt className="font-medium">{k}</dt><dd>{children}</dd></div>;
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
    <section id={c.id} className={`scroll-mt-40 ${first ? "pb-[clamp(3rem,5vw,4.5rem)]" : "border-t border-ink/15 py-[clamp(3rem,5vw,4.5rem)]"}`}>
      <div className={`grid gap-10 lg:grid-cols-2 lg:gap-[clamp(3rem,7vw,7rem)] ${c.figure ? "items-center" : ""}`}>
        {c.figure ? <><div className={flip ? "lg:order-2" : ""}><h2 className="d2 max-w-[13ch]">{c.title}</h2><div className="mt-7">{words}</div></div><div className="mx-auto w-full max-w-[36rem]"><Figure id={c.figure} /></div></> : <><h2 className="d2 max-w-[13ch]">{c.title}</h2>{words}</>}
      </div>
    </section>
  );
}
