"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Detail, one subject at a time. Links to anything inside a closed tab open it first, so old addresses keep working. */
export function Tabs({ label, items }: { label: string; items: { id: string; name: string; body: ReactNode }[] }) {
  const [at, setAt] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const go = (hash: string) => {
      const id = decodeURIComponent(hash.slice(1));
      const el = id && document.getElementById(id), panel = el && el.closest<HTMLElement>("[data-panel]");
      if (!panel || !root.current?.contains(panel)) return;
      setAt(Number(panel.dataset.panel));
      requestAnimationFrame(() => requestAnimationFrame(() => (el === panel ? root.current : el)?.scrollIntoView()));
    };
    go(location.hash);
    const onHash = () => go(location.hash);
    const onClick = (e: MouseEvent) => { const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']"); if (a && a.pathname === location.pathname) setTimeout(() => go(a.hash), 0); };
    addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => { removeEventListener("hashchange", onHash); document.removeEventListener("click", onClick); };
  }, []);
  // The bar never moves. If you were part way down the last subject, the new one starts right under the bar, before anything is painted.
  const picked = useRef(false);
  const choose = (i: number) => { picked.current = true; setAt(i); };
  useLayoutEffect(() => {
    const bar = root.current?.firstElementChild as HTMLElement | null, tab = bar?.querySelector<HTMLElement>("[aria-selected=true]"), row = tab?.parentElement;
    if (!bar || !tab || !row) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: picked.current ? "smooth" : "instant" });
    if (!picked.current) return;
    picked.current = false;
    const past = bar.getBoundingClientRect().top - root.current!.getBoundingClientRect().top;
    if (past > 1) scrollBy({ top: -past, behavior: "instant" });
  }, [at]);
  return (
    <div ref={root} className="-scroll-mt-16">
      <div className="sticky top-[4.5rem] z-20 border-b border-ink/15 bg-ivory">
        <div role="tablist" aria-label={label} className="scroller wrap relative flex gap-7 sm:gap-9 md:gap-12"
          onKeyDown={(e) => {
            const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!d) return;
            const n = (at + d + items.length) % items.length;
            choose(n);
            (e.currentTarget.children[n] as HTMLElement).focus();
          }}>
          {items.map((t, i) => <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-controls={t.id} aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => choose(i)} className="-mb-px tab q min-h-[4.25rem] shrink-0 text-ink/60 transition-colors outline-offset-[-4px] hover:text-ink aria-selected:text-ink">{t.name}</button>)}
        </div>
      </div>
      {items.map((t, i) => <div key={t.id} id={t.id} data-panel={i} role="tabpanel" aria-labelledby={`tab-${t.id}`} className="panel" hidden={i !== at}>{t.body}</div>)}
    </div>
  );
}
