import Link from "next/link";
import type { ReactNode } from "react";
import { rupees } from "@/lib/cart.ts";
import { WORDMARK, WORDMARK_VIEWBOX } from "@/lib/logo.ts";
import { fromPrice, type Fact, type Product } from "@/lib/products/index.ts";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} fill="none" stroke="currentColor" className={className} role="img" aria-label="Longwave">
      {WORDMARK.map(([d, w]) => <path key={d.slice(0, 20)} d={d} strokeWidth={w} />)}
    </svg>
  );
}

/** Shows a confirmed fact, or XXXXX while we wait for it. `named` spells out what is missing, for use inside a sentence. */
export function FactText({ fact, named = false }: { fact: Fact; named?: boolean }) {
  return fact.value !== null ? <>{fact.value}</> : <>{named && `${fact.pending}: `}<span className="tbc" title={`${fact.pending}: to be confirmed`}>XXXXX</span></>;
}

export function Price({ p }: { p: Product }) {
  return <>{p.packs.length > 1 && "From "}{rupees(fromPrice(p))}</>;
}

/** Opening block for the inner pages. */
export function PageHead({ title, lead }: { title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="wrap pt-16 pb-16 md:pt-28 md:pb-24">
      <h1 className="d1 max-w-[14ch]">{title}</h1>
      {lead && <p className="lead mt-8 max-w-[36rem]">{lead}</p>}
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
