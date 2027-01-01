import Link from "next/link";
import { products } from "@/lib/products/index.ts";

/** Four promises Longwave can keep. `now` says honestly where each one stands. */
export const pillars: { title: string; body: string; now: string; see: [string, string] }[] = [
  { title: "Evidence before claims", body: "We read the studies first and write the copy second. If the trials disagree, we say so. If nobody has tested something, we say that too.", now: "In place. Every study we rely on is listed, with its limits.", see: ["Read the studies", "/science"] },
  { title: "Thoughtful formulation", body: "One main ingredient in each product, for a reason we can explain. Nothing goes in just to make the label longer.", now: "Pending. Full ingredient lists will be published before a product goes on sale.", see: ["See what’s inside", "/products/natto#formula"] },
  { title: "Verified quality", body: "We only say a batch is tested when there is a report you can open, from a named laboratory.", now: "Pending. No reports are published yet.", see: ["Check the status", "/approach#documents"] },
  { title: "Complete transparency", body: "The amount goes on the front. So does the warning. You will find both before you find the price.", now: "In place, on every pack design and every product page.", see: ["Look at a pack", "/products/lactoferrin"] },
];

/** The four rules in a row, each standing on a longer arc than the last. */
export function RulesAcross() {
  return (
    <ol className="grid gap-x-[clamp(1.25rem,2.4vw,2.5rem)] gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((p, i) => {
        const r = 34 * 1.62 ** i;
        return (
          <li key={p.title} className="flex flex-col">
            <svg viewBox="0 0 290 146" className="w-full overflow-visible max-lg:hidden" fill="none" aria-hidden="true"><path d={`M0 145A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(2 * r).toFixed(1)} 145H${i === 3 ? 3000 : 330}`} pathLength={1} className="scroll-draw" stroke="var(--color-ink)" strokeWidth="1" /></svg>
            <h3 className="d3 mt-6 max-lg:mt-0 max-lg:border-t max-lg:border-ink max-lg:pt-5">{p.title}</h3>
            <p className="mt-3">{p.body}</p>
            <p className="note mt-3">{p.now}</p>
          </li>
        );
      })}
    </ol>
  );
}

/** The four rules. Each one sits on a longer arc than the last. */
export function Principles() {
  return (
    <ol>
      {pillars.map((p, i) => {
        const r = 34 * 1.62 ** i;
        return (
          <li key={p.title} className="grid items-start gap-x-10 gap-y-3 border-t border-ink/20 py-8 md:grid-cols-[5rem_1.05fr_1fr] md:py-10 lg:grid-cols-[5rem_1.05fr_1fr_18rem]">
            <span className="d2 leading-[0.8] text-graphite" aria-hidden="true">{i + 1}</span>
            <h3 className="d2 max-w-[11ch] text-[clamp(2rem,3.1vw,3.1rem)]">{p.title}</h3>
            <div className="max-w-[30rem]"><p>{p.body}</p><p className="note mt-4">{p.now}</p><p className="mt-4"><Link href={p.see[1]} className="link font-medium">{p.see[0]}</Link></p></div>
            <svg viewBox="0 0 290 146" className="w-full self-end overflow-visible max-lg:hidden" fill="none" aria-hidden="true"><path d={`M${(289 - 2 * r).toFixed(1)} 145A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 289 145`} pathLength={1} className="scroll-draw" stroke="var(--color-ink)" strokeWidth="1.25" /></svg>
          </li>
        );
      })}
    </ol>
  );
}

const DOCS = ["Full ingredient list", "Nutrition table", "Product test report", "Batch documents", "Manufacturing site"];

/** What we can show today, product by product. Open documents first, then the ones that don't exist yet. */
export function Documents({ only }: { only?: string }) {
  const list = products.filter((p) => !only || p.slug === only);
  const cell = "py-5 pr-4 align-top";
  const open: [string, (p: (typeof list)[number]) => [string, string]][] = [
    ["Research references", (p) => [`Read ${p.evidence.studies.length} papers`, `/evidence/${p.code.toLowerCase()}`]],
    ["Safety notes", (p) => [`Read ${p.warnings.length} notes`, `/products/${p.slug}#safety`]],
    ["Back of pack, design", () => ["See it", ""]],
  ];
  return (
    <div className="scroller">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Documents available for each product</caption>
        <thead>
          <tr className="border-b border-ink"><th className="pr-4 pb-4 font-medium">Document</th>{list.map((p) => <th key={p.slug} className="pr-4 pb-4 font-medium">{list.length > 1 ? p.name : "Status"}</th>)}</tr>
        </thead>
        <tbody>
          {open.map(([d, to]) => (
            <tr key={d} className="border-b border-ink/20"><th className={`${cell} font-medium`}>{d}</th>{list.map((p) => { const [t, h] = to(p); return <td key={p.slug} className={cell}><Link className="link font-medium" href={h || `/products/${p.slug}#formula`}>{t}<span className="sr-only">, {p.name}</span></Link></td>; })}</tr>
          ))}
          {DOCS.map((d) => (
            <tr key={d} className="border-b border-ink/20"><th className={`${cell} font-normal text-ink/80`}>{d}</th>{list.map((p) => <td key={p.slug} className={cell}><span className="text-ink/75">Not published yet</span></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
