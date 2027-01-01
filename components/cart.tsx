"use client";
import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addItem, cleanItems, countItems, MAX_QTY, rupees, setQty, toLines, totals, type CartItem, type CartLine } from "@/lib/cart.ts";
import { site } from "@/lib/site.ts";
import { Tbc } from "./ui";

const KEY = "lw-cart";
type Ctx = {
  ready: boolean;
  items: CartItem[];
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  set: (slug: string, qty: number) => void;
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

  const value: Ctx = {
    ready, items, lines, count: countItems(items), open,
    add: (slug, qty = 1) => {
      const next = addItem(items, slug, qty);
      save(next);
      setNote(`${toLines([{ slug, qty }])[0]?.product.fullName} is in your cart.`);
      open();
    },
    set: (slug, qty) => save(setQty(items, slug, qty)),
    clear: () => save([]),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      <p className="sr-only" role="status">{note}</p>
      <dialog ref={sheet} className="sheet" aria-labelledby="cart-title" onClick={(e) => e.target === sheet.current && close()}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b-[1.5px] border-night px-6 py-4">
            <h2 id="cart-title" className="text-2xl">Your cart</h2>
            <button onClick={close} className="-mr-3 min-h-11 px-3 font-medium">Close</button>
          </div>
          {lines.length ? (
            <>
              <div className="flex-1 overflow-y-auto px-6"><CartLines compact /></div>
              <div className="border-t-[1.5px] border-night px-6 py-5">
                <Totals lines={lines} />
                <Link href="/checkout" onClick={close} className="btn btn-night mt-5 w-full">Check out</Link>
                <Link href="/cart" onClick={close} className="link mt-4 block text-center">View cart</Link>
              </div>
            </>
          ) : (
            <div className="px-6 py-10">
              <p className="lead">Nothing in here yet.</p>
              <Link href="/shop" onClick={close} className="btn btn-night mt-6">Shop products</Link>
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
    <div className="inline-flex items-center border-[1.5px] border-current" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" className={b} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="One less">−</button>
      <span className="mono w-8 text-center" aria-live="polite">{value}</span>
      <button type="button" className={b} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="One more">+</button>
    </div>
  );
}

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { lines, set } = useCart();
  return (
    <ul className="divide-y-[1.5px] divide-night">
      {lines.map(({ product: p, qty, totalPaise }) => (
        <li key={p.slug} className="flex gap-5 py-6">
          <Link href={`/products/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`relative shrink-0 ${compact ? "h-32 w-24" : "h-44 w-32 md:h-52 md:w-40"}`} style={{ background: p.colour.ground }}>
            <Image src={`/packs/${p.code.toLowerCase()}-front.webp`} alt="" fill sizes="160px" className="object-contain p-1" />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap justify-between gap-x-4">
              <h3 className="text-xl leading-tight tracking-tight"><Link href={`/products/${p.slug}`}>{p.fullName}</Link></h3>
              <span className="mono small">{p.code}</span>
            </div>
            <p className="small mt-1">{p.ingredient}. {p.packSize.value ?? <Tbc>{p.packSize.pending}</Tbc>}</p>
            <p className="mt-2 font-medium">{totalPaise === null ? <span className="tbc font-normal">₹[price to be confirmed]</span> : rupees(totalPaise)}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-4">
              <Quantity value={qty} onChange={(n) => set(p.slug, n)} name={p.fullName} />
              <button onClick={() => set(p.slug, 0)} className="link small min-h-11" aria-label={`Remove ${p.fullName}`}>Remove</button>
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
  const unknown = <span className="tbc">[to be confirmed]</span>;
  return (
    <dl>
      <div className={row}><dt>Subtotal</dt><dd>{t.subtotal === null ? unknown : rupees(t.subtotal)}</dd></div>
      <div className={row}><dt>Delivery</dt><dd>{t.delivery === null ? unknown : t.delivery === 0 ? "Free" : rupees(t.delivery)}</dd></div>
      {full && <div className={row}><dt>GST</dt><dd>Included in the price</dd></div>}
      <div className="mt-2 flex justify-between gap-6 border-t-[1.5px] border-current pt-3 text-xl font-medium tracking-tight">
        <dt>Total</dt><dd>{t.total === null ? <span className="tbc text-base font-normal">[to be confirmed]</span> : rupees(t.total)}</dd>
      </div>
    </dl>
  );
}

export function AddToCart({ slug, name, className = "btn-night", label = "Add to cart" }: { slug: string; name: string; className?: string; label?: string }) {
  const { add } = useCart();
  return <button type="button" onClick={() => add(slug)} className={`btn ${className}`} aria-label={`${label}: ${name}`}>{label}</button>;
}
