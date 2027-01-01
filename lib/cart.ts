import { getProduct } from "./products/index.ts";
import type { Flavour, Pack, Product, SafetyQuestion } from "./products/types.ts";

export type CartItem = { slug: string; pack: string; flavour: string; qty: number };
export type CartLine = { key: string; item: CartItem; product: Product; pack: Pack; flavour: Flavour | null; qty: number; totalPaise: number };
export const MAX_QTY = 10;
export const itemKey = (i: Pick<CartItem, "slug" | "pack" | "flavour">) => [i.slug, i.pack, i.flavour].filter(Boolean).join(":");

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(0, Math.floor(Number(n) || 0)));

/** Fills in the first size and flavour when a choice is missing or no longer sold. */
export function makeItem(slug: string, pack = "", flavour = "", qty = 1): CartItem | null {
  const p = getProduct(slug);
  if (!p) return null;
  return { slug, pack: (p.packs.find((x) => x.id === pack) ?? p.packs[0]).id, flavour: (p.flavours.find((x) => x.id === flavour) ?? p.flavours[0])?.id ?? "", qty: clamp(qty) };
}
export const setQty = (items: CartItem[], key: string, qty: number): CartItem[] =>
  items.map((i) => (itemKey(i) === key ? { ...i, qty: clamp(qty) } : i)).filter((i) => i.qty > 0);

export function addItem(items: CartItem[], item: CartItem): CartItem[] {
  const key = itemKey(item), had = items.find((i) => itemKey(i) === key);
  return had ? setQty(items, key, had.qty + item.qty) : [...items, item];
}

/** Drops anything unknown, so an old saved bag can never break the page. */
export function cleanItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.reduce<CartItem[]>((out, i) => {
    const item = typeof i?.slug === "string" ? makeItem(i.slug, String(i.pack ?? ""), String(i.flavour ?? ""), i.qty) : null;
    return item && item.qty > 0 ? addItem(out, item) : out;
  }, []);
}

export function toLines(items: CartItem[]): CartLine[] {
  return items.flatMap((item) => {
    const product = getProduct(item.slug);
    const pack = product?.packs.find((x) => x.id === item.pack);
    if (!product || !pack) return [];
    return [{ key: itemKey(item), item, product, pack, flavour: product.flavours.find((f) => f.id === item.flavour) ?? null, qty: item.qty, totalPaise: pack.pricePaise * item.qty }];
  });
}
/** "60 sachets, Real Cocoa" */
export const describe = (l: Pick<CartLine, "pack" | "flavour">) => [l.pack.label, l.flavour?.name].filter(Boolean).join(", ");

export const countItems = (items: CartItem[]) => items.reduce((n, i) => n + i.qty, 0);

/** Null until the delivery charge is set. We never show a part total as if it were the total. */
export function totals(lines: CartLine[], feePaise: number | null) {
  const subtotal = lines.reduce((n, l) => n + l.totalPaise, 0);
  return { subtotal, delivery: feePaise, total: feePaise === null ? null : subtotal + feePaise };
}

export type Answers = Record<string, "yes" | "no">;
export const answerKey = (p: Product, q: SafetyQuestion) => `${p.slug}:${q.id}`;

/** Which questions are open, and which products this customer should not buy. */
export function checkSafety(lines: CartLine[], answers: Answers) {
  const open: string[] = [];
  const stopped: { slug: string; message: string }[] = [];
  for (const product of new Set(lines.map((l) => l.product)))
    for (const q of product.safetyQuestions) {
      const a = answers[answerKey(product, q)];
      if (!a) open.push(answerKey(product, q));
      else if (a === "yes" && q.ifYes === "stop") stopped.push({ slug: product.slug, message: q.message });
    }
  return { open, stopped, clear: open.length === 0 && stopped.length === 0 };
}

export const rupees = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: paise % 100 ? 2 : 0 }).format(paise / 100);
