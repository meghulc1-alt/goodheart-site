"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { search } from "@/lib/search.ts";
import { site } from "@/lib/site.ts";
import { useCart } from "./cart";
import { Wordmark } from "./ui";

const NAV: [string, string][] = [
  ["Shop", "/shop"],
  ["The 90-Day Loop", "/loop"],
  ["Our science", "/science"],
  ["Our approach", "/approach"],
  ["About", "/about"],
];

export function Header() {
  const path = usePathname();
  const router = useRouter();
  const { count, ready, open } = useCart();
  const menu = useRef<HTMLDialogElement>(null);
  const find = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const hits = search(q, 6);
  const [scrolled, setScrolled] = useState(false);
  const [over, setOver] = useState(false);

  useEffect(() => {
    const check = () => {
      setScrolled(scrollY > 60);
      // Stay dark for as long as a dark opening is still behind the header.
      const dark = document.querySelector("[data-head=\"dark\"]");
      setOver(Boolean(dark && dark.getBoundingClientRect().bottom > 72));
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, [path]);

  useEffect(() => { menu.current?.close(); find.current?.close(); setQ(""); }, [path]);
  const shut = () => { menu.current?.close(); find.current?.close(); };
  const on = (href: string) => path === href || path.startsWith(`${href}/`) || (href === "/shop" && path.startsWith("/products"));

  return (
    <>
      {site.preview && (
        <p className="bg-ink px-5 py-2 text-center text-sm text-ivory/90">
          Preview. Details marked XXXXX are still to be confirmed<span className="max-sm:hidden">, and no real orders are taken</span>.
        </p>
      )}
      <header data-scrolled={scrolled || undefined} data-over={over || undefined} className="site-head sticky top-0 z-40">
        <div className="wrap flex min-h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" aria-label="Longwave Health, home" className="py-3"><Wordmark className="w-36 md:w-44" /></Link>
          <nav aria-label="Main" className="hidden gap-8 whitespace-nowrap nav:flex">
            {NAV.map(([name, href]) => (
              <Link key={href} href={href} aria-current={on(href) ? "page" : undefined} className="py-3 font-medium tracking-tight underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-1">{name}</Link>
            ))}
          </nav>
          <div className="-mr-3 flex items-center font-medium tracking-tight">
            <button onClick={() => find.current?.showModal()} className="min-h-12 px-3 underline-offset-8 hover:underline max-sm:hidden">Search</button>
            <Link href="/account" className="hidden min-h-12 items-center px-3 underline-offset-8 hover:underline md:flex">Account</Link>
            <button onClick={open} className="min-h-12 px-3 underline-offset-8 hover:underline" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}>
              Bag{ready && count > 0 && <span> ({count})</span>}
            </button>
            <button onClick={() => menu.current?.showModal()} className="min-h-12 px-3 nav:hidden">Menu</button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="top h-dvh" aria-label="Menu" onClick={(e) => e.target === menu.current && shut()}>
        <div className="wrap pb-10">
          <div className="flex min-h-[4.5rem] items-center justify-between">
            <Wordmark className="w-36" />
            <button onClick={shut} className="-mr-3 min-h-12 px-3 font-medium">Close</button>
          </div>
          <nav aria-label="Menu" className="mt-6 grid">
            {NAV.map(([name, href]) => <Link key={href} href={href} onClick={shut} className="d2 py-3">{name}</Link>)}
          </nav>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 border-t border-ink/20 pt-5">
            <button type="button" onClick={() => { shut(); find.current?.showModal(); }} className="py-2 font-medium sm:hidden">Search</button>
            {[["Categories", "/categories"], ["Journal", "/journal"], ["Account", "/account"], ["Track an order", "/track-order"], ["Contact", "/contact"]].map(([n, h]) => <Link key={h} href={h} onClick={shut} className="py-2 font-medium">{n}</Link>)}
          </div>
        </div>
      </dialog>

      <dialog ref={find} className="top" aria-label="Search" onClick={(e) => e.target === find.current && shut()}>
        <form
          className="wrap pt-5 pb-10"
          onSubmit={(e) => { e.preventDefault(); if (q.trim()) { shut(); router.push(`/search?q=${encodeURIComponent(q.trim())}`); } }}
        >
          <div className="flex items-end gap-4 border-b border-ink">
            <label className="flex-1">
              <span className="sr-only">Search Longwave</span>
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search" enterKeyHint="search" className="d2 w-full bg-transparent py-4 outline-none placeholder:text-ink/55" />
            </label>
            <button type="button" onClick={shut} className="min-h-12 px-3 font-medium">Close</button>
          </div>
          <div className="mt-5" aria-live="polite">
            {q.trim() ? (
              hits.length ? (
                <ul>
                  {hits.map((h) => (
                    <li key={h.href + h.title}>
                      <Link href={h.href} onClick={shut} className="group grid gap-x-6 py-2.5 md:grid-cols-[7rem_1fr]">
                        <span className="small opacity-75">{h.kind}</span>
                        <span><span className="font-medium underline-offset-4 group-hover:underline">{h.title}</span><span className="small block">{h.line}</span></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : <p>Nothing matches “{q}”. Try an ingredient, like nattokinase.</p>
            ) : <p>Try <button type="button" className="link" onClick={() => setQ("natto")}>natto</button>, <button type="button" className="link" onClick={() => setQ("milk")}>milk</button> or <button type="button" className="link" onClick={() => setQ("placebo")}>placebo</button>.</p>}
          </div>
        </form>
      </dialog>
    </>
  );
}
