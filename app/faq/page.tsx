import type { Metadata } from "next";
import Link from "next/link";
import { Faqs, PageHead } from "@/components/ui";
import { products } from "@/lib/products/index.ts";
export const metadata: Metadata = { title: "Questions" };
const general = [
  { q: "Do I need a doctor’s permission?", a: "Not always, but some people should ask first. Every product page lists who. If you take a prescribed medicine, ask." },
  { q: "Do I have to buy more than one product?", a: "No. Every product is sold on its own." },
  { q: "What is the 90-Day Loop?", a: "A programme for Longwave Natto with a blood test before you start, 90 sachets, and a second test at Day 90. It isn’t open yet. The sachets are sold on their own, as Natto Daily." },
  { q: "Do you offer a subscription?", a: "Not at the moment. If we add one it will be a choice, and you’ll still be able to buy once." },
  { q: "Why do you ask health questions at checkout?", a: "Because some products aren’t safe for some people. If an answer worries us, we won’t sell you that product. We don’t store your answers." },
  { q: "How can I pay?", a: "In rupees, by UPI, card or net banking, through Razorpay. Payment isn’t connected yet." },
  { q: "How fast is delivery?", a: "Orders leave Bengaluru within 24 hours on working days. Metro cities usually take 1 to 2 days from there, and the rest of India 2 to 5. Delivery is free." },
  { q: "Do you deliver outside India?", a: "Not yet. We sell only in India for now." },
  { q: "Are your products tested?", a: "We’ll say so when there is a report you can open. None are published yet." },
];
export default function Page() {
  const groups = [{ name: "Buying from us", items: general }, ...products.map((p) => ({ name: p.fullName, items: p.faqs }))];
  return (
    <>
      <PageHead title="Questions" />
      <div className="wrap space-y-24 pb-32">
        {groups.map((g) => <section key={g.name} className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16"><h2 className="d2">{g.name}</h2><Faqs items={g.items} /></section>)}
        <p className="lead">Something else? <Link href="/contact" className="link">Contact us</Link></p>
      </div>
    </>
  );
}
