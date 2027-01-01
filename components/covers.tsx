import Link from "next/link";
import { arcs } from "@/lib/arcs.ts";
import type { Post } from "@/lib/journal.ts";

const s = { fill: "none", strokeWidth: 2.2 } as const;
/** Cooked beans in a sheaf of straw, tied once. `ground` is the colour behind the line, so the beans sit in front of the straw. */
const BEANS = [[120, 250, -12], [178, 214, 20], [182, 286, -24], [238, 246, 8], [292, 210, -18], [296, 284, 24], [350, 248, -6], [402, 220, 16], [404, 280, -14], [64, 222, 14], [66, 282, -10]];
const Straw = ({ ground }: { ground: string }) => <g {...s} strokeWidth={1.8}>{Array.from({ length: 23 }, (_, i) => { const k = (i - 11) / 11, y = 250 + k * 15, b = 250 + k * 150 * Math.sqrt(1.02 - k * k * 0.25); return <path key={i} d={`M-900 ${250 + k * 62}H-60C90 ${b} 300 ${b} 470 ${250 + k * 74}S560 ${y} 590 ${y}S700 ${250 + k * 70} 880 ${250 + k * 128}T1900 ${250 + k * 190}`} />; })}<path d="M582 228V272M590 226V274M598 228V272" strokeWidth={3} />{BEANS.map(([x, y, a]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={33} ry={23} transform={`rotate(${a} ${x} ${y})`} fill={ground} />)}</g>;
/** Each article has its own kind of cover: a drawing of its idea, or type alone. */
const DRAWN: Record<string, [string, React.ReactNode]> = {
  "breakfast-tied-in-straw": ["var(--color-mist)", <g key="s" stroke="var(--color-ink)"><Straw ground="var(--color-mist)" /></g>],
  // Equal powders, unequal work.
  "what-is-an-fu": ["var(--color-black)", <g key="a" {...s} stroke="var(--color-ivory)">{Array.from({ length: 11 }, (_, i) => { const r = 15 + i * 15; return <path key={i} d={`M${220 - r} 330A${r} ${r} 0 0 1 ${220 + r} 330`} />; })}{Array.from({ length: 3 }, (_, i) => { const r = 105 + i * 30; return <path key={i} d={`M${580 - r} 330A${r} ${r} 0 0 1 ${580 + r} 330`} />; })}<path d="M-400 330H1200" /></g>],
  // Two lobes, each closed around one dark point.
  "holding-iron-is-not-giving-iron": ["var(--color-silver)", <g key="b" {...s} stroke="var(--color-ink)">{[[285, 215, -35], [515, 295, 145]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>{[38, 62, 86, 110].map((r) => <circle key={r} r={r} pathLength={360} strokeDasharray="338 22" transform="rotate(11)" />)}<circle r="14" fill="var(--color-ink)" stroke="none" /></g>)}</g>],
};

/** The same drawing, for dark ground. */
export const StrawOnDark = ({ className = "" }: { className?: string }) => <svg viewBox="-60 80 940 340" preserveAspectRatio="xMidYMid slice" className={className} stroke="var(--color-ivory)" aria-hidden="true"><Straw ground="var(--color-black)" /></svg>;

export function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  if (slug === "five-questions-for-any-study") return (
    <div className={`five relative overflow-clip bg-ivory ${className}`} aria-hidden="true">{"?????".split("").map((c, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>)}</div>
  );
  if (slug === "start-with-the-back") return (
    // The front of a pack, seen from the back: the words are the picture.
    <div className={`type-cover relative overflow-clip bg-white ${className}`} aria-hidden="true"><span className="front">Per serving</span></div>
  );
  const [ground, drawing] = DRAWN[slug] ?? ["var(--color-stone)", <path key="d" {...s} stroke="var(--color-ink)" d={`M0 270H64${arcs(64, 270, 22, 5, true, 1.5)}H900`} />];
  return <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={`block w-full ${className}`} style={{ background: ground }} aria-hidden="true">{drawing}</svg>;
}
/** One article on a shelf. The picture is always 5 by 4, whatever is in it. */
export function PostCard({ p, h: H = "h3" }: { p: Post; h?: "h2" | "h3" }) {
  return (
    <article>
      <Link href={`/journal/${p.slug}`} className="group block">
        <div className="overflow-clip"><Cover slug={p.slug} className="aspect-[5/4] transition-transform duration-[1.2s] ease-(--ease-long) group-hover:scale-[1.025]" /></div>
        <p className="small mt-5 flex justify-between gap-4"><span className="font-medium">{p.category}</span><span>{p.minutes} min read</span></p>
        <H className="d3 mt-3 max-w-[17ch] text-[clamp(1.7rem,2.3vw,2.25rem)] decoration-1 underline-offset-[0.14em] group-hover:underline">{p.title}</H>
        <p className="mt-3 max-w-[28rem]">{p.summary}</p>
      </Link>
    </article>
  );
}
