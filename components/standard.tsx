import { products } from "@/lib/products/index.ts";

/** Four promises Longwave can keep. `now` says honestly where each one stands. */
export const pillars = [
  { title: "Evidence before claims", body: "We read the studies first and write the copy second. If the trials disagree, we say so. If nobody has tested something, we say that too.", now: "In place. Every study we rely on is listed, with its limits." },
  { title: "Thoughtful formulation", body: "One main ingredient in each product, for a reason we can explain. Nothing goes in just to make the label longer.", now: "Pending. Full ingredient lists will be published before a product goes on sale." },
  { title: "Verified quality", body: "We only say a batch is tested when there is a report you can open, from a named laboratory.", now: "Pending. No reports are published yet." },
  { title: "Complete transparency", body: "The amount goes on the front. So does the warning. You will find both before you find the price.", now: "In place, on every pack design and every product page." },
];

const DOCS = ["Full ingredient list", "Nutrition table", "Product test report", "Batch documents", "Manufacturing site"];

/** What we can show today, product by product. */
export function Documents({ only }: { only?: string }) {
  const list = products.filter((p) => !only || p.slug === only);
  const cell = "py-5 pr-4 font-normal align-top";
  return (
    <div className="scroller">
      <table className="w-full border-collapse text-left" style={{ minWidth: list.length > 2 ? `${9 + list.length * 9}rem` : undefined }}>
        <caption className="sr-only">Documents available for each product</caption>
        <thead>
          <tr className="border-b border-night"><th className="pr-4 pb-4 font-medium">Document</th>{list.map((p) => <th key={p.slug} className="pr-4 pb-4 font-medium">{list.length > 1 ? p.name : "Status"}</th>)}</tr>
        </thead>
        <tbody>
          <tr className="border-b border-night/15"><th className={cell}>Studies and their limits</th>{list.map((p) => <td key={p.slug} className={cell}><a className="link" href={`/evidence/${p.code.toLowerCase()}`}>Read</a></td>)}</tr>
          {DOCS.map((d) => (
            <tr key={d} className="border-b border-night/15"><th className={cell}>{d}</th>{list.map((p) => <td key={p.slug} className={cell}><span className="tbc">[pending]</span></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
