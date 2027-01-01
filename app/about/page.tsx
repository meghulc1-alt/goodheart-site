import type { Metadata } from "next";
import Link from "next/link";
import { Days } from "@/components/days";
import { Editorial } from "@/components/editorial";
import { People } from "@/components/people";
import { LongLine } from "@/components/ui";
import { site } from "@/lib/site.ts";

export const metadata: Metadata = { title: "About Longwave", description: "Why we’re called Longwave, and what we think health takes." };

export default function About() {
  return (
    <>
      <section data-head="dark" className="relative -mt-[4.5rem] overflow-clip bg-black pt-[4.5rem] text-ivory">
        <div className="wrap pt-[clamp(3.5rem,8vw,8rem)]">
          <h1 className="dx"><span className="rise"><span>Named for the</span></span><span className="rise"><span style={{ "--i": 1 } as React.CSSProperties}>slow kind of wave</span></span></h1>
          <p className="lead mt-8 max-w-[28rem] text-ivory/85">Short, choppy waves die close to the storm that made them. Long ones cross an ocean.</p>
        </div>
        <LongLine className="mt-10 mb-14 h-[7rem] md:mb-20 md:h-[16rem]" />
      </section>

      <section className="wrap grid gap-10 py-[clamp(4rem,7.5vw,7rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <h2 className="d2 max-w-[14ch]">In 1963, scientists followed a swell from New Zealand to Alaska</h2>
        <div><div className="lead max-w-[32rem] space-y-5"><p>They wanted to know how far a wave can travel. The long ones just kept going.</p><p>Health works the same way. The ten-day fix fades near the place it started. What lasts is small, repeated and a little dull.</p></div>
          <p className="note mt-7 max-w-[28rem]">Snodgrass, Groves, Hasselmann, Miller, Munk and Powers published the Pacific tracking in 1966.</p></div>
      </section>

      <section aria-labelledby="days" className="bg-silver">
        <div className="wrap py-[clamp(4rem,7.5vw,7rem)]">
          <h2 id="days" className="d1 max-w-[12ch]">Health is not a 30-day project</h2>
          <div className="mt-12 md:-mt-4"><Days /></div>
          <div className="mt-10 grid gap-x-16 gap-y-6 md:grid-cols-[1fr_1.3fr]">
            <p className="small max-w-[21rem]">Each line is thirty days. Thirty years holds about 365 of them. The heavy one is a thirty-day plan.</p>
            <p className="lead max-w-[36rem]">What you eat, how you sleep and how you move add up over the whole width of this drawing. A supplement is a small part of that. So we don’t sell resets, challenges or quick fixes.</p>
          </div>
        </div>
      </section>

      <section className="wrap py-[clamp(4rem,7.5vw,7rem)]">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <h2 className="d2">We like slow things</h2>
          <div className="lead max-w-[32rem] space-y-5"><p>Trees. Savings accounts. Friends from school.</p><p>We’ll tell you the dose. We’ll tell you who shouldn’t take it. Some days we’ll tell you nothing is happening, because nothing is.</p></div>
        </div>
        <People />
        <div className="mt-16 grid gap-x-10 gap-y-10 md:mt-24 md:grid-cols-3">
          {[
            ["Why we exist", "To lengthen the way people think about their health."],
            ["What we make", "Daily supplements with one main ingredient each, sold one at a time."],
            ["Who we are", `Longwave Health is marketed by ${site.company.legalName}, based in Bengaluru, India.`],
          ].map(([t, b]) => <div key={t} className="border-t border-ink pt-5"><h2 className="d3">{t}</h2><p className="mt-3 max-w-[24rem]">{b}</p></div>)}
        </div>
        <div className="mt-12 flex flex-wrap gap-3"><Link href="/approach" className="btn btn-ink">Our approach</Link><Link href="/contact" className="btn btn-line">Contact us</Link></div>
      </section>

      {/* Runs straight into "Go the distance." */}
      <Editorial src="ocean" look="aspect-[4/5] object-[82%_50%] md:aspect-[16/9] md:object-[50%_70%]" alt="A long, low swell crossing open sea towards the sun on the horizon" />
    </>
  );
}
