import Image from "next/image";
import Link from "next/link";
import { ScienceSwitch } from "@/components/evidence";
import { ProductPanel } from "@/components/product";
import { Documents, Standard } from "@/components/standard";
import { LongL, OpenOut } from "@/components/ui";
import { Wave } from "@/components/wave";
import { posts } from "@/lib/journal.ts";
import { activeCategories, packImage, products, productsIn } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

const spotlight: Record<string, { title: string; body: string }> = {
  natto: { title: "It started as breakfast.", body: "Soybeans, a bacterium and a day or so of warmth. Natto has been on Japanese tables for generations. We took an interest in the threads." },
  lactoferrin: { title: "The protein with a grip.", body: "Two lobes, and a pocket in each. When iron arrives, lactoferrin closes around it and holds on." },
};

export default function Home() {
  return (
    <>
      {/* Hero: the wave, three words and the packs */}
      <section data-head="light" className="relative flex min-h-[calc(100svh-7rem)] flex-col overflow-hidden bg-light">
        <div className="wrap relative z-10 pt-8 md:pt-10">
          <h1 className="d1">Go the distance.</h1>
        </div>
        <div className="relative mt-8 min-h-[21rem] flex-1 md:mt-10 md:min-h-[25rem]">
          <div className="absolute inset-0"><Wave lines={30} draw stretch swing={0.19} weight={2} /></div>
          <div className="pointer-events-none absolute right-[-5%] bottom-0 h-[104%] w-[80%] sm:w-[60%] md:right-[2%] md:h-[128%] md:w-[56%]">
            <Image src="/packs/duo.webp" alt="Longwave Natto and Longwave Lactoferrin cartons. Design concepts." fill priority quality={85} sizes="(min-width: 48rem) 46vw, 76vw" className="object-contain object-right-bottom" />
          </div>
        </div>
        <div className="wrap relative z-10 flex flex-col justify-between gap-7 py-8 md:flex-row md:items-center md:py-9">
          <p className="lead max-w-[35rem]">Daily health supplements. One main ingredient in each, the amount on the front, and the evidence written down.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-night">Shop products</Link>
            <Link href="/approach" className="btn btn-line">Our approach</Link>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="band">
        <div className="wrap">
          <h2 className="d2">Health is a long game.</h2>
          <div className="mt-14 md:mt-20">
            <div className="grid items-center gap-x-8 gap-y-3 md:grid-cols-[1fr_1fr]">
              <WaveLine cycles={20} className="h-16 text-red md:h-20" />
              <p className="lead">Most of the industry works on the short wave. Cleanses, hacks, ten-day resets.</p>
            </div>
            <WaveLine cycles={2} className="mt-12 h-28 md:mt-16 md:h-40" />
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <p className="lead max-w-[34rem]">We work on the long one. What you eat, how you sleep and how you move, over years. A supplement is a small part of that, and we’d rather be clear about how small.</p>
              <p className="md:justify-self-end md:self-end"><Link href="/about" className="link lead font-medium">Why we’re called Longwave</Link></p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="cats">
        <div className="wrap pb-10"><h2 id="cats" className="d2">Shop by category</h2></div>
        <div>
          {activeCategories.map((c) => {
            const p = productsIn(c.slug)[0];
            return (
              <Link key={c.slug} href={`/categories/${c.slug}`} className="group relative block overflow-hidden border-t-[1.5px] border-night last:border-b-[1.5px]">
                <span className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" style={{ background: p.colour.ground }} />
                <span className="wrap relative grid items-center gap-x-10 gap-y-3 py-8 md:grid-cols-[1.3fr_1fr_9rem] md:py-10">
                  <span className="d3">{c.name}</span>
                  <span className="lead">{c.blurb}</span>
                  <span className="md:text-right">{productsIn(c.slug).length} {productsIn(c.slug).length === 1 ? "product" : "products"}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Products */}
      <section aria-labelledby="range" className="pt-[clamp(4.5rem,10vw,9rem)]">
        <div className="wrap flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
          <h2 id="range" className="d2 max-w-[13ch]">Sold one at a time</h2>
          <p className="lead max-w-[27rem]">Buy one, or the other. There is no bundle to unlock and no programme to join.</p>
        </div>
        <div className="grid lg:grid-cols-2">{products.map((p) => <ProductPanel key={p.slug} p={p} />)}</div>
      </section>

      {/* Standard */}
      <section className="band bg-night text-salt" aria-labelledby="standard">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
            <h2 id="standard" className="d2 max-w-[12ch]">The Longwave standard</h2>
            <p className="lead max-w-[27rem]">Four rules. We wrote them so that you can check whether we keep them.</p>
          </div>
          <Standard />
          <Link href="/approach" className="btn btn-salt mt-12">See how we’re doing</Link>
        </div>
      </section>

      {/* Science */}
      <section className="band" aria-labelledby="science">
        <div className="wrap">
          <h2 id="science" className="d2">Science, made clear</h2>
          <p className="lead mt-6 mb-14 max-w-[36rem]">What is known, what is still being studied, and what nobody has shown. Most of it is about the ingredient. We always say so.</p>
          <ScienceSwitch />
        </div>
      </section>

      {/* Spotlights */}
      {products.map((p) => {
        const s = spotlight[p.slug] ?? { title: p.name, body: p.summary };
        return (
          <section key={p.slug} className="relative flex flex-col lg:block" style={{ background: p.colour.ground }} aria-label={`${p.fullName} in focus`}>
            <div className="relative order-2 aspect-[5/4] w-full lg:aspect-auto lg:h-[min(56vw,54rem)]">
              <Image src={packImage(p, "still")} alt={`${p.fullName} carton in low light. Design concept.`} fill quality={85} sizes="100vw" className="object-cover object-[74%_bottom]" />
            </div>
            <div className="wrap relative order-1 pt-16 pb-8 lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-center lg:py-20">
              <h2 className="d2 max-w-[9ch]">{s.title}</h2>
              <p className="lead mt-6 max-w-[25rem]">{s.body}</p>
              <p className="mt-8"><Link href={`/products/${p.slug}`} className="btn btn-night">Meet {p.fullName}</Link></p>
            </div>
          </section>
        );
      })}

      {/* Quality and transparency */}
      <section className="band bg-sand" aria-labelledby="papers">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 id="papers" className="d2">Show the paperwork</h2>
            <p className="lead mt-6 max-w-[28rem]">Here is what you can open today, and what you can’t yet. Each line turns into a link on the day the document exists.</p>
          </div>
          <Documents />
        </div>
      </section>

      {/* Journal */}
      <section className="band bg-tide" aria-labelledby="journal">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6 pb-10"><h2 id="journal" className="d2">Journal</h2><Link href="/journal" className="link font-medium">All articles</Link></div>
          <div className="rows">
            {posts.map((p) => (
              <Link key={p.slug} href={`/journal/${p.slug}`} className="group grid items-baseline gap-x-10 gap-y-2 py-7 md:grid-cols-[1.3fr_1fr_6rem]">
                <span className="d3 decoration-2 underline-offset-[0.12em] group-hover:underline">{p.title}</span>
                <span className="lead">{p.summary}</span>
                <span className="mono small md:text-right">{p.minutes} min</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="band" aria-labelledby="reviews">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <h2 id="reviews" className="d2 max-w-[11ch]">No reviews yet.</h2>
          <div className="self-end">
            <p className="lead max-w-[34rem]">We haven’t sold anything, so nobody has an opinion. When people do, you’ll read it here, from customers who bought the product, good and bad.</p>
            <p className="mt-5"><Link href="/faq" className="link font-medium">Questions we can answer now</Link></p>
          </div>
        </div>
      </section>

      {/* Final statement */}
      <section className="relative overflow-hidden bg-night text-salt">
        <div className="wrap relative z-10 pt-20 md:pt-28"><h2 className="d1 pb-3"><OpenOut start="Go the" word="distance." /></h2></div>
        <div className="mt-10 h-[17rem] md:h-[24rem]"><Wave color="#F2B690" lines={26} draw weight={2} swing={0.19} /></div>
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
          <Link href="/shop" className="btn btn-salt">Shop products</Link>
          <LongL className="w-16 text-light" />
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, legalName: site.company.legalName }) }} />
    </>
  );
}

function WaveLine({ cycles, className }: { cycles: number; className: string }) {
  const n = cycles * 24;
  const d = Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"}${((i / n) * 1000).toFixed(1)} ${(50 - 46 * Math.cos((i / n) * Math.PI * 2 * cycles)).toFixed(1)}`).join("");
  return <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className={`w-full ${className}`} aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="5" vectorEffect="non-scaling-stroke" /></svg>;
}
