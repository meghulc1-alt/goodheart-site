import Link from "next/link";
import type { ReactNode } from "react";
import { getProduct, products } from "@/lib/products/index.ts";
import { Carton } from "./carton";
import { Price } from "./ui";

/** The brand line, drawn across the whole screen: a flat horizon, one dip, then one long arch with both packs under it. */
export function Arch({ priority = false, dark = false }: { priority?: boolean; dark?: boolean }) {
  const ink = dark ? "var(--color-ivory)" : "var(--color-ink)";
  const line = dark ? "M0 500A500 500 0 0 1 1000 500H4200" : "M-3600 500H-617.3A308.65 308.65 0 0 0 0 500A500 500 0 0 1 1000 500H4200";
  const [natto, lacto] = products;
  return (
    <div className="relative aspect-[2/1]">
      <svg viewBox="0 0 1000 500" className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
        <path d="M0 500A500 500 0 0 1 1000 500Z" fill={dark ? "var(--color-coal)" : "var(--color-mist)"} />
        <path d={line} pathLength={1} className="line-draw" vectorEffect="non-scaling-stroke" stroke={ink} strokeOpacity="0.42" strokeWidth="1.25" />
        <path d={line} pathLength={1} className="line-light" vectorEffect="non-scaling-stroke" stroke={ink} strokeWidth="2" />
      </svg>
      <div className="absolute bottom-[0.5%] left-[13%] w-[38%]"><Carton p={natto} turn={-34} sway={8} scroll={26} priority={priority} /></div>
      <div className="absolute bottom-[0.5%] left-[50%] w-[38%]"><Carton p={lacto} turn={-34} sway={8} scroll={26} phase={-0.9} priority={priority} /></div>
    </div>
  );
}

/** Names under the packs, on the floor of the arch. */
export function ArchLabels() {
  return (
    <ul className="grid grid-cols-2 gap-x-5 sm:pr-[11%] sm:pl-[15%]">
      {products.map((p) => (
        <li key={p.slug}>
          <Link href={`/products/${p.slug}`} className="group block py-1">
            <span className="d3 block underline-offset-4 group-hover:underline group-hover:decoration-1">{p.name}</span>
            <span className="small mt-1 block text-ink/75">{p.ingredient}, {p.strength.value?.replace(/ per .*/, "")}</span>
            <span className="small block text-ink/75"><Price p={p} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** One product on its own ground, in front of its own arch. */
export function Stage({ slug, children, className = "" }: { slug: string; children?: ReactNode; className?: string }) {
  const p = getProduct(slug)!;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: p.colour.stage }}>
      <svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-0 w-full overflow-visible" fill="none" aria-hidden="true">
        <path d="M130 400A370 370 0 0 1 870 400Z" fill="#fff" fillOpacity="0.42" />
        <path d="M-200 400H130A370 370 0 0 1 870 400H1200" pathLength={1} className="scroll-draw" stroke="var(--color-ink)" strokeOpacity="0.35" vectorEffect="non-scaling-stroke" />
      </svg>
      {children}
    </div>
  );
}
