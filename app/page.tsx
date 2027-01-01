import Link from "next/link";
import { PostCard } from "@/components/covers";
import { HeroScene } from "@/components/hero";
import { Questions } from "@/components/questions";
import { LactoStory, NattoStory, Ritual } from "@/components/showcase";
import { Statement } from "@/components/statement";
import { Price } from "@/components/ui";
import { posts } from "@/lib/journal.ts";
import { products } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

export default function Home() {
  const [natto, lacto] = products;
  return (
    <>
      {/* 1. Desire. A promise that holds for every product we make, and the packs in window light. */}
      <section data-head="clear" className="relative -mt-[4.5rem] overflow-clip bg-[#eeeae2] lg:h-[min(56.36vw,118svh)] lg:min-h-[42rem]">
        <div className="wrap relative z-10 pt-[7rem] lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pt-16">
          <h1 className="d0 text-[clamp(3.6rem,8.4vw,9rem)] "><span className="rise"><span>Made to be</span></span><span className="rise"><span style={{ "--i": 1 } as React.CSSProperties}>questioned.</span></span></h1>
          <p className="lead mt-6 max-w-[26rem] lg:mt-8">Health supplements with one main ingredient, a stated amount, and the evidence written down. Including the gaps.</p>
          <div className="pointer-events-auto mt-8 flex w-fit flex-wrap items-center gap-x-7 gap-y-3"><a href="#natto" className="btn btn-ink">See the products</a><Link href="/approach" className="link py-2 font-medium">How we decide</Link></div>
        </div>
        <HeroScene />
        <ul className="wrap relative z-10 grid grid-cols-2 gap-5 bg-[#eeeae2] pt-5 pb-9 lg:hidden">{products.map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`} className="block"><span className="d3 block">{p.name}</span><span className="small mt-1 block">{p.ingredient}, {p.strength.value?.replace(/ per .*/, "")}</span><span className="small block"><Price p={p} /></span></Link></li>)}</ul>
      </section>

      {/* 2. Curiosity. What to ask of any supplement, ours included. */}
      <Questions />

      {/* 3. Understanding. One story each, told differently. */}
      <NattoStory p={natto} />
      <LactoStory p={lacto} />

      {/* 4. What we stand for */}
      <Statement />

      {/* 5. Journal */}
      <section aria-labelledby="journal" className="wrap py-[clamp(4rem,8vw,8rem)]">
        <div className="flex items-end justify-between gap-6"><h2 id="journal" className="d1">Journal</h2><Link href="/journal" className="link font-medium">All articles</Link></div>
        <div className="mt-9 grid gap-x-[clamp(1rem,1.6vw,1.75rem)] gap-y-12 md:mt-12 md:grid-cols-3">{["five-questions-for-any-study", "what-is-an-fu", "holding-iron-is-not-giving-iron"].map((slug) => <PostCard key={slug} p={posts.find((p) => p.slug === slug)!} sizes="(min-width: 48rem) 31vw, 92vw" />)}</div>
      </section>

      {/* 6. Ownership. An ordinary morning. */}
      <Ritual />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/brand/longwave-avatar-ink.png`, legalName: site.company.legalName }) }} />
    </>
  );
}
