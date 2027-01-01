import Link from "next/link";
import type { ReactNode } from "react";
import { getProduct, products } from "@/lib/products/index.ts";
import { Carton } from "./carton";
import { Price } from "./ui";

/**
 * The opening picture. Both packs stand on one line, which dips once and runs on as a long arch behind them.
 * They turn to rest when the page opens, Natto in front, Lactoferrin a step back and further round.
 */
export function Arch() {
  const line = "M-3600 500H-617.3A308.65 308.65 0 0 0 0 500A500 500 0 0 1 1000 500H4200";
  const [natto, lacto] = products;
  return (
    <div className="relative aspect-[2/1.06]">
      <svg viewBox="0 0 1000 500" className="absolute inset-x-0 bottom-0 w-full overflow-visible" fill="none" aria-hidden="true">
        <path d={line} pathLength={1} className="line-draw" vectorEffect="non-scaling-stroke" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="1.25" />
      </svg>
      <div className="absolute bottom-[3.5%] left-[49%] w-[37%]"><Link href={`/products/${lacto.slug}`} aria-label={`${lacto.fullName}, ${lacto.strength.value}`} className="block"><Carton p={lacto} turn={-44} sway={3} scroll={16} hover={20} intro={-46} phase={-0.9} priority /></Link></div>
      <div className="absolute -bottom-[1%] left-[12%] w-[42%]"><Link href={`/products/${natto.slug}`} aria-label={`${natto.fullName}, ${natto.strength.value}`} className="block"><Carton p={natto} turn={-25} sway={3} scroll={16} hover={-20} intro={-62} priority /></Link></div>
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

/** Plain ground for one product. Nothing on it but the product. */
export function Stage({ slug, children, className = "" }: { slug: string; children?: ReactNode; className?: string }) {
  return <div className={`relative overflow-hidden ${className}`} style={{ background: getProduct(slug)!.colour.stage }}>{children}</div>;
}
