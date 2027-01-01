import type { Metadata } from "next";
import { Checkout } from "@/components/checkout";
import { paymentsLive } from "@/lib/payments.ts";
export const metadata: Metadata = { title: "Checkout" };
export const dynamic = "force-dynamic";
export default function Page() {
  return <Checkout live={paymentsLive()} />;
}
