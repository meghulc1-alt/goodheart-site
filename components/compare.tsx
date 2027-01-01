import Link from "next/link";
import { rupees } from "@/lib/cart.ts";
import { products, type Product } from "@/lib/products/index.ts";

/** Both products, line by line. Confirmed facts only. */
export function Compare() {
  const rows: [string, (p: Product) => React.ReactNode][] = [
    ["What it is", (p) => p.glance.what],
    ["Comes from", (p) => p.glance.from],
    ["How much", (p) => p.strength.value],
    ["How you take it", (p) => p.serving.value],
    ["Studied for", (p) => p.glance.studied],
    ["Not for", (p) => p.glance.notFor],
    ["Contains", (p) => p.contains.join(", ")],
    ["Price", (p) => p.packs.map((x) => <span key={x.id} className="block">{x.label}, {rupees(x.pricePaise)}</span>)],
  ];
  const line = "grid grid-cols-2 gap-x-6 border-b border-ink/15 py-4 md:grid-cols-[11rem_1fr_1fr] md:gap-x-10";
  return (
    <table className="block w-full text-left">
      <caption className="sr-only">Longwave Natto and Longwave Lactoferrin side by side</caption>
      <thead className="block"><tr className={`${line} !border-ink`}><td className="max-md:hidden" />{products.map((p) => <th key={p.slug} scope="col" className="d3 font-normal"><Link href={`/products/${p.slug}`} className="underline-offset-4 hover:underline hover:decoration-1">{p.ingredient}</Link></th>)}</tr></thead>
      <tbody className="block">
        {rows.map(([k, v]) => <tr key={k} className={line}><th scope="row" className="font-normal text-ink/70 max-md:col-span-2 max-md:pb-1">{k}</th>{products.map((p) => <td key={p.slug} className="max-w-[26rem]">{v(p)}</td>)}</tr>)}
      </tbody>
    </table>
  );
}
