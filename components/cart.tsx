"use client";
import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addItem, cleanItems, countItems, describe, makeItem, MAX_QTY, rupees, setQty, toLines, totals, type CartItem, type CartLine } from "@/lib/cart.ts";
import { packImage } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";

const KEY = "lw-cart";
type Ctx = {
  ready: boolean;
  items: CartItem[];
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number, pack?: string, flavour?: string) => void;
  set: (key: string, qty: number) => void;
  /** Takes every size and flavour of one product out of the bag. */
  drop: (slug: string) => void;
  clear: () => void;
  open: () => void;
};
const CartContext = createContext<Ctx | null>(null);
export const useCart = () => useContext(CartContext)!;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [note, setNote] = useState("");
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const read = () => {
      try { setItems(cleanItems(JSON.parse(localStorage.getItem(KEY) ?? "[]"))); } catch { setItems([]); }
    };
    read();
    setReady(true);
    const sync = (e: StorageEvent) => e.key === KEY && read();
    addEventListener("storage", sync);
    return () => removeEventListener("storage", sync);
  }, []);

  const save = useCallback((next: CartItem[]) => {
    setItems(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: the cart lasts for this visit */ }
  }, []);

  const lines = useMemo(() => toLines(items), [items]);
  const open = useCallback(() => { if (!sheet.current?.open) sheet.current?.showModal(); }, []);
  const close = () => sheet.current?.close();

  const value = useMemo((): Ctx => ({
    ready, items, lines, count: countItems(items), open,
    add: (slug, qty = 1, pack, flavour) => {
      const item = makeItem(slug, pack, flavour, qty);
      if (!item) return;
      save(addItem(items, item));
      setNote(`${toLines([item])[0]?.product.fullName} is in your bag.`);
      open();
    },
    set: (key, qty) => save(setQty(items, key, qty)),
    drop: (slug) => save(items.filter((i) => i.slug !== slug)),
    clear: () => save([]),
  }), [ready, items, lines, open, save]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <p className="sr-only" role="status">{note}</p>
      <dialog ref={sheet} className="sheet" aria-labelledby="cart-title" onClick={(e) => e.target === sheet.current && close()}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-ink/15 px-7 py-5">
            <h2 id="cart-title" className="d3">Your bag</h2>
            <button onClick={close} className="-mr-3 min-h-11 px-3 font-medium">Close</button>
          </div>
          {lines.length ? (
            <>
              <div className="flex-1 overflow-y-auto px-7"><CartLines compact /></div>
              <div className="border-t border-ink/15 px-7 py-6">
                <Totals lines={lines} />
                <Link href="/checkout" onClick={close} className="btn btn-ink mt-5 w-full">Check out</Link>
                <Link href="/cart" onClick={close} className="link mt-4 block text-center">View bag</Link>
              </div>
            </>
          ) : (
            <div className="px-7 py-10">
              <p className="lead">Nothing in here yet.</p>
              <Link href="/shop" onClick={close} className="btn btn-ink mt-6">Shop products</Link>
            </div>
          )}
        </div>
      </dialog>
    </CartContext.Provider>
  );
}

export function Quantity({ value, onChange, name }: { value: number; onChange: (n: number) => void; name: string }) {
  const b = "grid size-12 place-items-center text-xl disabled:opacity-35";
  return (
    <div className="inline-flex items-center border border-[#9c9a8e]" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" className={b} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="One less">−</button>
      <span className="w-8 text-center" aria-live="polite">{value}</span>
      <button type="button" className={b} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="One more">+</button>
    </div>
  );
}

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { lines, set } = useCart();
  return (
    <ul className="divide-y divide-ink/15">
      {lines.map(({ key, product: p, pack, flavour, qty, totalPaise }) => (
        <li key={key} className="flex gap-5 py-6">
          <Link href={`/products/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`relative shrink-0 self-start overflow-hidden ${compact ? "h-32 w-[6.4rem]" : "h-40 w-32 md:h-56 md:w-44"}`} style={{ background: p.colour.stage }}>
            <Image src={packImage(p, "front")} alt="" fill sizes="180px" className="object-contain p-[8%]" />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap justify-between gap-x-4">
              <h3 className="d3"><Link href={`/products/${p.slug}`}>{p.fullName}</Link></h3>
              <span className="note">{p.code}</span>
            </div>
            <p className="small mt-1">{describe({ pack, flavour })}</p>
            <p className="mt-2 font-medium">{rupees(totalPaise)}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-4">
              <Quantity value={qty} onChange={(n) => set(key, n)} name={p.fullName} />
              <button onClick={() => set(key, 0)} className="link small min-h-11" aria-label={`Remove ${p.fullName}`}>Remove</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Totals({ lines, full = false }: { lines: CartLine[]; full?: boolean }) {
  const t = totals(lines, site.delivery.feePaise.value);
  const row = "flex justify-between gap-6 py-1";
  const unknown = <span className="tbc">XXXXX</span>;
  return (
    <dl>
      <div className={row}><dt>Subtotal</dt><dd>{rupees(t.subtotal)}</dd></div>
      <div className={row}><dt>Delivery</dt><dd>{t.delivery === null ? unknown : t.delivery === 0 ? "Free" : rupees(t.delivery)}</dd></div>
      {full && <div className={row}><dt>Taxes</dt><dd>Included in the price</dd></div>}
      <div className="mt-2 flex justify-between gap-6 border-t border-ink pt-3 text-xl font-medium ">
        <dt>Total</dt><dd>{t.total === null ? <span className="tbc">XXXXX</span> : rupees(t.total)}</dd>
      </div>
    </dl>
  );
}

/** Adds the product, or sends the customer to choose a size and flavour first. */
export function AddToCart({ slug, name, options = false, quiet = false }: { slug: string; name: string; options?: boolean; quiet?: boolean }) {
  const { add } = useCart();
  const look = quiet ? "btn btn-line" : "btn btn-ink";
  if (options) return <Link href={`/products/${slug}#choose`} className={look} aria-label={`Choose a pack: ${name}`}>Choose a pack</Link>;
  return <button type="button" onClick={() => add(slug)} className={look} aria-label={`Add to bag: ${name}`}>Add to bag</button>;
}
