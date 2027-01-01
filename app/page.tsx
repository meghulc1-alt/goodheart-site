import Image from "next/image";
import Link from "next/link";
import { AddToCart } from "@/components/cart";
import { Known } from "@/components/known";
import { pillars } from "@/components/standard";
import { Price } from "@/components/ui";
import { posts } from "@/lib/journal.ts";
import { photos } from "@/lib/photos.ts";
import { packImage, products } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

const pictures: Record<string, keyof typeof photos> = { "what-is-an-fu": "table", "holding-iron-is-not-giving-iron": "pour", "five-questions-for-any-study": "pipette" };

export default function Home() {
  return (
    <>
      {/* 1. The runner. He stays clear of the words at every size. */}
      <section data-head="photo" className="relative -mt-[4.5rem] flex h-[calc(100svh-2.5rem)] min-h-[40rem] flex-col overflow-hidden bg-[#dfe0e4]">
        <Image src={photos.runner.src} alt={photos.runner.alt} fill priority quality={85} sizes="100vw" className="object-cover object-[50%_100%] lg:hidden" />
        <Image src={photos.runnerWide.src} alt={photos.runnerWide.alt} fill priority quality={85} sizes="100vw" className="object-cover object-[100%_60%] max-lg:hidden" />
        <div className="wrap relative flex flex-1 flex-col pt-28 pb-10 lg:justify-center lg:pt-20 lg:pb-24">
          <h1 className="text-[clamp(3.5rem,8.6vw,8.6rem)] leading-[0.9] tracking-[-0.055em]">Go the<br />distance.</h1>
          <p className="lead mt-7 max-w-[24rem] max-lg:hidden">Daily supplements with one main ingredient, a clear label and the evidence written down.</p>
          <div className="mt-7 lg:mt-10"><Link href="/shop" className="btn btn-night">Shop Longwave</Link></div>
        </div>
      </section>
      <p className="wrap lead pt-12 lg:hidden">Daily supplements with one main ingredient, a clear label and the evidence written down.</p>

      {/* 2. The products */}
      <section className="room" aria-labelledby="range">
        <div className="wrap">
          <h2 id="range" className="h2 max-w-[13ch]">Two products, each sold on its own</h2>
          <div className="mt-16 grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-20 md:mt-24 md:grid-cols-2">
            {products.map((p) => (
              <article key={p.slug}>
                <Link href={`/products/${p.slug}`} className="reveal relative block aspect-[4/5] overflow-hidden" style={{ background: p.colour.ground }} aria-label={`View ${p.fullName}`}>
                  <Image src={packImage(p, "hero")} alt={`${p.fullName} carton. Pack design concept.`} fill quality={85} sizes="(min-width: 48rem) 46vw, 92vw" className="object-contain object-bottom px-[9%] pt-[12%] pb-[9%]" />
                </Link>
                <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><h3 className="text-2xl tracking-tight"><Link href={`/products/${p.slug}`}>{p.fullName}</Link></h3><p><Price fact={p.pricePaise} /></p></div>
                <p className="mt-2 max-w-[28rem]">{p.summary}</p>
                <p className="small mt-4 max-w-[30rem] text-night/75">{p.readFirst}</p>
                <div className="mt-7"><AddToCart slug={p.slug} name={p.fullName} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The ocean. Goes full width when a larger file arrives. */}
      <section aria-labelledby="long" className="bg-sand">
        <div className="grid items-stretch md:grid-cols-[1fr_minmax(0,46vw)]">
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4.2vw,4rem)] py-20 md:py-32">
            <h2 id="long" className="h2 max-w-[9ch]">Health is a long game</h2>
            <p className="lead mt-8 max-w-[25rem]">Short waves break near the shore. Long ones cross an ocean. What you eat, how you sleep and how you move work the same way, over years. A supplement is a small part of that.</p>
            <p className="mt-8"><Link href="/about" className="link font-medium">Why we’re called Longwave</Link></p>
          </div>
          <div className="reveal relative aspect-[4/5] overflow-hidden max-md:order-first md:aspect-auto md:min-h-[57.5vw]"><Image src={photos.ocean.src} alt={photos.ocean.alt} fill quality={85} sizes="(min-width: 48rem) 46vw, 100vw" className="object-cover" /></div>
        </div>
      </section>

      {/* 4. Breakfast */}
      <section className="room" aria-labelledby="breakfast">
        <div className="wrap">
          <div className="reveal relative aspect-[4/5] overflow-hidden sm:aspect-[3/2] lg:aspect-[16/9]"><Image src={photos.straw.src} alt={photos.straw.alt} fill quality={85} sizes="92vw" className="object-cover object-[52%_40%]" /></div>
          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2">
            <h2 id="breakfast" className="h2 max-w-[10ch]">It started as breakfast</h2>
            <div className="max-w-[30rem] md:pt-2"><p className="lead">Soybeans, a helpful bacterium and about a day of warmth. People in Japan have eaten natto for generations. We became interested in the threads.</p><p className="mt-7"><Link href="/products/natto" className="link font-medium">Meet Longwave Natto</Link></p></div>
          </div>
        </div>
      </section>

      {/* 5. The science */}
      <section aria-labelledby="science" className="wrap border-t border-night/15 py-[clamp(6rem,12vw,11rem)]">
        <h2 id="science" className="h2 max-w-[16ch]">What the science says, and where it stops</h2>
        <div className="mt-14 md:mt-20"><Known /></div>
      </section>

      {/* 6. The standard */}
      <section aria-labelledby="standard" className="overflow-hidden bg-[#14130f] text-salt">
        <div className="grid items-center lg:grid-cols-[minmax(0,42vw)_1fr]">
          <div className="reveal relative aspect-square overflow-hidden">
            <Image src={photos.ropes.src} alt={photos.ropes.alt} fill quality={85} sizes="(min-width: 64rem) 42vw, 100vw" className="object-cover [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_74%,transparent),linear-gradient(to_right,#000_76%,transparent)] [mask-composite:intersect]" />
          </div>
          <div className="px-[clamp(1.25rem,4.2vw,4rem)] pt-10 pb-24 lg:py-40 lg:pl-[clamp(3rem,6vw,6rem)]">
            <h2 id="standard" className="h2">The Longwave standard</h2>
            <p className="lead mt-6 max-w-[30rem] text-salt/80">Four rules we hold, even when it’s hard work.</p>
            <dl className="mt-14 max-w-[40rem]">{pillars.map((p) => <div key={p.title} className="border-t border-salt/20 py-7"><dt className="text-xl font-medium tracking-tight">{p.title}</dt><dd className="mt-2 text-salt/80">{p.body}</dd></div>)}</dl>
            <p className="mt-6 max-w-[34rem] text-salt/80">Studies are published today. Ingredient lists, test reports and batch documents are <span className="tbc">[pending]</span>.</p>
            <p className="mt-7"><Link href="/approach" className="link font-medium">See every document and its status</Link></p>
          </div>
        </div>
      </section>

      {/* 7. A quiet portrait */}
      <section aria-labelledby="older" className="room">
        <div className="wrap grid items-center gap-14 md:grid-cols-[0.8fr_1fr] md:gap-[clamp(3rem,8vw,8rem)]">
          <figure><div className="reveal relative aspect-[4/5] overflow-hidden"><Image src={photos.portrait.src} alt={photos.portrait.alt} fill quality={85} sizes="(min-width: 48rem) 40vw, 92vw" className="object-cover object-[50%_62%]" /></div><figcaption className="small mt-3 text-night/70">Stock photograph. Not a Longwave customer.</figcaption></figure>
          <h2 id="older" className="h2 max-w-[11ch]">Getting older is the whole idea.</h2>
        </div>
      </section>

      {/* 8. Journal */}
      <section aria-labelledby="journal" className="wrap border-t border-night/15 py-[clamp(6rem,12vw,11rem)]">
        <div className="flex items-end justify-between gap-6"><h2 id="journal" className="h2">Journal</h2><Link href="/journal" className="link font-medium">All articles</Link></div>
        <div className="mt-14 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-3">
          {posts.map((p) => {
            const pic = photos[pictures[p.slug] ?? "table"];
            return (
              <Link key={p.slug} href={`/journal/${p.slug}`} className="group">
                <span className="reveal relative block aspect-[4/5] overflow-hidden bg-sand"><Image src={pic.src} alt={pic.alt} fill quality={85} sizes="(min-width: 48rem) 30vw, 92vw" className="object-cover" /></span>
                <span className="mt-6 block text-2xl leading-tight font-medium tracking-tight underline-offset-4 group-hover:underline group-hover:decoration-1">{p.title}</span>
                <span className="mt-2 block text-night/75">{p.summary}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 9. Close */}
      <section className="bg-light"><div className="wrap py-[clamp(7rem,14vw,13rem)] text-center"><h2 className="h2">One day at a time. For years.</h2><Link href="/shop" className="btn btn-night mt-10">Shop Longwave</Link></div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, legalName: site.company.legalName }) }} />
    </>
  );
}
