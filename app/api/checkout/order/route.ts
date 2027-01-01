import { NextResponse } from "next/server";
import { checkSafety, cleanItems, describe, toLines, totals, type Answers } from "@/lib/cart.ts";
import { emptyCustomer, fullPhone, validateCustomer, type Customer } from "@/lib/customer.ts";
import { createOrder, keyId, paymentsLive } from "@/lib/payments.ts";
import { getRegion } from "@/lib/regions.ts";
import { site } from "@/lib/site.ts";

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** The amount is always worked out here from the catalogue. Nothing the browser says about price is trusted. */
export async function POST(req: Request) {
  if (!paymentsLive()) return bad("Payments aren’t connected yet.", 503);

  let body: { items?: unknown; customer?: Partial<Customer>; answers?: Answers };
  try {
    body = await req.json();
  } catch {
    return bad("We couldn’t read that order.");
  }

  const lines = toLines(cleanItems(body.items));
  if (!lines.length) return bad("Your bag is empty.");
  if (lines.some((l) => !l.product.inStock)) return bad("Something in your bag is out of stock.", 409);

  const customer = Object.fromEntries(
    Object.keys(emptyCustomer).map((k) => [k, String(body.customer?.[k as keyof Customer] ?? "").slice(0, 240)]),
  ) as Customer;
  const errors = validateCustomer(customer);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Check your delivery details.", errors }, { status: 422 });
  if (!getRegion(customer.country).live) return bad(`We don’t deliver to ${getRegion(customer.country).name} yet.`, 409);
  if (!checkSafety(lines, body.answers ?? {}).clear) return bad("Answer the health questions first.", 422);

  const { total } = totals(lines, site.delivery.feePaise.value);
  if (total === null || total < 100) return bad("This order can’t be priced yet.", 409);

  const ref = `LW${Date.now().toString(36).toUpperCase()}`;
  try {
    const order = await createOrder(total, ref, {
      items: lines.map((l) => `${l.product.code} ${describe(l)} x${l.qty}`).join(", "),
      name: customer.name,
      phone: fullPhone(customer),
      email: customer.email,
      address: customer.address,
      place: [customer.city, customer.state, customer.pin, getRegion(customer.country).name].filter(Boolean).join(", "),
    });
    return NextResponse.json({ ref, orderId: order.id, amount: order.amount, keyId });
  } catch {
    return bad("The payment service didn’t answer. Nothing was charged. Please try again.", 502);
  }
}
