"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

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
  const choose = (i: number) => { setAt(i); if ((root.current?.getBoundingClientRect().top ?? 0) < 0) root.current?.scrollIntoView({ behavior: "instant" }); };
  return (
    <div ref={root} className="-scroll-mt-16">
      <div className="sticky top-[4.5rem] z-20 border-y border-ink/15 bg-ivory">
        <div role="tablist" aria-label={label} className="scroller wrap flex gap-8 md:gap-11"
          onKeyDown={(e) => {
            const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!d) return;
            const n = (at + d + items.length) % items.length;
            choose(n);
            (e.currentTarget.children[n] as HTMLElement).focus();
          }}>
          {items.map((t, i) => <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-controls={t.id} aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => choose(i)} className="-mb-px min-h-15 shrink-0 border-b-2 border-transparent font-medium text-ink/65 transition-colors outline-offset-[-4px] hover:text-ink aria-selected:border-ink aria-selected:text-ink">{t.name}</button>)}
        </div>
      </div>
      {items.map((t, i) => <div key={t.id} id={t.id} data-panel={i} role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={i !== at}>{t.body}</div>)}
    </div>
  );
}
