"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { onScroll, onSize } from "@/lib/scroll.ts";
import { makeVeil, type Veil } from "./veil";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** How far through a part of the scene we are, easing in and out. */
const part = (q: number, from: number, to: number) => { const k = clamp((q - from) / (to - from)); return k * k * k * (k * (k * 6 - 15) + 10); };

/**
 * From Natto to Lactoferrin, as one scene pinned behind ordinary scrolling.
 *   1. Natto settles in the dark, then slips out of focus.
 *   2. A fold of milk light crosses the screen. Lactoferrin is a milk protein.
 *   3. It goes still, and the chapter is named.
 *   4. It thins, and Lactoferrin is standing in the room behind it. Then its softgels fall.
 * With reduced motion, or without scripts, it is a plain title followed by the picture.
 */
export function Chapter({ name, lead }: { name: string; lead: string }) {
  const root = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLCanvasElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current!, canvas = sheet.current!, stage = canvas.parentElement!, $ = (k: string) => el.querySelector<HTMLElement>(`[data-c="${k}"]`)!;
    const dusk = $("dusk"), soft = $("soft"), room = $("room"), shot = $("shot"), title = $("title"), words = $("words"), head = $("head"), text = $("lead");
    let veil: Veil | null = null, made = false, gone = false, wait: number | undefined, near = false, frame = 0, last = 0, q = -1, goal = 0, top = 0, run = 1, played = false;
    const measure = () => { const r = el.getBoundingClientRect(); top = r.top + scrollY; run = Math.max(1, r.height - stage.offsetHeight); };
    // Only what has changed is written. Most of the scene is at rest at any one moment.
    const was = new Map<string, string>();
    const put = (n: HTMLElement, prop: string, v: string) => { const k = `${n.dataset.c}${prop}`; if (was.get(k) !== v) { was.set(k, v); n.style.setProperty(prop, v); } };
    const light = (n: HTMLElement, out: number, into: number) => { put(n, "--out", `${(out * 140 - 2).toFixed(1)}%`); put(n, "--in", `${(into * 140).toFixed(1)}%`); put(n, "visibility", into <= 0 || out >= 1 ? "hidden" : "visible"); };

    const paint = () => {
      const a = part(q, 0.1, 0.52), b = part(q, 0.63, 0.9), up = a > 0 && b < 1;
      const set = part(q, 0, 0.2), leave = part(q, 0.14, 0.4);
      put(dusk, "transform", `translate3d(0,${(-3 * leave).toFixed(2)}%,0) scale(${(1.045 - 0.045 * set - 0.05 * leave).toFixed(4)})`);
      put(soft, "opacity", leave.toFixed(3));
      put(dusk, "visibility", a >= 1 ? "hidden" : "visible");
      put(room, "visibility", q >= 0.54 ? "visible" : "hidden");
      put(shot, "transform", `scale(${(1.07 - 0.07 * part(q, 0.64, 0.96)).toFixed(4)})`);
      light(title, part(q, 0.62, 0.72), part(q, 0.4, 0.56));
      put(words, "transform", `translate3d(0,${(1.4 - 2.8 * clamp((q - 0.4) / 0.33)).toFixed(2)}rem,0)`);
      light(head, 0, part(q, 0.76, 0.91));
      light(text, 0, part(q, 0.81, 0.95));
      if (up && made && veil) veil.draw(a, b, part(q, 0.3, 0.5) * (1 - part(q, 0.64, 0.8)), q * 3.4);
      if (!veil) put(canvas, "opacity", (a * (1 - b)).toFixed(3));
      put(canvas, "visibility", up ? "visible" : "hidden");
      if (!played && q > 0.87) { played = true; film.current?.play().catch(() => {}); }
    };
    // The scene trails the scroll by a few hundredths of a second, so it comes to rest instead of stopping. Then it sleeps.
    const tick = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
      last = t;
      q += (goal - q) * (1 - Math.exp(-dt * 14));
      if (Math.abs(goal - q) < 0.0004) q = goal;
      paint();
      frame = q === goal ? 0 : requestAnimationFrame(tick);
      if (!frame) last = 0;
    };
    const later = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 1500)), never = window.cancelIdleCallback ?? clearTimeout;
    const follow = (y: number) => { if (y > 40 && !made) wait ??= later(ready, { timeout: 1500 }) as number; goal = clamp((y - top) / run); if (q < 0) q = goal; if (near && !frame) tick(performance.now()); };
    // The graphics code is prepared in the background after the first scroll: not while the page is loading, and long before anyone gets here.
    const ready = () => {
      if (made) return;
      made = true;
      canvas.style.background = "#f6f1e9";   // a plain pale sheet stands in until the veil is ready, or for good if it can't be
      makeVeil(canvas, (v) => {
        if (gone) return v?.free();
        if (!v) return;
        veil = v; veil.size();
        was.delete("veilopacity"); canvas.style.opacity = "1"; canvas.style.background = "none";
        paint();
      });
    };
    const unsize = onSize(() => { measure(); if (made) veil?.size(); });
    const unscroll = onScroll(follow);
    const seen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near) { if (film.current && film.current.preload === "none") film.current.preload = "auto"; ready(); goal = clamp((scrollY - top) / run); q = goal; paint(); } else { cancelAnimationFrame(frame); frame = 0; last = 0; }
    }, { rootMargin: "50%" });
    const lost = (e: Event) => { e.preventDefault(); veil = null; canvas.style.background = "#f6f1e9"; };
    canvas.addEventListener("webglcontextlost", lost);
    measure(); goal = q = clamp((scrollY - top) / run); paint();
    seen.observe(el);
    return () => { gone = true; if (wait) never(wait); cancelAnimationFrame(frame); seen.disconnect(); unsize(); unscroll(); canvas.removeEventListener("webglcontextlost", lost); veil?.free(); };
  }, []);

  return (
    <div ref={root} className="chapter relative">
      <span id="lactoferrin" className="chapter-end" />
      <div className="chapter-stage">
        <div data-c="dusk" className="chapter-dusk" aria-hidden="true">
          <Image src="/product/dusk.webp" alt="" fill quality={85} sizes="(min-width: 64rem) 62rem, 120vw" className="object-cover" />
          <div data-c="soft" className="absolute inset-0 opacity-0"><Image src="/product/dusk-soft.webp" alt="" fill unoptimized className="object-cover" /></div>
        </div>
        <div data-c="room" className="chapter-room" role="img" aria-label="Amber softgels fall beside the Longwave Lactoferrin carton and come to rest">
          <div data-c="shot" className="chapter-shot">
            <video ref={film} muted playsInline preload="none" poster="/product/drop-start.webp" className="size-full object-cover motion-reduce:hidden" aria-hidden="true" tabIndex={-1}><source src="/product/drop.mp4" type="video/mp4" /></video>
            <Image src="/product/drop-end.webp" alt="" fill quality={85} sizes="100vw" className="object-cover motion-safe:hidden" />
          </div>
        </div>
        <canvas ref={sheet} data-c="veil" className="chapter-veil" aria-hidden="true" />
        <div data-c="title" className="chapter-title light">
          <div data-c="words" className="wrap">
            <p className="chapter-over">ANOTHER APPROACH TO EVERYDAY HEALTH</p>
            <p className="chapter-name"><span>02 /</span> <span>LACTOFERRIN</span></p>
          </div>
        </div>
        <div className="chapter-head wrap">
          <h2 id="lacto-t" data-c="head" className="dx light">{name}</h2>
          <p data-c="lead" className="lead light mt-3 max-w-[26rem] lg:mt-4">{lead}</p>
        </div>
      </div>
    </div>
  );
}
