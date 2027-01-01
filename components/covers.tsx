import { arcs } from "@/lib/arcs.ts";

/** Drawn covers for the journal. Each one is a small picture of its article's idea. */
export function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  const s = { fill: "none", strokeWidth: 2.2 } as const;
  const art: Record<string, [string, React.ReactNode]> = {
    // Equal powders, unequal work.
    "what-is-an-fu": ["var(--color-black)", <g key="a" {...s} stroke="var(--color-ivory)">{Array.from({ length: 11 }, (_, i) => { const r = 15 + i * 15; return <path key={i} d={`M${220 - r} 330A${r} ${r} 0 0 1 ${220 + r} 330`} />; })}{Array.from({ length: 3 }, (_, i) => { const r = 105 + i * 30; return <path key={i} d={`M${580 - r} 330A${r} ${r} 0 0 1 ${580 + r} 330`} />; })}<path d="M0 330H800" /></g>],
    // Two lobes, each closed around one dark point.
    "holding-iron-is-not-giving-iron": ["var(--color-silver)", <g key="b" {...s} stroke="var(--color-ink)">{[[285, 215, -35], [515, 295, 145]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>{[38, 62, 86, 110].map((r) => <circle key={r} r={r} pathLength={360} strokeDasharray="338 22" transform="rotate(11)" />)}<circle r="14" fill="var(--color-ink)" stroke="none" /></g>)}</g>],
    // Five questions, each asking a little more.
    "five-questions-for-any-study": ["var(--color-mist)", <g key="c" {...s} stroke="var(--color-ink)"><path d={`M0 270H64${arcs(64, 270, 22, 5, true, 1.5)}H900`} /></g>],
  };
  const [ground, drawing] = art[slug] ?? ["var(--color-stone)", null];
  return <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={`block w-full ${className}`} style={{ background: ground }} aria-hidden="true">{drawing}</svg>;
}
