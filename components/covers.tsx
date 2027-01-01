import Image from "next/image";
import Link from "next/link";
import { arcs } from "@/lib/arcs.ts";
import type { Post } from "@/lib/journal.ts";
import { photos, type Photo } from "@/lib/photos.ts";

const s = { fill: "none", strokeWidth: 2.2 } as const;
/** Each article has its own kind of cover: a photograph, a drawing, or type alone. */
const PHOTO: Record<string, [Photo, string]> = {
  "breakfast-tied-in-straw": [photos.table, "50% 50%"],
  "five-questions-for-any-study": [photos.reading, "42% 60%"],
};
const DRAWN: Record<string, [string, React.ReactNode]> = {
  // Equal powders, unequal work.
  "what-is-an-fu": ["var(--color-black)", <g key="a" {...s} stroke="var(--color-ivory)">{Array.from({ length: 11 }, (_, i) => { const r = 15 + i * 15; return <path key={i} d={`M${220 - r} 330A${r} ${r} 0 0 1 ${220 + r} 330`} />; })}{Array.from({ length: 3 }, (_, i) => { const r = 105 + i * 30; return <path key={i} d={`M${580 - r} 330A${r} ${r} 0 0 1 ${580 + r} 330`} />; })}<path d="M-400 330H1200" /></g>],
  // Two lobes, each closed around one dark point.
  "holding-iron-is-not-giving-iron": ["var(--color-silver)", <g key="b" {...s} stroke="var(--color-ink)">{[[285, 215, -35], [515, 295, 145]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>{[38, 62, 86, 110].map((r) => <circle key={r} r={r} pathLength={360} strokeDasharray="338 22" transform="rotate(11)" />)}<circle r="14" fill="var(--color-ink)" stroke="none" /></g>)}</g>],
};

export function Cover({ slug, className = "", sizes = "92vw", priority = false }: { slug: string; className?: string; sizes?: string; priority?: boolean }) {
  const photo = PHOTO[slug];
  if (photo) return <div className={`relative overflow-clip bg-black ${className}`}><Image src={photo[0].src} alt="" fill quality={85} sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: photo[1] }} /></div>;
  if (slug === "start-with-the-back") return (
    // The front of a pack, seen from the back: the words are the picture.
    <div className={`type-cover relative overflow-clip bg-white ${className}`} aria-hidden="true"><span className="front">Per serving</span></div>
  );
  const [ground, drawing] = DRAWN[slug] ?? ["var(--color-stone)", <path key="d" {...s} stroke="var(--color-ink)" d={`M0 270H64${arcs(64, 270, 22, 5, true, 1.5)}H900`} />];
  return <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={`block w-full ${className}`} style={{ background: ground }} aria-hidden="true">{drawing}</svg>;
}
export const coverCredit = (slug: string) => PHOTO[slug]?.[0];
export const coverAlt = (slug: string) => PHOTO[slug]?.[0].alt;

/** One article on a shelf. The picture is always 5 by 4, whatever is in it. */
export function PostCard({ p, sizes, h: H = "h3" }: { p: Post; sizes?: string; h?: "h2" | "h3" }) {
  return (
    <article>
      <Link href={`/journal/${p.slug}`} className="group block">
        <div className="overflow-clip"><Cover slug={p.slug} sizes={sizes} className="aspect-[5/4] transition-transform duration-[1.2s] ease-(--ease-long) group-hover:scale-[1.025]" /></div>
        <p className="small mt-5 flex justify-between gap-4"><span className="font-medium">{p.category}</span><span>{p.minutes} min read</span></p>
        <H className="d3 mt-3 max-w-[17ch] text-[clamp(1.7rem,2.3vw,2.25rem)] decoration-1 underline-offset-[0.14em] group-hover:underline">{p.title}</H>
        <p className="mt-3 max-w-[28rem]">{p.summary}</p>
      </Link>
    </article>
  );
}
