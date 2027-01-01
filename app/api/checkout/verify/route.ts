import { NextResponse } from "next/server";
import { verifySignature } from "@/lib/payments.ts";

/** Confirms that a payment message really came from Razorpay before we call an order paid. */
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const ok =
    b && [b.razorpay_order_id, b.razorpay_payment_id, b.razorpay_signature].every((x) => typeof x === "string") &&
    verifySignature(b.razorpay_order_id, b.razorpay_payment_id, b.razorpay_signature);
  return NextResponse.json({ paid: Boolean(ok) }, { status: ok ? 200 : 400 });
}
