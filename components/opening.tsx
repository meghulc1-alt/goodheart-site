"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { onScroll, onSize } from "@/lib/scroll.ts";

/** Where the real 3D carton sits inside its own frame once it has turned to match the picture, as shares of the frame's width: left, top, height. */
const LANDED = [0.0956, -0.0691, 1.4541];

/**
 * The first screen and the Natto picture are one scene. As you scroll, the headline leaves, Lactoferrin steps aside,
 * and the Natto carton itself crosses to its place in the next picture, where its sachets are laid beside it.
 * The page is never held: it is ordinary scrolling with the scene pinned behind it. Without scroll timelines, on a phone,
 * on a short window or with reduced motion, the two simply follow each other.
 */
export function Opening({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const spot = (n: HTMLElement) => { let x = 0, y = 0, e: HTMLElement | null = n; while (e && e !== el) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent as HTMLElement | null; } return { x, y, w: n.offsetWidth, h: n.offsetHeight }; };
    const measure = () => {
      const from = el.querySelector<HTMLElement>("[data-go]"), to = el.querySelector<HTMLElement>("[data-box]");
      if (!from || !to) return;
      const a = spot(from), b = spot(to), k = (b.h * 0.9605) / (LANDED[2] * a.w);
      el.style.setProperty("--dx", `${(b.x - a.x - LANDED[0] * a.w * k).toFixed(1)}px`);
      el.style.setProperty("--dy", `${(b.y - a.y - LANDED[1] * a.w * k).toFixed(1)}px`);
      el.style.setProperty("--ds", k.toFixed(4));
    };
    let top = 0, run = 1, there: boolean | null = null;
    const size = () => { measure(); const r = el.getBoundingClientRect(); top = r.top + scrollY; run = Math.max(1, r.height - innerHeight); };
    size();
    const unsize = onSize(size);
    const unscroll = onScroll((y) => { const now = (y - top) / run > 0.45; if (now !== there) { there = now; el.toggleAttribute("data-there", now); } });
    return () => { unsize(); unscroll(); };
  }, []);
  // Someone moving by keyboard reaches the Natto links before the scene has got there. Take them to it.
  const reach = (e: React.FocusEvent) => { const t = e.target as HTMLElement; if (t.closest(".first") && t.matches(":focus-visible") && getComputedStyle(root.current!).getPropertyValue("--pinned")) document.getElementById("natto-open")?.scrollIntoView({ behavior: "instant" }); };
  return <div ref={root} data-opening className="opening relative" onFocus={reach}><div className="stage">{children}</div><span id="natto-open" className="opening-end" /></div>;
}
