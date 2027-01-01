import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/products/index.ts";
export const metadata: Metadata = { title: "Questions" };
const general = [
  { q: "Do I need a doctor’s permission?", a: "Not always, but some people should ask first. Every product page lists who. If you take a prescribed medicine, ask." },
  { q: "Do I have to buy more than one product?", a: "No. Every product is sold on its own, and there is no programme to join." },
  { q: "Do you offer a subscription?", a: "Not at the moment. If we add one it will be a choice, and you’ll still be able to buy once." },
  { q: "Why do you ask health questions at checkout?", a: "Because some products aren’t safe for some people. If an answer worries us, we won’t sell you that product. We don’t store your answers." },
  { q: "How can I pay?", a: "We plan to take UPI, cards and net banking through Razorpay. Payment isn’t connected yet." },
  { q: "Are your products tested?", a: "We’ll say so when there is a report you can open. None are published yet." },
];
export default function Page() {
  const groups = [{ name: "Buying from us", items: general }, ...products.map((p) => ({ name: p.fullName, items: p.faqs }))];
  return (
    <div className="wrap pt-12 pb-24 md:pt-16">
      <h1 className="d2">Questions</h1>
      {groups.map((g) => (
        <section key={g.name} className="mt-16 grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16"><h2 className="d3">{g.name}</h2>
          <div className="rows">{g.items.map((f) => <details key={f.q} className="acc"><summary><span className="text-xl font-medium tracking-tight">{f.q}</span></summary><p className="max-w-[38rem] pb-6">{f.a}</p></details>)}</div></section>
      ))}
      <p className="lead mt-16">Something else? <Link href="/contact" className="link">Contact us</Link></p>
    </div>
  );
}
