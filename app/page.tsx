import Link from "next/link";
import { Arch, ArchLabels } from "@/components/arch";
import { Editorial } from "@/components/editorial";
import { Questions } from "@/components/questions";
import { LoopHome } from "@/components/loop-intro";
import { Opening } from "@/components/opening";
import { Close, Flavours, LactoStory, NattoStory } from "@/components/showcase";
import { Statement } from "@/components/statement";
import { posts } from "@/lib/journal.ts";
import { products } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

const SIZE = "lg:w-[min(58vw,calc((100svh-20.5rem)*1.5),56rem)]";

export default function Home() {
  const [natto, lacto] = products;
  return (
    <>
      {/* 1. The brand, and both packs, on plain ground. */}
      <Opening>
      <section data-head="clear" className="hero relative -mt-[4.5rem] overflow-clip bg-ivory pt-[4.5rem]">
        <div className="wrap relative lg:flex lg:min-h-[max(41rem,calc(100svh-7.5rem))] lg:flex-col lg:justify-end">
          <div className="go-words relative z-10 pt-8 lg:pointer-events-none lg:absolute lg:top-[clamp(2.5rem,9svh,6.5rem)] lg:pt-0">
            <h1 className="d0 text-[clamp(2.9rem,5.6vw,6.2rem)]"><span className="rise"><span>A higher standard</span></span><span className="rise"><span style={{ "--i": 1 } as React.CSSProperties}>for everyday</span></span><span className="rise"><span style={{ "--i": 2 } as React.CSSProperties}>health.</span></span></h1>
            <p className="lead mt-5 lg:mt-8"><span className="block">Thoughtfully formulated. </span><span className="block">Precisely disclosed. </span><span className="block">Grounded in science.</span></p>
            <div className="pointer-events-auto mt-8 flex w-fit flex-wrap items-center gap-x-7 gap-y-3 max-lg:hidden"><a href="#natto-open" className="btn btn-ink">Explore the products</a><Link href="/approach" className="link py-2 font-medium">How we decide</Link></div>
          </div>
          <div className={`mx-auto mt-10 w-[116%] max-w-[44rem] max-lg:-ml-[8%] sm:max-lg:mx-auto sm:max-lg:w-full lg:mt-20 lg:mr-0 lg:ml-auto lg:max-w-none ${SIZE}`}><Arch /></div>
          <div className={`go-names relative mt-6 pb-8 sm:max-lg:mx-auto sm:max-lg:max-w-[44rem] lg:mt-8 lg:ml-auto lg:pb-8 ${SIZE}`}><ArchLabels /></div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pb-11 lg:hidden"><a href="#natto" className="btn btn-ink">Explore the products</a><Link href="/approach" className="link py-2 font-medium">How we decide</Link></div>
        </div>
      </section>

      {/* 2. Natto. The carton above lands in this picture. */}
      <NattoStory p={natto} />
      </Opening>
      <Flavours p={natto} />

      <Editorial src="natto-light" look="aspect-[4/5] object-[87%_50%] md:aspect-[16/9] md:object-[60%_60%]" className="part" alt="The Longwave Natto carton on a pale stone ledge in low sun, with leaf shadows on the wall behind" note="Computer-made picture." />

      {/* 3. The programme, in one screen. */}
      <LoopHome />

      {/* 4. Lactoferrin. */}
      <LactoStory p={lacto} />

      {/* 5. The standard, as questions. It holds for everything we make next. */}
      <Questions />

      {/* 6. What we believe, in type. */}
      <Statement />

      {/* 7. Journal, as a contents page. */}
      <section aria-labelledby="journal" className="wrap grid gap-x-[clamp(3rem,7vw,7rem)] gap-y-8 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-[1fr_2.1fr]">
        <div><h2 id="journal" className="d1 up">Journal</h2><p className="mt-5"><Link href="/journal" className="link font-medium">All articles</Link></p></div>
        <ul className="rows">{["five-questions-for-any-study", "what-is-an-fu", "breakfast-tied-in-straw"].map((slug) => { const p = posts.find((x) => x.slug === slug)!; return <li key={slug}><Link href={`/journal/${slug}`} className="group grid items-baseline gap-x-8 gap-y-2 py-7 md:grid-cols-[1fr_13rem]"><span className="d2 text-[clamp(1.9rem,3.2vw,3.1rem)] decoration-1 underline-offset-[0.12em] group-hover:underline">{p.title}</span><span className="small md:text-right">{p.category}, {p.minutes} min</span></Link></li>; })}</ul>
      </section>

      {/* 8. The line on the side of the pack. */}
      <Close />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/brand/longwave-avatar-ink.png`, legalName: site.company.legalName }) }} />
    </>
  );
}
