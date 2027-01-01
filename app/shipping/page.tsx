import type { Metadata } from "next";
import Link from "next/link";
import { Policy } from "@/components/legal";
import { FactText } from "@/components/ui";
import { rupees } from "@/lib/cart.ts";
import { liveRegions, regions } from "@/lib/regions.ts";
import { site } from "@/lib/site.ts";
export const metadata: Metadata = { title: "Delivery" };
export default function Page() {
  const d = site.delivery;
  const fee = { value: d.feePaise.value === null ? null : d.feePaise.value === 0 ? "Free" : rupees(d.feePaise.value), pending: d.feePaise.pending };
  return (
    <Policy title="Delivery" lead="Where we deliver, how long it takes and what it costs."
      draft="The marked details depend on your courier. Fill them in once in lib/site.ts and they update across the site."
      sections={[
        { id: "where", title: "Where we deliver", body: <><p>{liveRegions.length ? `We deliver to ${liveRegions.map((r) => r.name).join(", ")}.` : "We aren’t delivering anywhere yet. This list will change as each country is confirmed."}</p><table className="w-full text-left"><tbody>{regions.map((r) => <tr key={r.code} className="border-t border-night/15 last:border-b"><th className="py-4 pr-4 font-normal">{r.name}</th><td className="py-4">{r.live ? "Delivering now" : <span className="tbc">[to be confirmed]</span>}</td></tr>)}</tbody></table></> },
        { id: "time", title: "How long it takes", body: <p><FactText fact={d.time} named /></p> },
        { id: "cost", title: "What it costs", body: <p><FactText fact={fee} named /> You’ll always see the charge before you pay.</p> },
        { id: "courier", title: "Who delivers it", body: <p><FactText fact={d.courier} named /></p> },
        { id: "late", title: "Late, lost or damaged", body: <p>Tell us, with your order number and a photo if the pack is damaged. Please don’t use a product if its seal is broken. See <Link href="/returns" className="link">returns and refunds</Link>.</p> },
      ]} />
  );
}
