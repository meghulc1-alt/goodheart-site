import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { products } from "./products/index.ts";
import { liveRegions } from "./regions.ts";
import { site } from "./site.ts";

/**
 * Razorpay, called directly over its REST API. Razorpay's checkout covers UPI, cards and net banking.
 * Payments switch on by themselves once all of these are true:
 *   1. RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are set in Vercel
 *   2. the FSSAI licence number is set in lib/site.ts and on every product
 *   3. the delivery charge is set in lib/site.ts
 *   4. at least one country is live in lib/regions.ts
 */
export const keyId = process.env.RAZORPAY_KEY_ID ?? "";
const secret = process.env.RAZORPAY_KEY_SECRET ?? "";

export const paymentsLive = () =>
  Boolean(keyId && secret) &&
  liveRegions.length > 0 &&
  site.delivery.feePaise.value !== null &&
  site.company.fssai.value !== null &&
  products.filter((p) => p.inStock).every((p) => p.licence.value !== null);

export async function createOrder(amountPaise: number, receipt: string, notes: Record<string, string>) {
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${Buffer.from(`${keyId}:${secret}`).toString("base64")}`,
    },
    body: JSON.stringify({ amount: amountPaise, currency: "INR", receipt, notes }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Razorpay answered ${res.status}`);
  return (await res.json()) as { id: string; amount: number };
}

export function verifySignature(orderId: string, paymentId: string, signature: string) {
  if (!secret) return false;
  const want = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(want);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
