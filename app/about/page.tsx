import type { Metadata } from "next";
import Link from "next/link";
import { LongL, OpenOut } from "@/components/ui";
import { Wave } from "@/components/wave";
import { site } from "@/lib/site.ts";

export const metadata: Metadata = { title: "About Longwave", description: "Why we’re called Longwave, and what we think health takes." };

export default function About() {
  return (
    <>
      <section data-head="night" className="overflow-hidden bg-night text-salt">
        <div className="wrap pt-12 md:pt-20">
          <h1 className="d2 max-w-[17ch]">In 1963, scientists followed a swell from New Zealand to Alaska.</h1>
          <p className="lead mt-8 max-w-[36rem]">Short, choppy waves die close to the storm that made them. Long ones cross an ocean.</p>
        </div>
        <div className="my-10 h-64 md:my-14 md:h-[24rem]"><Wave color="#F2B690" lines={20} draw stretch weight={2} swing={0.2} /></div>
        <p className="small wrap pb-10 opacity-80">Snodgrass, Groves, Hasselmann, Miller, Munk and Powers published the Pacific tracking in 1966. The fieldwork was in 1963.</p>
      </section>

      <section className="band bg-light">
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <h2 className="d2">Distance belongs to the wave that takes its time</h2>
          <div className="lead space-y-5 self-end">
            <p>Health works the same way. The ten-day fix fades near the place it started. What lasts is small, repeated and a little dull.</p>
            <p>So we named a company after the slow kind of wave, and tried to build one that behaves like it.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 md:grid-cols-3">
          {[
            ["Why we exist", "To lengthen the way people think about their health."],
            ["What we make", "Daily supplements with one main ingredient each, sold one at a time."],
            ["What we promise", "Nothing overnight. Everything in writing: what’s in it, how much, and who should ask first."],
          ].map(([t, b]) => <div key={t} className="border-t-[1.5px] border-night pt-5"><h2 className="text-xl font-semibold tracking-tight">{t}</h2><p className="lead mt-3">{b}</p></div>)}
        </div>
      </section>

      <section className="band bg-red">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="d2">We like slow things</h2>
          <div className="lead space-y-5">
            <p>Tides. Trees. Savings accounts. Friends from school.</p>
            <p>We’ll tell you the dose. We’ll tell you who shouldn’t take it. Some days we’ll tell you nothing is happening, because nothing is.</p>
            <p>Then one day you’ll look back at how far that is.</p>
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_1.6fr]">
          <h2 className="d3">The company</h2>
          <p className="max-w-[40rem]">Longwave Health is marketed by {site.company.legalName}, based in Whitefield, Bengaluru. <Link href="/contact" className="link">Company details and contact</Link></p>
        </div>
      </section>

      <section className="overflow-hidden bg-night text-salt"><div className="wrap flex flex-wrap items-end justify-between gap-10 py-20"><p className="d1"><OpenOut start="Go the" word="distance." /></p><LongL className="w-20 text-light" /></div></section>
    </>
  );
}
