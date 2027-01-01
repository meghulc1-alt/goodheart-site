"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { rupees } from "@/lib/cart.ts";
import { activeCategories, fromPrice, hasOptions, packImage, products, type Product } from "@/lib/products/index.ts";
import { AddToCart, Quantity, useCart } from "./cart";
import { FactText, Price } from "./ui";


/** One product: its pack on its own colour, with a few quiet lines under it. Used on the home page, the shop and category pages. */
export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <article>
      <Link href={`/products/${p.slug}`} className="reveal relative block aspect-[4/5] overflow-hidden" style={{ background: p.colour.ground }} aria-label={`View ${p.fullName}`}>
        <Image src={packImage(p, "hero")} alt={`${p.fullName} carton. Pack design concept.`} fill priority={priority} quality={85} sizes="(min-width: 48rem) 46vw, 92vw" className="object-contain object-bottom px-[9%] pt-[12%] pb-[9%]" />
      </Link>
      <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><h3 className="d3"><Link href={`/products/${p.slug}`}>{p.fullName}</Link></h3><p><Price p={p} /></p></div>
      <p className="mt-2 max-w-[28rem]">{p.summary}</p>
      <p className="mt-2">{p.strength.value}, {p.format.value?.toLowerCase()}</p>
      <p className="note mt-4 max-w-[30rem]">{p.readFirst}</p>
      <div className="mt-7"><AddToCart slug={p.slug} name={p.fullName} options={hasOptions(p)} /></div>
    </article>
  );
}

const VIEWS = [["hero", "at an angle"], ["front", "from the front"], ["back", "from the back"]] as const;
/** Stacked pictures on a large screen, a swipeable row on a phone. */
export function Gallery({ p }: { p: Product }) {
  return (
    <div>
      <div tabIndex={0} role="group" aria-label={`Pictures of ${p.fullName}`} className="scroller grid snap-x snap-mandatory auto-cols-[88%] grid-flow-col gap-2 md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:gap-4">
        {VIEWS.map(([v, how], i) => (
          <div key={v} className={`relative aspect-[4/5] snap-center ${i === 0 ? "md:col-span-2" : ""}`} style={{ background: p.colour.ground }}>
            <Image src={packImage(p, v)} alt={`${p.fullName} carton ${how}`} fill priority={i === 0} quality={85} sizes={i === 0 ? "(min-width: 64rem) 55vw, 90vw" : "(min-width: 64rem) 28vw, 90vw"} className="object-contain object-bottom px-[9%] pt-[10%] pb-[8%]" />
          </div>
        ))}
      </div>
      <p className="note mt-3 max-md:px-[clamp(1.25rem,4.2vw,4rem)]">Pack design concept</p>
    </div>
  );
}

const choice = "flex cursor-pointer items-center justify-between gap-4 border border-night/25 px-4 transition-colors hover:border-night has-checked:border-night has-checked:bg-white has-checked:shadow-[inset_0_0_0_1px_var(--color-night)] has-focus-visible:outline-2 has-focus-visible:outline-offset-4";

export function BuyBox({ p, heading = false }: { p: Product; heading?: boolean }) {
  const { add } = useCart();
  const id = useId();
  const [qty, setQty] = useState(1);
  const [packId, setPack] = useState(p.packs[0].id);
  const [flavourId, setFlavour] = useState(p.flavours[0]?.id ?? "");
  const pack = p.packs.find((x) => x.id === packId)!;
  const flavour = p.flavours.find((x) => x.id === flavourId);
  const facts: [string, React.ReactNode][] = [
    ["Strength", <FactText key="s" fact={p.strength} />],
    ["Serving", <FactText key="v" fact={p.serving} />],
    ...(p.packs.length === 1 ? [["Pack", `${pack.label}, lasts ${pack.lasts}`] as [string, string]] : []),
    ["Delivery", "Free across India"],
  ];
  return (
    <div>
      {heading && <h2 className="d2 mb-8">{p.fullName}</h2>}
      <dl className="rows">
        {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 py-3.5"><dt className="text-night/75">{k}</dt><dd className="text-right">{v}</dd></div>)}
      </dl>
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
      <p className="mt-8 text-2xl font-medium tracking-tight" aria-live="polite">{rupees(pack.pricePaise * qty)}</p>
      <p className="note mt-1">All taxes included. One-time purchase.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Quantity value={qty} onChange={setQty} name={p.fullName} />
        <button type="button" disabled={!p.inStock} onClick={() => add(p.slug, qty, packId, flavourId)} className="btn btn-night flex-1">{p.inStock ? "Add to bag" : "Out of stock"}</button>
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
      <div inert={!on} className={`fixed inset-x-0 bottom-0 z-30 border-t border-night/15 bg-salt transition-transform duration-300 ${on ? "" : "translate-y-full"}`}>
        <div className="wrap flex items-center justify-between gap-5 py-3">
          <p className="min-w-0"><span className="block truncate font-medium">{p.fullName}</span><span className="small"><Price p={p} /></span></p>
          <AddToCart slug={p.slug} name={p.fullName} options={hasOptions(p)} />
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
  const list = products
    .filter((p) => (!cat || p.categories.includes(cat)) && (!type || p.ingredientType === type) && !p.contains.some((c) => avoid.includes(c)))
    .sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name)
      : sort === "price" ? fromPrice(a) - fromPrice(b)
      : a.code.localeCompare(b.code));
  const filtered = Boolean(cat || type || avoid.length);
  const pick = "h-12 w-full border border-[#9c9a8e] bg-white px-3 text-base";

  return (
    <>
      <div className="wrap pb-14">
        <div className="grid grid-cols-2 items-end gap-x-5 gap-y-5 border-t border-night/15 pt-8 md:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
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
                  <input type="checkbox" className="size-5 accent-night" checked={avoid.includes(a)} onChange={(e) => change({ avoid: e.target.checked ? [...avoid, a] : avoid.filter((x) => x !== a) })} />{a}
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
        <div className="wrap pb-24"><p className="d3 max-w-[20ch]">No products match those filters.</p><button type="button" className="btn btn-night mt-7" onClick={() => change({ cat: "", type: "", avoid: [] })}>Clear filters</button></div>
      )}
    </>
  );
}
