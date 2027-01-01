import Image from "next/image";
import Link from "next/link";
import { Arch, ArchLabels } from "@/components/arch";
import { Chain } from "@/components/chain";
import { Cover } from "@/components/covers";
import { Days } from "@/components/days";
import { ProductCard } from "@/components/product";
import { ScienceTabs } from "@/components/science-tabs";
import { Documents, Principles } from "@/components/standard";
import { posts } from "@/lib/journal.ts";
import { products } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

export default function Home() {
  const [lead, ...rest] = posts;
  return (
    <>
      {/* 1. The opening. Both packs, under the long arch. */}
      <section data-head="dark" className="relative -mt-[4.5rem] overflow-clip bg-forest pt-[4.5rem] text-ivory">
        <div className="wrap relative lg:flex lg:min-h-[max(41rem,calc(100svh-7rem))] lg:flex-col lg:justify-end">
          <div className="relative z-10 pt-9 lg:absolute lg:top-[clamp(2.5rem,9svh,6.5rem)] lg:pt-0">
            <h1 className="d0"><span className="rise"><span>Health is a</span></span><span className="rise"><span style={{ "--i": 1 } as React.CSSProperties}>long game.</span></span></h1>
            <p className="lead mt-5 max-w-[25rem] text-ivory/85 lg:mt-8">Two daily supplements. One main ingredient in each, the amount on the front, and the evidence written down.</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 max-lg:hidden"><a href="#products" className="btn btn-ivory">Explore the products</a><Link href="/science" className="link py-2 font-medium">Read the evidence</Link></div>
          </div>
          <div className="mx-auto mt-[clamp(1.5rem,7svh,4rem)] w-[112%] max-w-[40rem] max-lg:-ml-[6%] sm:max-lg:mx-auto sm:max-lg:w-full lg:mr-0 lg:ml-auto lg:w-[min(57vw,calc((100svh-17rem)*1.45),54rem)] lg:max-w-none"><Arch priority /></div>
          <div className="relative mt-6 pb-9 sm:max-lg:mx-auto sm:max-lg:max-w-[40rem] lg:ml-auto lg:w-[min(57vw,calc((100svh-17rem)*1.45),54rem)] lg:mt-9 lg:pb-8"><ArchLabels /></div>
          <div className="pb-11 lg:hidden"><a href="#products" className="btn btn-ivory w-full sm:w-auto">Explore the products</a></div>
        </div>
      </section>

      {/* 2. The two products */}
      <section id="products" className="wrap scroll-mt-20 py-[clamp(4.5rem,9vw,8.5rem)]" aria-labelledby="range">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.3fr_1fr]">
          <h2 id="range" className="d2 max-w-[12ch]">We make two things</h2>
          <p className="lead max-w-[31rem] lg:justify-self-end">That is on purpose. Each one holds a single main ingredient we can explain, and each is sold on its own. Pick one, both or neither.</p>
        </div>
        <div className="mt-14 grid gap-x-[clamp(1rem,1.6vw,1.75rem)] gap-y-16 md:mt-20 md:grid-cols-2">
          {products.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      {/* 3. The philosophy: thirty years, drawn */}
      <section aria-labelledby="long" className="bg-sage">
        <div className="wrap py-[clamp(5rem,10vw,10rem)]">
          <h2 id="long" className="d1 max-w-[12ch]">Health is not a 30-day project.</h2>
          <div className="mt-14 md:mt-4"><Days /></div>
          <div className="mt-12 grid gap-x-16 gap-y-8 md:mt-10 md:grid-cols-[1fr_1.3fr]">
            <p className="small max-w-[21rem]">Each line is thirty days. Thirty years holds about 365 of them. The red one is a thirty-day plan.</p>
            <div className="lead max-w-[36rem] space-y-5"><p>What you eat, how you sleep and how you move add up over the whole width of this drawing. A supplement is a small part of that, and it only makes sense on the same scale.</p><p>So we don’t sell resets, challenges or quick fixes. Most days, nothing will seem to happen. That is what a long game looks like.</p><p className="text-[1.0625rem]"><Link href="/about" className="link font-medium">Why we’re called Longwave</Link></p></div>
          </div>
        </div>
      </section>

      {/* 4. Four principles */}
      <section aria-labelledby="standard" className="wrap py-[clamp(5rem,10vw,10rem)]">
        <h2 id="standard" className="d2 max-w-[14ch]">Four rules, even when they cost us a sale</h2>
        <div className="mt-14 md:mt-20"><Principles /></div>
      </section>

      {/* 5. The science */}
      <section aria-labelledby="science" className="bg-stone">
        <div className="wrap py-[clamp(5rem,10vw,10rem)]">
          <h2 id="science" className="d2 max-w-[15ch]">What the science says, and where it stops</h2>
          <div className="mt-12 md:mt-16"><ScienceTabs /></div>
        </div>
      </section>

      {/* 6. Ingredient stories */}
      <section aria-labelledby="natto-story" className="relative overflow-clip bg-forest text-ivory">
        <div className="grid items-stretch lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-clip lg:order-2 lg:aspect-auto lg:min-h-[max(46rem,58vw)]"><Image src="/ingredients/natto.webp" alt="Two clumps of fermented soybeans pulled apart, with fine threads stretched between them. Computer-made picture." fill quality={85} sizes="(min-width: 64rem) 50vw, 100vw" className="drift object-cover" /></div>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4.2vw,4rem)] pt-14 pb-20 lg:py-32">
            <h2 id="natto-story" className="d2 max-w-[10ch]">It started as breakfast</h2>
            <div className="lead mt-8 max-w-[31rem] space-y-5 text-ivory/85"><p>Cook soybeans. Add a bacterium called Bacillus subtilis. Keep them warm for about a day. In Japan people have eaten the result, natto, for generations.</p><p>Pull two beans apart and fine, sticky threads stretch between them. In 1987 a researcher described an enzyme from those threads that cuts fibrin. It was named nattokinase.</p></div>
            <p className="mt-10"><Link href="/products/natto" className="btn btn-pale">Explore Longwave Natto</Link></p>
          </div>
        </div>
      </section>
      <section aria-labelledby="lacto-story" className="overflow-clip bg-straw">
        <div className="grid items-center lg:grid-cols-[1.15fr_1fr]">
          <div className="pt-10 lg:py-16 lg:pl-[clamp(1rem,2vw,2rem)]"><Chain className="aspect-[4/3.1] lg:aspect-[4/3.4]" /></div>
          <div className="px-[clamp(1.25rem,4.2vw,4rem)] pt-6 pb-20 lg:py-32">
            <h2 id="lacto-story" className="d2 max-w-[11ch]">One chain, two hands for iron</h2>
            <div className="lead mt-8 max-w-[31rem] space-y-5"><p>Cow’s lactoferrin is a single chain of 689 amino acids. It folds into two rounded lobes, and each lobe has room for one iron atom.</p><p>When iron arrives, the lobe closes around it and holds on. Holding iron is not the same as giving it, so this is not an iron supplement.</p></div>
            <p className="note mt-6 max-w-[28rem]">689 beads, one for each amino acid. The fold is our own drawing, not a measured structure. Drag it to turn it.</p>
            <p className="mt-9"><Link href="/products/lactoferrin" className="btn btn-line">Explore Longwave Lactoferrin</Link></p>
          </div>
        </div>
      </section>

      {/* 7. Transparency */}
      <section aria-labelledby="papers" className="wrap py-[clamp(5rem,10vw,10rem)]">
        <div className="grid gap-x-[clamp(4rem,8vw,8rem)] gap-y-12 lg:grid-cols-[1fr_1.45fr]">
          <div><h2 id="papers" className="d2 max-w-[10ch]">What you can check today</h2><p className="lead mt-8 max-w-[25rem]">And what you can’t, yet. A document appears here when it exists, and not before.</p><p className="mt-7"><Link href="/approach" className="link font-medium">How we work</Link></p></div>
          <Documents />
        </div>
      </section>

      {/* 8. Journal */}
      <section aria-labelledby="journal" className="wrap pb-[clamp(5rem,10vw,10rem)]">
        <div className="flex items-end justify-between gap-6 border-t border-ink/20 pt-10"><h2 id="journal" className="d2">Journal</h2><Link href="/journal" className="link font-medium">All articles</Link></div>
        <div className="mt-10 grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-14 md:mt-14 lg:grid-cols-[1.55fr_1fr]">
          <Link href={`/journal/${lead.slug}`} className="group"><div className="overflow-hidden"><Cover slug={lead.slug} className="aspect-[16/10] transition-transform duration-[1.2s] ease-(--ease-long) group-hover:scale-[1.025]" /></div><h3 className="d2 mt-7 underline-offset-[0.12em] group-hover:underline group-hover:decoration-1">{lead.title}</h3><p className="lead mt-3">{lead.summary}</p><p className="note mt-3">{lead.minutes} min read</p></Link>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-1">{rest.map((p) => <Link key={p.slug} href={`/journal/${p.slug}`} className="group"><div className="overflow-hidden"><Cover slug={p.slug} className="aspect-[16/8] transition-transform duration-[1.2s] ease-(--ease-long) group-hover:scale-[1.025]" /></div><h3 className="d3 mt-5 underline-offset-4 group-hover:underline group-hover:decoration-1">{p.title}</h3><p className="mt-2 max-w-[28rem]">{p.summary}</p><p className="note mt-2">{p.minutes} min read</p></Link>)}</div>
        </div>
      </section>

      {/* 9. Close */}
      <section aria-labelledby="close" className="overflow-clip bg-forest text-ivory">
        <div className="wrap pt-[clamp(4.5rem,9vw,9rem)] pb-[clamp(3.5rem,6vw,6rem)] text-center">
          <h2 id="close" className="d0">Go the distance.</h2>
          <p className="lead mx-auto mt-7 max-w-[27rem] text-ivory/85">Start with the label. If it’s right for you, take it every day and give it time.</p>
          <div className="mx-auto mt-16 w-[106%] max-w-[46rem] max-sm:-ml-[3%] md:mt-20 md:w-full"><Arch /></div>
          <div className="mx-auto mt-9 grid max-w-[34rem] gap-3 sm:grid-cols-2">{products.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} className="btn btn-ivory">Explore {p.name}</Link>)}</div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/brand/longwave-avatar-forest.png`, legalName: site.company.legalName }) }} />
    </>
  );
}
