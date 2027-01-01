import Image from "next/image";
import Link from "next/link";
import { Arch, ArchLabels } from "@/components/arch";
import { Chain } from "@/components/chain";
import { Compare } from "@/components/compare";
import { Cover } from "@/components/covers";
import { ProductCard } from "@/components/product";
import { RulesAcross } from "@/components/standard";
import { Statement } from "@/components/statement";
import { posts } from "@/lib/journal.ts";
import { products, type Product } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

/** What we know about an ingredient, in three lines. The rest is one link away. */
function Ingredient({ p, title, line, dark, children }: { p: Product; title: string; line: string; dark?: boolean; children: React.ReactNode }) {
  const rows: [string, string][] = [["Established", p.evidence.known[0]], ["Being studied", p.evidence.studied[0]], ["Not shown", p.evidence.open[0]]];
  return (
    <article className={`flex flex-col overflow-clip ${dark ? "bg-black text-ivory" : "bg-mist"}`}>
      {children}
      <div className="flex flex-1 flex-col px-[clamp(1.25rem,3vw,2.75rem)] pt-8 pb-9 md:pb-11">
        <h3 className="d2">{title}</h3>
        <p className="lead mt-4 max-w-[33rem]">{line}</p>
        <dl className="rows mt-8 mb-8">{rows.map(([t, b]) => <div key={t} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[8rem_1fr]"><dt className="font-medium">{t}</dt><dd>{b}</dd></div>)}</dl>
        <p className="mt-auto"><Link href={`/science/${p.ingredient.toLowerCase()}`} className="link font-medium">Read about {p.ingredient.toLowerCase()} in full</Link></p>
      </div>
    </article>
  );
}

export default function Home() {
  const [natto, lacto] = products;
  return (
    <>
      {/* 1. The opening. Both packs, under the long arch. */}
      <section data-head="clear" className="relative -mt-[4.5rem] overflow-clip bg-ivory pt-[4.5rem]">
        <div className="wrap relative lg:flex lg:min-h-[max(41rem,calc(100svh-7rem))] lg:flex-col lg:justify-end">
          <div className="relative z-10 pt-9 lg:absolute lg:top-[clamp(2.5rem,9svh,6.5rem)] lg:pt-0">
            <h1 className="d0"><span className="rise"><span>Health is a</span></span><span className="rise"><span style={{ "--i": 1 } as React.CSSProperties}>long game.</span></span></h1>
            <p className="lead mt-5 max-w-[25rem] text-ink/80 lg:mt-8">Two daily supplements. One main ingredient in each, the amount on the front, and the evidence written down.</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 max-lg:hidden"><a href="#products" className="btn btn-ink">Explore the products</a><Link href="/science" className="link py-2 font-medium">Read the evidence</Link></div>
          </div>
          <div className="mx-auto mt-[clamp(1.5rem,7svh,4rem)] w-[112%] max-w-[40rem] max-lg:-ml-[6%] sm:max-lg:mx-auto sm:max-lg:w-full lg:mr-0 lg:ml-auto lg:w-[min(57vw,calc((100svh-17rem)*1.45),54rem)] lg:max-w-none"><Arch priority /></div>
          <div className="relative mt-6 pb-9 sm:max-lg:mx-auto sm:max-lg:max-w-[40rem] lg:ml-auto lg:w-[min(57vw,calc((100svh-17rem)*1.45),54rem)] lg:mt-9 lg:pb-8"><ArchLabels /></div>
          <div className="pb-11 lg:hidden"><a href="#products" className="btn btn-ink w-full sm:w-auto">Explore the products</a></div>
        </div>
      </section>

      {/* 2. The two products, and how they differ */}
      <section id="products" className="bg-white" aria-labelledby="range">
        <div className="wrap py-[clamp(4rem,7.5vw,7rem)]">
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
            <h2 id="range" className="d2 max-w-[12ch]">We make two things</h2>
            <p className="lead max-w-[31rem] lg:justify-self-end">That is on purpose. Each holds a single main ingredient we can explain, and they do different jobs. You may only want one.</p>
          </div>
          <div className="mt-10 grid gap-x-[clamp(1rem,1.6vw,1.75rem)] gap-y-14 md:mt-14 md:grid-cols-2">{products.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          <div className="mt-[clamp(4rem,7vw,6.5rem)]"><h2 className="d3 mb-4">Side by side</h2><Compare /></div>
        </div>
      </section>

      {/* 3. What we stand for */}
      <Statement />

      {/* 4. The ingredients, and what is and isn't known */}
      <section aria-labelledby="science" className="wrap py-[clamp(4rem,7.5vw,7rem)]">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
          <h2 id="science" className="d2 max-w-[15ch]">What the science says, and where it stops</h2>
          <p className="lead max-w-[31rem] lg:justify-self-end">Three lines on each ingredient. Behind them are drawings you can use, every study we rely on, and what each one can’t tell you.</p>
        </div>
        <div className="mt-10 grid gap-[clamp(1rem,1.6vw,1.75rem)] md:mt-14 lg:grid-cols-2">
          <Ingredient p={natto} dark title="Nattokinase" line="Pull two natto beans apart and fine threads stretch between them. This is the enzyme from those threads.">
            <div className="relative aspect-[1/0.92] overflow-clip"><Image src="/ingredients/natto.webp" alt="Two clumps of fermented soybeans pulled apart, with fine threads stretched between them. Computer-made picture." fill quality={85} sizes="(min-width: 64rem) 48vw, 92vw" className="drift object-cover" /></div>
          </Ingredient>
          <Ingredient p={lacto} title="Lactoferrin" line="One chain of 689 amino acids, folded into two lobes. Each lobe closes around one iron atom and holds on.">
            <div><Chain className="aspect-[1/0.92]" /><p className="note -mt-8 px-[clamp(1.25rem,3vw,2.75rem)]">689 beads, one for each amino acid. The fold is our own drawing. Drag to turn it.</p></div>
          </Ingredient>
        </div>
      </section>

      {/* 5. The rules */}
      <section aria-labelledby="standard" className="overflow-clip border-t border-ink/15 bg-white">
        <div className="wrap py-[clamp(4rem,7.5vw,7rem)]">
          <div className="flex flex-wrap items-end justify-between gap-6"><h2 id="standard" className="d2 max-w-[14ch]">Four rules, even when they cost us a sale</h2><Link href="/approach" className="link font-medium">See what you can check today</Link></div>
          <div className="mt-12 md:mt-10"><RulesAcross /></div>
        </div>
      </section>

      {/* 6. Journal */}
      <section aria-labelledby="journal" className="wrap py-[clamp(4rem,7.5vw,7rem)]">
        <div className="flex items-end justify-between gap-6"><h2 id="journal" className="d2">Journal</h2><Link href="/journal" className="link font-medium">All articles</Link></div>
        <div className="mt-9 grid gap-x-[clamp(1rem,1.6vw,1.75rem)] gap-y-10 md:mt-12 md:grid-cols-3">
          {posts.map((p) => <Link key={p.slug} href={`/journal/${p.slug}`} className="group max-md:grid max-md:grid-cols-[8.5rem_1fr] max-md:gap-5"><div className="self-start overflow-hidden"><Cover slug={p.slug} className="aspect-[1/1] transition-transform duration-[1.2s] ease-(--ease-long) group-hover:scale-[1.025] md:aspect-[16/11]" /></div><div><h3 className="d3 md:mt-5 underline-offset-4 group-hover:underline group-hover:decoration-1">{p.title}</h3><p className="mt-2 max-w-[26rem]">{p.summary}</p><p className="note mt-2">{p.minutes} min read</p></div></Link>)}
        </div>
      </section>

      {/* 7. Close */}
      <section aria-labelledby="close" className="overflow-clip bg-black text-ivory">
        <div className="wrap grid items-end gap-x-10 pt-[clamp(4rem,7vw,7rem)] lg:grid-cols-[1fr_1.25fr]">
          <div className="lg:pb-[clamp(3rem,6vw,6rem)]">
            <h2 id="close" className="d0">Go the distance.</h2>
            <p className="lead mt-6 max-w-[25rem] text-ivory/85">Start with the label. If it’s right for you, take it every day and give it time.</p>
            <div className="mt-9 flex flex-wrap gap-3">{products.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} className="btn btn-ivory">Explore {p.name}</Link>)}</div>
          </div>
          <div className="pt-12 pb-[clamp(3rem,6vw,6rem)]"><Arch dark /></div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/brand/longwave-avatar-ink.png`, legalName: site.company.legalName }) }} />
    </>
  );
}
