"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { rupees } from "@/lib/cart.ts";
import { activeCategories, packImage, products, type Product } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";
import { AddToCart, Quantity, useCart } from "./cart";
import { FactText, Price } from "./ui";
import { Wave } from "./wave";


/** A full panel in the product's colour. The same card is used on the home page, the shop and category pages. */
export function ProductPanel({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <article className="relative flex flex-col overflow-hidden" style={{ background: p.colour.ground }}>
      <Link href={`/products/${p.slug}`} className="group relative block aspect-[1/1.02] overflow-hidden sm:aspect-[1.1/1]" aria-label={p.fullName}>
        <span className="absolute inset-x-0 inset-y-[6%]"><Wave waves={p.waves * 1.3} color={p.colour.line} lines={22} swing={0.07} weight={2} /></span>
        <Image src={packImage(p, "hero")} alt={`Design concept for the ${p.fullName} carton`} fill priority={priority} sizes="(min-width: 64rem) 50vw, 100vw" quality={85} className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:-translate-y-2" />
      </Link>
      <div className="relative flex flex-1 flex-col px-[clamp(1.25rem,4.2vw,4rem)] pt-7 pb-10">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="d3"><Link href={`/products/${p.slug}`}>{p.fullName}</Link></h3>
          <span className="mono">{p.code}</span>
        </div>
        <p className="lead mt-3 max-w-[30rem]">{p.summary}</p>
        <dl className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <div><dt className="small">Ingredient</dt><dd className="font-medium">{p.ingredient}</dd></div>
          <div><dt className="small">Strength</dt><dd><FactText fact={p.strength} /></dd></div>
        </dl>
        <p className="small mt-5 max-w-[34rem] border-t-[1.5px] border-night/70 pt-3"><strong className="font-semibold">Read first.</strong> {p.readFirst}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-7">
          <AddToCart slug={p.slug} name={p.fullName} />
          <Link href={`/products/${p.slug}`} className="link font-medium">View product</Link>
          <p className="font-medium sm:ml-auto"><Price fact={p.pricePaise} /></p>
        </div>
      </div>
    </article>
  );
}

const VIEWS = [["hero", "Angle"], ["front", "Front"], ["back", "Back"], ["still", "Close up"]] as const;
export function Gallery({ p }: { p: Product }) {
  const [view, setView] = useState<(typeof VIEWS)[number][0]>("hero");
  const still = view === "still";
  return (
    <div className="relative flex h-full min-h-[30rem] flex-col overflow-hidden lg:min-h-[44rem]" style={{ background: p.colour.ground }}>
      <div className="absolute inset-x-0 inset-y-[3%]"><Wave waves={p.waves} color={p.colour.line} lines={26} swing={0.09} weight={2.5} /></div>
      <div className="relative flex-1">
        <Image key={view} src={packImage(p, view)} alt={`${p.fullName} carton, ${VIEWS.find((v) => v[0] === view)![1].toLowerCase()} view. Design concept.`} fill priority quality={85} sizes="(min-width: 64rem) 55vw, 100vw" className={still ? "object-cover object-right" : "object-contain object-bottom"} />
      </div>
      <div className="relative flex flex-wrap items-center justify-between gap-x-6 px-5 py-3 md:px-8" style={{ background: p.colour.ground }}>
        <div role="group" aria-label="Pack views" className="flex flex-wrap gap-x-5">
          {VIEWS.map(([v, name]) => <button key={v} type="button" aria-pressed={v === view} onClick={() => setView(v)} className="min-h-11 font-medium underline-offset-8 hover:underline aria-pressed:underline aria-pressed:decoration-[3px]">{name}</button>)}
        </div>
        <span className="small">Pack design concept</span>
      </div>
    </div>
  );
}

export function BuyBox({ p, heading = false }: { p: Product; heading?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const price = p.pricePaise.value;
  const facts: [string, React.ReactNode][] = [
    ["Strength", <FactText key="s" fact={p.strength} />],
    ["Pack size", <FactText key="p" fact={p.packSize} />],
    ["Serving", <FactText key="v" fact={p.serving} />],
    ["Delivery", <FactText key="d" fact={site.delivery.time} />],
  ];
  return (
    <div>
      {heading && <h2 className="d3 mb-6">{p.fullName}</h2>}
      <dl className="rows">
        {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-2.5"><dt>{k}</dt><dd className="text-right">{v}</dd></div>)}
      </dl>
      <p className="mt-6 text-2xl font-medium tracking-tight"><Price fact={p.pricePaise} /></p>
      <p className="small mt-1">One-time purchase. All taxes included.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Quantity value={qty} onChange={setQty} name={p.fullName} />
        <button type="button" disabled={!p.inStock} onClick={() => add(p.slug, qty)} className="btn btn-night flex-1">
          {!p.inStock ? "Out of stock" : price === null ? "Add to cart" : `Add to cart, ${rupees(price * qty)}`}
        </button>
      </div>
    </div>
  );
}

/** Appears once the main buy button has scrolled away. */
export function StickyBuy({ p }: { p: Product }) {
  const [on, setOn] = useState(false);
  const mark = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const end = document.getElementById("buy");
    const check = () => {
      const past = (mark.current?.getBoundingClientRect().top ?? 1) < 0;
      const r = end?.getBoundingClientRect();
      setOn(past && !(r && r.top < innerHeight && r.bottom > 0) && !(r && r.bottom < 0));
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  return (
    <>
      <div ref={mark} />
      <div inert={!on} className={`fixed inset-x-0 bottom-0 z-30 border-t-[1.5px] border-night bg-salt transition-transform duration-300 ${on ? "" : "translate-y-full"}`}>
        <div className="wrap flex items-center justify-between gap-5 py-3">
          <p className="min-w-0"><span className="block truncate font-medium">{p.fullName}</span><span className="small"><Price fact={p.pricePaise} /></span></p>
          <AddToCart slug={p.slug} name={p.fullName} />
        </div>
      </div>
    </>
  );
}

/** Shop grid with filters kept in the address, so a filtered view can be shared. */
export function ShopGrid() {
  const [cat, setCat] = useState("");
  const [type, setType] = useState("");
  const [avoid, setAvoid] = useState<string[]>([]);
  const [sort, setSort] = useState("code");

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setCat(q.get("category") ?? "");
    setType(q.get("type") ?? "");
    setAvoid(q.getAll("without"));
    setSort(q.get("sort") ?? "code");
  }, []);
  const change = (next: Partial<{ cat: string; type: string; avoid: string[]; sort: string }>) => {
    const v = { cat, type, avoid, sort, ...next };
    setCat(v.cat); setType(v.type); setAvoid(v.avoid); setSort(v.sort);
    const q = new URLSearchParams();
    if (v.cat) q.set("category", v.cat);
    if (v.type) q.set("type", v.type);
    v.avoid.forEach((a) => q.append("without", a));
    if (v.sort !== "code") q.set("sort", v.sort);
    history.replaceState(null, "", q.size ? `?${q}` : location.pathname);
  };

  const allergens = [...new Set(products.flatMap((p) => p.contains))];
  const types = [...new Set(products.map((p) => p.ingredientType))];
  const priced = products.every((p) => p.pricePaise.value !== null);
  const list = products
    .filter((p) => (!cat || p.categories.includes(cat)) && (!type || p.ingredientType === type) && !p.contains.some((c) => avoid.includes(c)))
    .sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name)
      : sort === "price" ? (a.pricePaise.value ?? 0) - (b.pricePaise.value ?? 0)
      : a.code.localeCompare(b.code));
  const filtered = Boolean(cat || type || avoid.length);
  const pick = "h-12 w-full border-[1.5px] border-night bg-salt px-3";

  return (
    <>
      <div className="wrap pb-8">
        <div className="grid grid-cols-2 items-end gap-x-5 gap-y-5 border-t-[1.5px] border-night pt-6 md:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
          <label className="small">Category
            <select className={`${pick} mt-1`} value={cat} onChange={(e) => change({ cat: e.target.value })}>
              <option value="">All categories</option>
              {activeCategories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
          <label className="small">Ingredient type
            <select className={`${pick} mt-1`} value={type} onChange={(e) => change({ type: e.target.value })}>
              <option value="">All types</option>
              {types.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <fieldset className="small">
            <legend>Leave out products with</legend>
            <div className="mt-1 flex h-12 items-center gap-5">
              {allergens.map((a) => (
                <label key={a} className="flex min-h-11 items-center gap-2 text-[1.0625rem]">
                  <input type="checkbox" className="size-5 accent-night" checked={avoid.includes(a)} onChange={(e) => change({ avoid: e.target.checked ? [...avoid, a] : avoid.filter((x) => x !== a) })} />{a}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="small">Sort by
            <select className={`${pick} mt-1`} value={sort} onChange={(e) => change({ sort: e.target.value })}>
              <option value="code">Product code</option>
              <option value="name">Name</option>
              {priced && <option value="price">Price, low to high</option>}
            </select>
          </label>
        </div>
        <div className="mt-5 flex min-h-11 items-center gap-6">
          <p role="status">{list.length} {list.length === 1 ? "product" : "products"}</p>
          {filtered && <button type="button" className="link min-h-11" onClick={() => change({ cat: "", type: "", avoid: [] })}>Clear filters</button>}
        </div>
      </div>
      {list.length ? (
        <div className={`grid ${list.length > 1 ? "lg:grid-cols-2" : ""}`}>{list.map((p, i) => <ProductPanel key={p.slug} p={p} priority={i < 2} />)}</div>
      ) : (
        <div className="wrap pb-24"><p className="d3 max-w-[20ch]">No products match those filters.</p><button type="button" className="btn btn-night mt-7" onClick={() => change({ cat: "", type: "", avoid: [] })}>Clear filters</button></div>
      )}
    </>
  );
}
