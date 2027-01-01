import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { photos } from "@/lib/photos.ts";
import { site } from "@/lib/site.ts";

export const metadata: Metadata = { title: "About Longwave", description: "Why we’re called Longwave, and what we think health takes." };

export default function About() {
  return (
    <>
      <PageHead title="Named for the slow kind of wave" />
      <section className="bg-sand">
        <div className="grid items-stretch md:grid-cols-[minmax(0,46vw)_1fr]">
          <div className="reveal relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[57.5vw]"><Image src={photos.ocean.src} alt={photos.ocean.alt} fill priority quality={85} sizes="(min-width: 48rem) 46vw, 100vw" className="object-cover" /></div>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4.2vw,4rem)] py-20 md:py-32 md:pl-[clamp(3rem,7vw,7rem)]">
            <h2 className="d2 max-w-[13ch]">In 1963, scientists followed a swell from New Zealand to Alaska</h2>
            <div className="lead mt-8 max-w-[30rem] space-y-5"><p>Short, choppy waves die close to the storm that made them. Long ones cross an ocean.</p><p>Health works the same way. The ten-day fix fades near the place it started. What lasts is small, repeated and a little dull.</p></div>
            <p className="note mt-8 max-w-[28rem]">Snodgrass, Groves, Hasselmann, Miller, Munk and Powers published the Pacific tracking in 1966.</p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="d2">We like slow things</h2>
          <div className="lead max-w-[32rem] space-y-5"><p>Trees. Savings accounts. Friends from school.</p><p>We’ll tell you the dose. We’ll tell you who shouldn’t take it. Some days we’ll tell you nothing is happening, because nothing is.</p><p>Then one day you’ll look back at how far that is.</p></div>
        </div>
      </section>
      <section className="border-t border-night/15">
        <div className="wrap grid gap-x-14 gap-y-14 pt-16 pb-16 md:grid-cols-3 md:pt-24">
          {[
            ["Why we exist", "To lengthen the way people think about their health."],
            ["What we make", "Daily supplements with one main ingredient each, sold one at a time."],
            ["Who we are", `Longwave Health is marketed by ${site.company.legalName}, based in Bengaluru, India.`],
          ].map(([t, b]) => <div key={t}><h2 className="d3">{t}</h2><p className="mt-4 max-w-[24rem] text-night/75">{b}</p></div>)}
        </div>
        <div className="wrap flex flex-wrap gap-4 pb-32"><Link href="/approach" className="btn btn-night">Our approach</Link><Link href="/contact" className="btn btn-line">Contact us</Link></div>
      </section>
    </>
  );
}
