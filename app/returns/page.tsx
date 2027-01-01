import type { Metadata } from "next";
import Link from "next/link";
import { Policy } from "@/components/legal";
import { FactText } from "@/components/ui";
import { site } from "@/lib/site.ts";
export const metadata: Metadata = { title: "Returns and refunds" };
export default function Page() {
  return (
    <Policy title="Returns and refunds" lead="What happens when something isn’t right."
      draft="We haven’t set a return window or refund time yet, so they’re marked. A lawyer should check this page before launch."
      sections={[
        { id: "wrong", title: "Wrong, damaged or faulty", body: <p>If we send the wrong thing, or it arrives damaged or faulty, tell us within 7 days of delivery, with a photo. We’ll replace it or refund it. You won’t pay to send it back.</p> },
        { id: "cancel", title: "Cancel before we send it", body: <p>You can cancel any time before your order leaves us, for a full refund.</p> },
        { id: "mind", title: "Changed your mind", body: <p>Return window for unopened packs: <FactText fact={site.returns.window} /></p> },
        { id: "opened", title: "Opened packs", body: <p>We can’t resell an opened food product. If you have a concern about its quality, or you felt unwell, stop taking it and contact us.</p> },
        { id: "refund", title: "When you get your money", body: <p>Refunds go back to the way you paid. Time taken: <FactText fact={site.returns.refundTime} /></p> },
        { id: "how", title: "How to start", body: <p><Link href="/contact" className="link">Contact us</Link> with your order number. Tell us what happened, and we’ll take it from there.</p> },
      ]} />
  );
}
