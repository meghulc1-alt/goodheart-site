import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, Policy, UL } from "@/components/legal";
export const metadata: Metadata = { title: "Terms" };
export default function Page() {
  return (
    <Policy title="Terms" lead="The rules for using this website and buying from it."
      draft="Extended from the earlier terms to cover sales. A lawyer should check it before launch."
      sections={[
        { id: "about", title: "About these terms", body: <><p>This website is owned and run by the company below. By using it, or ordering from it, you agree to these terms.</p><CompanyDetails /></> },
        { id: "info", title: "Information, not medical advice", body: <p>Everything here is general information. It isn’t medical advice, and it doesn’t replace a doctor. Speak to your doctor before you start a supplement, especially if you are pregnant, breastfeeding, taking medicines or living with a medical condition. Please also read our <Link href="/disclaimer" className="link">health disclaimer</Link>.</p> },
        { id: "research", title: "Research on this website", body: <p>We cite the studies we summarise, so you can read the originals. Studies have limits, and a result in a study doesn’t mean you will see the same. We update our pages when the evidence changes.</p> },
        { id: "orders", title: "Orders", body: <><p>You need to be 18 or over to order. Your order is an offer to buy. We accept it when we confirm it by email. We may refuse an order if:</p><UL items={["a product is out of stock", "there is an obvious mistake in a price", "your answers to the health questions suggest a product isn’t safe for you"]} /><p>If we refuse an order you have paid for, we refund it in full.</p></> },
        { id: "price", title: "Prices and payment", body: <p>Prices are in Indian rupees and include all taxes. Any delivery charge is shown before you pay. Razorpay takes the payment.</p> },
        { id: "label", title: "Labels", body: <p>If this website and a product’s label differ, follow the label, and please tell us.</p> },
        { id: "returns", title: "Delivery and returns", body: <p>See <Link href="/shipping" className="link">delivery</Link> and <Link href="/returns" className="link">returns and refunds</Link>.</p> },
        { id: "ip", title: "Our content", body: <p>The text, design, graphics and code on this website, and the Longwave name and marks, belong to us or are used with permission. You may share pages for personal use. Please don’t copy them for commercial use without written permission.</p> },
        { id: "use", title: "Using the website properly", body: <p>Don’t use it for anything unlawful or misleading, try to break or overload it, or copy it in bulk.</p> },
        { id: "liability", title: "Our responsibility to you", body: <p>We work hard to keep this website accurate, but we can’t promise it will always be complete or free of errors. Nothing here limits any liability that can’t be limited under Indian law, or your rights as a consumer.</p> },
        { id: "law", title: "Governing law", body: <p>Indian law applies. The courts at Bengaluru, Karnataka have jurisdiction, subject to your right under consumer law to bring a claim where you live.</p> },
      ]} />
  );
}
