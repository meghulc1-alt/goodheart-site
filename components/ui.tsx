import Link from "next/link";
import type { ReactNode } from "react";
import { arcs } from "@/lib/arcs.ts";
import { rupees } from "@/lib/cart.ts";
import { SYMBOL, SYMBOL_VIEWBOX, WORDMARK, WORDMARK_VIEWBOX } from "@/lib/logo.ts";
import { fromPrice, type Fact, type Product } from "@/lib/products/index.ts";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} fill="none" className={className} role="img" aria-label="Longwave">
      {WORDMARK.map(([d, w]) => <path key={d.slice(0, 24)} d={d} {...(w ? { stroke: "currentColor", strokeWidth: w } : { fill: "currentColor" })} />)}
    </svg>
  );
}

/** One line, three arcs, each longer than the last. */
export function Symbol({ className = "" }: { className?: string }) {
  return <svg viewBox={SYMBOL_VIEWBOX} fill="none" stroke="currentColor" className={className} aria-hidden="true"><path d={SYMBOL[0]} strokeWidth={SYMBOL[1]} /></svg>;
}

/** Shows a confirmed fact, or XXXXX while we wait for it. `named` spells out what is missing, for use inside a sentence. */
export function FactText({ fact, named = false }: { fact: Fact; named?: boolean }) {
  return fact.value !== null ? <>{fact.value}</> : <>{named && `${fact.pending}: `}<span className="tbc" title={`${fact.pending}: to be confirmed`}>XXXXX</span></>;
}

export function Price({ p }: { p: Product }) {
  return <>{p.packs.length > 1 && "From "}{rupees(fromPrice(p))}</>;
}

/** Opening block for the inner pages. The line runs in from the title and leaves in longer and longer arcs. */
export function PageHead({ title, lead }: { title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="relative overflow-clip">
      <div className="absolute right-0 bottom-9 w-[46%] overflow-clip max-lg:hidden"><LongLine className="h-[9.5rem]" /></div>
      <div className="wrap relative pt-12 pb-12 md:pt-20 md:pb-16">
        <h1 className="d1 max-w-[15ch]"><span className="rise"><span>{title}</span></span></h1>
        {lead && <p className="lead mt-6 max-w-[34rem]">{lead}</p>}
      </div>
    </div>
  );
}

export function Crumbs({ trail }: { trail: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="note">
      <ol className="flex flex-wrap gap-x-2">
        {trail.map(([name, href], i) => (
          <li key={name} className="flex gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {href ? <Link href={href} className="underline-offset-4 hover:underline">{name}</Link> : <span aria-current="page">{name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="rows">
      {items.map((f) => <details key={f.q} className="acc"><summary><span className="q">{f.q}</span></summary><p className="max-w-[36rem] pb-8">{f.a}</p></details>)}
    </div>
  );
}

/** The brand line across a page: flat from the left edge, then three arcs, each 1.62 times longer than the last. */
export function LongLine({ className = "" }: { className?: string }) {
  const d = `M-4000 90H520${arcs(520, 90, 34, 3)}H6000`;
  return (
    <svg viewBox="0 0 1000 150" preserveAspectRatio="xMaxYMid meet" className={`block w-full overflow-visible ${className}`} fill="none" stroke="currentColor" aria-hidden="true">
      <path d={d} vectorEffect="non-scaling-stroke" strokeWidth="1.25" opacity="0.38" />
      <path d={`M520 90${arcs(520, 90, 34, 3)}`} pathLength={1} className="line-light" vectorEffect="non-scaling-stroke" strokeWidth="2" />
    </svg>
  );
}
