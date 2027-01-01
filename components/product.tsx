"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { rupees } from "@/lib/cart.ts";
import { activeCategories, fromPrice, hasOptions, products, type Product } from "@/lib/products/index.ts";
import { Stage } from "./arch";
import { Carton } from "./carton";
import { AddToCart, Quantity, useCart } from "./cart";
import { FactText, Price } from "./ui";


/** One flagship product: the carton on its own stage, and everything you need to choose it. */
export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <article className="flex flex-col">
      <Link href={`/products/${p.slug}`} className="block" aria-label={`View ${p.fullName}`}>
        <Stage slug={p.slug} className="aspect-[4/4.7]"><div className="absolute bottom-[13.5%] left-1/2 w-[62%] -translate-x-1/2"><Carton p={p} turn={-35} sway={3} scroll={34} hover={-24} priority={priority} /></div></Stage>
      </Link>
      <div className="mt-7 flex items-baseline justify-between gap-6"><h3 className="d2 text-[clamp(2rem,3.1vw,3rem)]"><Link href={`/products/${p.slug}`}>{p.fullName}</Link></h3><span className="note shrink-0">{p.code}</span></div>
      <p className="lead mt-3 max-w-[27rem] md:min-h-[2lh]">{p.summary}</p>
      <dl className="rows mt-7">
        {([["Main ingredient", p.ingredient], ["Strength", <FactText key="s" fact={p.strength} />], ["Comes as", p.packs.map((x) => x.label.replace(/ .*/, "")).join(", ").replace(/, (\d+)$/, " or $1") + " " + p.packs[0].label.replace(/^\d+ /, "")], ["Price", <Price key="p" p={p} />]] as [string, React.ReactNode][]).map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3"><dt className="text-ink/75">{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <p className="note mt-5 mb-7 max-w-[32rem]"><strong className="font-medium">Read first.</strong> {p.readFirst}</p>
      <div className="mt-auto flex flex-wrap gap-3"><Link href={`/products/${p.slug}`} className="btn btn-ink" aria-label={`Explore product: ${p.fullName}`}>Explore product</Link><AddToCart slug={p.slug} name={p.fullName} options={hasOptions(p)} quiet /></div>
    </article>
  );
}

const VIEWS: [string, number][] = [["Front", -24], ["Side", -72], ["Back", -180], ["Label", 72]];
/** The carton, held in front of you. Drag it, or press a side. */
export function Gallery({ p }: { p: Product }) {
  const [at, setAt] = useState(0);
  return (
    <div>
      <Stage slug={p.slug} className="aspect-[1/1.12] lg:aspect-auto lg:h-[min(calc(100svh-10rem),54rem)] lg:min-h-[36rem]">
        <div className="absolute bottom-[10.5%] left-1/2 w-[74%] -translate-x-1/2 lg:w-[min(66%,calc((min(100svh-10rem,54rem))*0.6))]"><Carton p={p} turn={VIEWS[at][1]} sway={at === 0 ? 5 : 0} drag priority label={`${p.fullName} carton, ${VIEWS[at][0].toLowerCase()} view. Pack design concept.`} /></div>
      </Stage>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 max-md:px-[clamp(1.25rem,4.2vw,4rem)]">
        <div role="group" aria-label="Turn the carton" className="-ml-3 flex">{VIEWS.map(([n], i) => <button key={n} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="min-h-12 px-3 font-medium text-ink/70 decoration-1 underline-offset-8 hover:text-ink aria-pressed:text-ink aria-pressed:underline">{n}</button>)}</div>
        <p className="note">Pack design concept. Drag to turn.</p>
      </div>
    </div>
  );
}

const choice = "flex cursor-pointer items-center justify-between gap-4 border border-ink/25 px-4 transition-colors hover:border-ink has-checked:border-ink has-checked:bg-white has-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] has-focus-visible:outline-2 has-focus-visible:outline-offset-4";

export function BuyBox({ p, heading = false }: { p: Product; heading?: boolean }) {
  const { add } = useCart();
  const id = useId();
  const [qty, setQty] = useState(1);
  const [packId, setPack] = useState(p.packs[0].id);
  const [flavourId, setFlavour] = useState(p.flavours[0]?.id ?? "");
  const pack = p.packs.find((x) => x.id === packId)!;
  const flavour = p.flavours.find((x) => x.id === flavourId);
  const facts: [string, React.ReactNode][] = [
    ["Main ingredient", p.ingredient],
    ["Strength", <FactText key="s" fact={p.strength} />],
    ["Serving", <FactText key="v" fact={p.serving} />],
    ...(p.packs.length === 1 ? [["Pack", `${pack.label}, lasts ${pack.lasts}`] as [string, string]] : []),
    ["Delivery", "Free across India"],
  ];
  return (
    <div>
      {heading && <h2 className="d2 mb-8">{p.fullName}</h2>}
      <dl className="rows">
        {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3.5"><dt className="text-ink/75">{k}</dt><dd className="text-right">{v}</dd></div>)}
      </dl>
      <p className="small mt-5 border-l-2 border-alert pl-4"><strong className="font-medium">Read first.</strong> {p.readFirst} <a href="#safety" className="link">Full safety notes</a></p>
      {p.flavours.length > 0 && (
        <fieldset className="mt-8">
          <legend className="font-medium">Flavour</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {p.flavours.map((f) => <label key={f.id} className={`${choice} min-h-13`}><input type="radio" name={`${id}-flavour`} checked={f.id === flavourId} onChange={() => setFlavour(f.id)} className="sr-only" />{f.name}</label>)}
          </div>
          <p className="note mt-2" aria-live="polite">{flavour?.note}</p>
        </fieldset>
      )}
      {p.packs.length > 1 && (
        <fieldset className="mt-6">
          <legend className="font-medium">Pack</legend>
          <div className="mt-3 grid gap-2">
            {p.packs.map((x) => <label key={x.id} className={`${choice} min-h-14`}><input type="radio" name={`${id}-pack`} checked={x.id === packId} onChange={() => setPack(x.id)} className="sr-only" /><span>{x.label}<span className="note ml-2">lasts {x.lasts}</span></span><span>{rupees(x.pricePaise)}</span></label>)}
          </div>
        </fieldset>
      )}
      <p className="d3 mt-8 text-[2.1rem]" aria-live="polite">{rupees(pack.pricePaise * qty)}</p>
      <p className="note mt-1">All taxes included. One-time purchase.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Quantity value={qty} onChange={setQty} name={p.fullName} />
        <button type="button" disabled={!p.inStock} onClick={() => add(p.slug, qty, packId, flavourId)} className="btn btn-ink flex-1">{p.inStock ? "Add to bag" : "Out of stock"}</button>
      </div>
    </div>
  );
}

/** Appears once the main buy button has scrolled away. */
export function StickyBuy({ p }: { p: Product }) {
  const [on, setOn] = useState(false);
  const [body, setBody] = useState<HTMLElement | null>(null);
  const mark = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setBody(document.body);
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
      {/* Placed on the page itself, so nothing further down can cover it. */}
      {body && createPortal(<div inert={!on} className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink/15 bg-ivory transition-transform duration-300 ${on ? "" : "translate-y-full"}`}>
        <div className="wrap flex items-center justify-between gap-5 py-3">
          <p className="min-w-0"><span className="block truncate font-medium">{p.fullName}</span><span className="small"><Price p={p} /></span></p>
          <AddToCart slug={p.slug} name={p.fullName} options={hasOptions(p)} />
        </div>
      </div>, body)}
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
  const list = products
    .filter((p) => (!cat || p.categories.includes(cat)) && (!type || p.ingredientType === type) && !p.contains.some((c) => avoid.includes(c)))
    .sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name)
      : sort === "price" ? fromPrice(a) - fromPrice(b)
      : a.code.localeCompare(b.code));
  const filtered = Boolean(cat || type || avoid.length);
  const pick = "h-12 w-full border border-[#83897d] bg-white px-3 text-base";

  return (
    <>
      <div className="wrap pb-14">
        <div className="grid grid-cols-2 items-end gap-x-5 gap-y-5 border-t border-ink/15 pt-8 md:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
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
                <label key={a} className="flex min-h-11 items-center gap-2 text-base">
                  <input type="checkbox" className="size-5 accent-ink" checked={avoid.includes(a)} onChange={(e) => change({ avoid: e.target.checked ? [...avoid, a] : avoid.filter((x) => x !== a) })} />{a}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="small">Sort by
            <select className={`${pick} mt-1`} value={sort} onChange={(e) => change({ sort: e.target.value })}>
              <option value="code">Product code</option>
              <option value="name">Name</option>
              <option value="price">Price, low to high</option>
            </select>
          </label>
        </div>
        <div className="mt-5 flex min-h-11 items-center gap-6">
          <p role="status">{list.length} {list.length === 1 ? "product" : "products"}</p>
          {filtered && <button type="button" className="link min-h-11" onClick={() => change({ cat: "", type: "", avoid: [] })}>Clear filters</button>}
        </div>
      </div>
      {list.length ? (
        <div className="wrap grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-20 pb-36 md:grid-cols-2">{list.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 2} />)}</div>
      ) : (
        <div className="wrap pb-24"><p className="d3 max-w-[20ch]">No products match those filters.</p><button type="button" className="btn btn-ink mt-7" onClick={() => change({ cat: "", type: "", avoid: [] })}>Clear filters</button></div>
      )}
    </>
  );
}
