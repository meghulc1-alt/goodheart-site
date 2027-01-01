import Link from "next/link";
import type { ReactNode } from "react";
import { LONG_L, LONG_L_VIEWBOX, WORDMARK, WORDMARK_VIEWBOX } from "@/lib/logo.ts";
import { rupees } from "@/lib/cart.ts";
import type { Fact } from "@/lib/products/index.ts";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} fill="none" stroke="currentColor" className={className} role="img" aria-label="Longwave">
      {WORDMARK.map(([d, w]) => <path key={d.slice(0, 20)} d={d} strokeWidth={w} />)}
    </svg>
  );
}

export function LongL({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={LONG_L_VIEWBOX} fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <path d={LONG_L[0]} strokeWidth={LONG_L[1]} />
    </svg>
  );
}

/** Shows a confirmed fact, or a clearly marked placeholder. `named` spells out what is missing, for use inside a sentence. */
export function FactText({ fact, named = false }: { fact: Fact; named?: boolean }) {
  return fact.value !== null ? <>{fact.value}</> : named ? <Tbc>{fact.pending}</Tbc> : <span className="tbc" title="Waiting for confirmation">[to be confirmed]</span>;
}

export const Tbc = ({ children }: { children: ReactNode }) => (
  <span className="tbc" title="Waiting for confirmation">[{children}: to be confirmed]</span>
);

export function Price({ fact }: { fact: Fact<number> }) {
  return fact.value !== null ? <>{rupees(fact.value)}</> : <span className="tbc" title="Waiting for confirmation">₹[price to be confirmed]</span>;
}

/** The last word opens out. Each gap is 1.4 times wider than the one before. One per page, five words at most. */
export function OpenOut({ start, word }: { start: string; word: string }) {
  return (
    <span aria-label={`${start} ${word}`} role="text" className="open-out">
      <span aria-hidden="true">{start}</span>
      <br aria-hidden="true" />
      <span aria-hidden="true" className="whitespace-nowrap">
        {[...word].map((c, i) => <span key={i} style={{ marginLeft: i ? `${(0.006 * 1.4 ** i).toFixed(4)}em` : 0 }}>{c}</span>)}
      </span>
    </span>
  );
}

/** Opening block for the inner pages. */
export function PageHead({ title, lead, tone = "salt", children }: { title: ReactNode; lead?: ReactNode; tone?: "salt" | "light" | "night" | "tide"; children?: ReactNode }) {
  const ground = { salt: "bg-salt", light: "bg-light", night: "bg-night text-salt", tide: "bg-tide" }[tone];
  return (
    <section data-head={tone} className={`${ground} relative overflow-hidden`}>
      <div className="wrap pt-12 pb-14 md:pt-20 md:pb-20">
        <h1 className="d2 max-w-[14ch]">{title}</h1>
        {lead && <p className="lead mt-7 max-w-[38rem]">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export function Crumbs({ trail }: { trail: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="small">
      <ol className="flex flex-wrap gap-x-2">
        {trail.map(([name, href], i) => (
          <li key={name} className="flex gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {href ? <Link href={href} className="hover:underline underline-offset-4">{name}</Link> : <span aria-current="page">{name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
