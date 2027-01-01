import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LongLine } from "@/components/ui";
import { photos } from "@/lib/photos.ts";
import { site } from "@/lib/site.ts";

export const metadata: Metadata = { title: "About Longwave", description: "Why we’re called Longwave, and what we think health takes." };

export default function About() {
  return (
    <>
      {/* Open water, edge to edge. The words sit in the sky, and the bottom padding keeps them above the wave at every width. */}
      <section data-head="clear" className="relative isolate -mt-[4.5rem] flex flex-col overflow-hidden bg-[#dbe2da] pt-[4.5rem] lg:min-h-[78vw]">
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[130vw] [mask-image:linear-gradient(to_bottom,transparent,#000_16%)] md:h-[96vw] lg:h-[78vw] lg:[mask-image:linear-gradient(to_bottom,transparent,#000_7%)]">
          <Image src={photos.ocean.src} alt={photos.ocean.alt} fill priority quality={85} sizes="(min-width: 48rem) 100vw, 110vw" className="object-cover object-top" />
        </div>
        <div className="wrap w-full pt-12 pb-[92vw] md:pt-16 md:pb-[60vw] lg:pb-[42vw]">
          <h1 className="d1"><span className="rise"><span>Named for the</span></span><span className="rise"><span style={{ "--i": 1 } as React.CSSProperties}>slow kind of wave</span></span></h1>
          <p className="lead mt-6 max-w-[27rem]">Short, choppy waves die close to the storm that made them. Long ones cross an ocean.</p>
        </div>
      </section>
      <section className="wrap py-[clamp(5rem,10vw,10rem)]">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <h2 className="d2 max-w-[14ch]">In 1963, scientists followed a swell from New Zealand to Alaska</h2>
          <div><div className="lead max-w-[32rem] space-y-5"><p>They wanted to know how far a wave can travel. The long ones just kept going.</p><p>Health works the same way. The ten-day fix fades near the place it started. What lasts is small, repeated and a little dull.</p></div>
            <p className="note mt-8 max-w-[28rem]">Snodgrass, Groves, Hasselmann, Miller, Munk and Powers published the Pacific tracking in 1966.</p></div>
        </div>
      </section>
      <section className="overflow-clip bg-sage">
        <div className="wrap pt-[clamp(5rem,10vw,10rem)]">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <h2 className="d1 max-w-[9ch]">We like slow things</h2>
            <div className="lead max-w-[32rem] space-y-5 lg:self-end"><p>Trees. Savings accounts. Friends from school.</p><p>We’ll tell you the dose. We’ll tell you who shouldn’t take it. Some days we’ll tell you nothing is happening, because nothing is.</p><p>Then one day you’ll look back at how far that is.</p></div>
          </div>
        </div>
        <LongLine className="mt-16 mb-14 h-[6rem] md:mb-20 md:h-[14rem]" />
      </section>
      <section className="wrap py-[clamp(5rem,9vw,9rem)]">
        <div className="grid gap-x-14 gap-y-12 md:grid-cols-3">
          {[
            ["Why we exist", "To lengthen the way people think about their health."],
            ["What we make", "Daily supplements with one main ingredient each, sold one at a time."],
            ["Who we are", `Longwave Health is marketed by ${site.company.legalName}, based in Bengaluru, India.`],
          ].map(([t, b]) => <div key={t} className="border-t border-ink/25 pt-6"><h2 className="d3">{t}</h2><p className="mt-4 max-w-[24rem]">{b}</p></div>)}
        </div>
        <div className="mt-16 flex flex-wrap gap-3"><Link href="/approach" className="btn btn-ink">Our approach</Link><Link href="/contact" className="btn btn-line">Contact us</Link></div>
      </section>
    </>
  );
}
