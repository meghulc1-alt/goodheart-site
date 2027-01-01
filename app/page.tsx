import Image from "next/image";
import Link from "next/link";
import { Known } from "@/components/known";
import { ProductCard } from "@/components/product";
import { pillars } from "@/components/standard";
import { posts } from "@/lib/journal.ts";
import { photos } from "@/lib/photos.ts";
import { packImage, products } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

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
            {products.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* 3. The ocean, edge to edge. The words sit in the sky. The bottom padding keeps them above the wave at every width. */}
      <section aria-labelledby="long" className="relative isolate flex flex-col overflow-hidden bg-[#dbe2da] lg:min-h-[78vw]">
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[130vw] [mask-image:linear-gradient(to_bottom,transparent,#000_16%)] md:h-[96vw] lg:h-[78vw] lg:[mask-image:linear-gradient(to_bottom,transparent,#000_7%)]">
          <Image src={photos.ocean.src} alt={photos.ocean.alt} fill quality={85} sizes="(min-width: 48rem) 100vw, 110vw" className="object-cover object-top" />
        </div>
        <div className="wrap w-full pt-20 pb-[92vw] md:pt-28 md:pb-[58vw] lg:pb-[40vw]">
          <h2 id="long" className="h2 max-w-[11ch] lg:text-[clamp(4rem,6.2vw,7.5rem)] lg:leading-[0.95]">Health is a long game</h2>
          <p className="lead mt-6 max-w-[27rem] lg:mt-8">Short waves break near the shore. Long ones cross an ocean. What you eat, how you sleep and how you move work the same way, over years. A supplement is a small part of that.</p>
          <p className="mt-6 lg:mt-8"><Link href="/about" className="link font-medium">Why we’re called Longwave</Link></p>
        </div>
      </section>

      {/* 4. Breakfast */}
      <section aria-labelledby="breakfast" className="relative mt-[clamp(6rem,14vw,13.5rem)] bg-red">
        <div className="reveal relative aspect-[5/4] lg:aspect-auto lg:h-[min(54vw,52rem)]"><Image src={packImage(products[0], "still")} alt={`${products[0].fullName} carton. Pack design concept.`} fill quality={85} sizes="100vw" className="object-cover object-[78%_50%]" /></div>
        <div className="wrap pt-12 pb-20 lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-center lg:py-0">
          <h2 id="breakfast" className="h2 max-w-[10ch]">It started as breakfast</h2>
          <p className="lead mt-7 max-w-[25rem]">Soybeans, a helpful bacterium and about a day of warmth. People in Japan have eaten natto for generations. We became interested in the threads.</p>
          <p className="mt-8"><Link href="/products/natto" className="link font-medium">Meet Longwave Natto</Link></p>
        </div>
      </section>

      {/* 5. The science */}
      <section aria-labelledby="science" className="wrap py-[clamp(6rem,12vw,11rem)]">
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
            <p className="mt-6 max-w-[34rem] text-salt/80">Studies are published today. Full label lists, test reports and batch documents: <span className="tbc">XXXXX</span></p>
            <p className="mt-7"><Link href="/approach" className="link font-medium">See every document and its status</Link></p>
          </div>
        </div>
      </section>

      {/* 7. Journal */}
      <section aria-labelledby="journal" className="wrap py-[clamp(6rem,12vw,11rem)]">
        <div className="flex items-end justify-between gap-6"><h2 id="journal" className="h2">Journal</h2><Link href="/journal" className="link font-medium">All articles</Link></div>
        <div className="mt-12 border-b border-night/20 md:mt-16">
          {posts.map((p) => (
            <Link key={p.slug} href={`/journal/${p.slug}`} className="group grid items-baseline gap-x-12 gap-y-2 border-t border-night/20 py-8 md:grid-cols-[1.3fr_1fr] md:py-10">
              <span className="text-2xl leading-tight font-medium tracking-tight underline-offset-4 group-hover:underline group-hover:decoration-1 md:text-3xl">{p.title}</span><span className="text-night/75">{p.summary}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Close */}
      <section className="bg-light"><div className="wrap py-[clamp(7rem,14vw,13rem)] text-center"><h2 className="h2">Getting older is the whole idea.</h2><Link href="/shop" className="btn btn-night mt-10">Shop Longwave</Link></div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, legalName: site.company.legalName }) }} />
    </>
  );
}
