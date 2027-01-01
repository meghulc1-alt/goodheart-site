import { getProduct } from "./products/index.ts";
import type { Product, SafetyQuestion } from "./products/types.ts";

export type CartItem = { slug: string; qty: number };
export type CartLine = { product: Product; qty: number; totalPaise: number | null };
export const MAX_QTY = 10;

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(0, Math.floor(Number(n) || 0)));

export function setQty(items: CartItem[], slug: string, qty: number): CartItem[] {
  const q = clamp(qty);
  if (q === 0) return items.filter((i) => i.slug !== slug);
  return items.some((i) => i.slug === slug)
    ? items.map((i) => (i.slug === slug ? { ...i, qty: q } : i))
    : [...items, { slug, qty: q }];
}

export function addItem(items: CartItem[], slug: string, qty = 1): CartItem[] {
  return setQty(items, slug, (items.find((i) => i.slug === slug)?.qty ?? 0) + qty);
}

/** Drops anything unknown, so an old saved cart can never break the page. */
export function cleanItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.reduce<CartItem[]>((out, i) => {
    const qty = clamp(i?.qty);
    return typeof i?.slug === "string" && getProduct(i.slug) && qty > 0 ? setQty(out, i.slug, qty) : out;
  }, []);
}

export function toLines(items: CartItem[]): CartLine[] {
  return items.flatMap(({ slug, qty }) => {
    const product = getProduct(slug);
    if (!product) return [];
    const price = product.pricePaise.value;
    return [{ product, qty, totalPaise: price === null ? null : price * qty }];
  });
}

export const countItems = (items: CartItem[]) => items.reduce((n, i) => n + i.qty, 0);

/** Null when any price or the delivery charge is still to be confirmed. We never show a part total as if it were the total. */
export function totals(lines: CartLine[], feePaise: number | null) {
  const subtotal = lines.some((l) => l.totalPaise === null)
    ? null
    : lines.reduce((n, l) => n + (l.totalPaise ?? 0), 0);
  return { subtotal, delivery: feePaise, total: subtotal === null || feePaise === null ? null : subtotal + feePaise };
}

export type Answers = Record<string, "yes" | "no">;
export const answerKey = (p: Product, q: SafetyQuestion) => `${p.slug}:${q.id}`;

/** Which questions are open, and which products this customer should not buy. */
export function checkSafety(lines: CartLine[], answers: Answers) {
  const open: string[] = [];
  const stopped: { slug: string; message: string }[] = [];
  for (const { product } of lines)
    for (const q of product.safetyQuestions) {
      const a = answers[answerKey(product, q)];
      if (!a) open.push(answerKey(product, q));
      else if (a === "yes" && q.ifYes === "stop") stopped.push({ slug: product.slug, message: q.message });
    }
  return { open, stopped, clear: open.length === 0 && stopped.length === 0 };
}

export const rupees = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: paise % 100 ? 2 : 0 }).format(paise / 100);
