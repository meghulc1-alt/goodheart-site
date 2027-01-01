import type { Metadata } from "next";
import Link from "next/link";
import { Policy } from "@/components/legal";
import { rupees } from "@/lib/cart.ts";
import { site } from "@/lib/site.ts";
export const metadata: Metadata = { title: "Delivery" };
export default function Page() {
  const d = site.delivery;
  return (
    <Policy title="Delivery" lead="Where we deliver, how long it takes and what it costs."
      draft="Delivery times are typical for express couriers from Bengaluru. Confirm them with your courier before launch."
      sections={[
        { id: "where", title: "Where we deliver", body: <p>Across India. We don’t deliver to other countries yet. If a courier can’t reach your PIN code, we’ll tell you and refund you in full.</p> },
        { id: "time", title: "How long it takes", body: <><p>We send orders from Bengaluru within 24 hours on working days, by express courier. After that, most parcels take:</p><table className="w-full text-left"><tbody>{[["Bengaluru and other metro cities", "1 to 2 days"], ["Other cities and towns", "2 to 4 days"], ["Remote areas", "Up to 5 days or a little longer"]].map(([a, b]) => <tr key={a} className="border-t border-night/15 last:border-b"><th className="py-4 pr-4 font-normal">{a}</th><td className="py-4">{b}</td></tr>)}</tbody></table><p>These are usual times, not guarantees. Weather, holidays and local restrictions can slow a parcel down.</p></> },
        { id: "cost", title: "What it costs", body: <p>Delivery is {d.feePaise.value === 0 ? "free on every order" : rupees(d.feePaise.value ?? 0)}.</p> },
        { id: "courier", title: "Who delivers it", body: <p>An express courier. Courier partner: <span className="tbc">XXXXX</span></p> },
        { id: "late", title: "Late, lost or damaged", body: <p>Write to us within 7 days of delivery with your order number, and a photo if the pack is damaged. We’ll replace it. Please don’t use a product if its seal is broken. See <Link href="/returns" className="link">returns and refunds</Link>.</p> },
      ]} />
  );
}
