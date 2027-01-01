import { products } from "@/lib/products/index.ts";

/** Four promises Longwave can keep. Status says honestly where each one stands. */
export const pillars = [
  { title: "Evidence before claims", body: "We read the studies first and write the copy second. If the trials disagree, we say so. If nobody has tested something, we say that too.", now: "In place. Every study we rely on is listed, with its limits." },
  { title: "Thoughtful formulation", body: "One main ingredient in each product, for a reason we can explain. Nothing goes in just to make the label longer.", now: "Full ingredient lists are published here before a product goes on sale." },
  { title: "Verified quality", body: "We only say a batch is tested when there is a report you can open, from a named laboratory.", now: "No reports are published yet. We’ll add them here when they exist." },
  { title: "Complete transparency", body: "The amount goes on the front. So does the warning. You will find both before you find the price.", now: "In place on every pack design and every product page." },
];

/** Each line is 1.4 times longer than the one above it. */
export function Standard({ detail = false }: { detail?: boolean }) {
  return (
    <ol className="rows">
      {pillars.map((p, i) => {
        const cycles = 7 / 1.9 ** i;
        const d = Array.from({ length: 241 }, (_, k) => `${k ? "L" : "M"}${k * 2} ${(40 - 30 * Math.cos((k / 240) * Math.PI * 2 * cycles)).toFixed(1)}`).join("");
        return (
          <li key={p.title} className="grid items-center gap-x-12 gap-y-4 py-9 lg:grid-cols-[1.1fr_0.9fr_1.4fr]">
            <h3 className="d3">{p.title}</h3>
            <svg viewBox="0 4 480 72" className="h-14 w-full text-light" preserveAspectRatio="none" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg>
            <div><p className="lead">{p.body}</p>{detail && <p className="mt-3 opacity-80">{p.now}</p>}</div>
          </li>
        );
      })}
    </ol>
  );
}

const DOCS = ["Full ingredient list", "Nutrition table", "Product test report", "Batch documents", "Manufacturing site"];

/** What we can show today, product by product. */
export function Documents({ only }: { only?: string }) {
  const list = products.filter((p) => !only || p.slug === only);
  return (
    <div className="scroller">
      <table className="w-full border-collapse text-left" style={{ minWidth: list.length > 2 ? `${9 + list.length * 9}rem` : undefined }}>
        <caption className="sr-only">Documents available for each product</caption>
        <thead>
          <tr className="border-y-[1.5px] border-current"><th className="py-3 pr-4 font-semibold">Document</th>{list.map((p) => <th key={p.slug} className="py-3 pr-4 font-semibold">{p.fullName}</th>)}</tr>
        </thead>
        <tbody>
          <tr className="border-b-[1.5px] border-current"><th className="py-3.5 pr-4 font-normal">Studies and their limits</th>{list.map((p) => <td key={p.slug} className="py-3.5 pr-4"><a className="link font-medium" href={`/evidence/${p.code.toLowerCase()}`}>Read</a></td>)}</tr>
          {DOCS.map((d) => (
            <tr key={d} className="border-b-[1.5px] border-current"><th className="py-3.5 pr-4 font-normal">{d}</th>{list.map((p) => <td key={p.slug} className="py-3.5 pr-4"><span className="tbc">{d === "Batch documents" ? "[first batch]" : "[not yet]"}</span></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
