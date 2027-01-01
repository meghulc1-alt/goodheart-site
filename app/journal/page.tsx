import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PostCard } from "@/components/covers";
import { Shelf } from "@/components/shelf";
import { posts } from "@/lib/journal.ts";
import { photos } from "@/lib/photos.ts";
export const metadata: Metadata = { title: "Journal", description: "Short, plain explanations of supplements and the science behind them." };

export default function Journal() {
  const [lead, ...rest] = posts;
  return (
    <>
      {/* The cover. The newest story, full width, under the name of the publication. */}
      <section data-head="dark" className="relative isolate -mt-[4.5rem] flex min-h-[max(40rem,calc(100svh-2.25rem))] flex-col justify-between overflow-clip bg-black pt-[4.5rem] text-ivory">
        <Image src={photos.table.src} alt={photos.table.alt} fill priority quality={85} sizes="(min-width: 48rem) 100vw, 190vw" className="-z-20 object-cover object-[55%_50%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/70 via-black/20 via-45% to-black/80" />
        <div className="wrap pt-[clamp(1.5rem,3vw,3rem)]"><h1 className="dx text-[clamp(5rem,20.5vw,20rem)] leading-[0.8]"><span className="rise"><span>Journal</span></span></h1></div>
        <div className="wrap pb-[clamp(2rem,4vw,3.75rem)]">
          <Link href={`/journal/${lead.slug}`} className="group grid items-end gap-x-16 gap-y-5 md:grid-cols-[1.5fr_1fr]">
            <div><p className="small"><span className="font-medium">{lead.category}</span><span className="ml-5">{lead.minutes} min read</span></p><h2 className="d1 mt-3 max-w-[12ch] decoration-1 underline-offset-[0.1em] group-hover:underline">{lead.title}</h2></div>
            <p className="lead max-w-[27rem] md:pb-3">{lead.summary}</p>
          </Link>
        </div>
      </section>
      <div className="wrap pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(5rem,9vw,9rem)]">
        <p className="say mb-[clamp(2.5rem,5vw,4.5rem)] max-w-[25em]">Short reading on what goes into supplements, what goes onto labels, and how to tell a good study from a loud one.</p>
        <Shelf items={[...rest, lead].map((p) => ({ slug: p.slug, category: p.category, onCover: p === lead, card: <PostCard p={p} h="h2" sizes="(min-width: 40rem) 46vw, 92vw" /> }))} />
      </div>
    </>
  );
}
