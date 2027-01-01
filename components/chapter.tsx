"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { makeVeil } from "./veil";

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
    let veil: ReturnType<typeof makeVeil> = null, made = false, frame = 0, last = 0, q = -1, drawn = NaN, played = false;
    const where = () => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - stage.offsetHeight)); };
    const light = (n: HTMLElement, out: number, into: number) => { n.style.setProperty("--out", `${(out * 140 - 2).toFixed(2)}%`); n.style.setProperty("--in", `${(into * 140).toFixed(2)}%`); n.style.visibility = into <= 0 || out >= 1 ? "hidden" : "visible"; };

    const paint = () => {
      const a = part(q, 0.1, 0.52), b = part(q, 0.63, 0.9);
      const set = part(q, 0, 0.2), leave = part(q, 0.14, 0.4);
      dusk.style.transform = `translate3d(0,${(-3 * leave).toFixed(2)}%,0) scale(${(1.045 - 0.045 * set - 0.05 * leave).toFixed(4)})`;
      soft.style.opacity = leave.toFixed(3);
      dusk.style.visibility = a >= 1 ? "hidden" : "visible";
      room.style.visibility = q >= 0.54 ? "visible" : "hidden";
      shot.style.transform = `scale(${(1.07 - 0.07 * part(q, 0.64, 0.96)).toFixed(4)})`;
      light(title, part(q, 0.62, 0.72), part(q, 0.4, 0.56));
      words.style.transform = `translate3d(0,${(1.4 - 2.8 * clamp((q - 0.4) / 0.33)).toFixed(3)}rem,0)`;
      light(head, 0, part(q, 0.76, 0.91));
      light(text, 0, part(q, 0.81, 0.95));
      if (veil) { canvas.style.opacity = "1"; canvas.style.background = "none"; if (a > 0 && b < 1) veil.draw(a, b, part(q, 0.3, 0.5) * (1 - part(q, 0.64, 0.8)), q * 3.4); canvas.style.visibility = a > 0 && b < 1 ? "visible" : "hidden"; }
      else if (made) { canvas.style.visibility = "visible"; canvas.style.background = "#f6f1e9"; canvas.style.opacity = (a * (1 - b)).toFixed(3); }
      if (!played && q > 0.87) { played = true; film.current?.play().catch(() => {}); }
    };
    // The scene trails the scroll by a fraction of a second, so it comes to rest instead of stopping.
    const tick = (t: number) => {
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016), to = where();
      last = t;
      q = q < 0 ? to : q + (to - q) * (1 - Math.exp(-dt * 9));
      if (Math.abs(to - q) < 0.0004) q = to;
      if (q !== drawn) { drawn = q; paint(); }
      frame = requestAnimationFrame(tick);
    };
    const fit = () => { if (made) veil?.size(); drawn = NaN; };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (!e.isIntersecting) { q = -1; return; }
      if (!made) { made = true; veil = makeVeil(canvas); veil?.size(); }
      last = 0; drawn = NaN; frame = requestAnimationFrame(tick);
    }, { rootMargin: "30%" });
    const box = new ResizeObserver(fit);
    const lost = (e: Event) => { e.preventDefault(); veil = null; drawn = NaN; };
    canvas.addEventListener("webglcontextlost", lost);
    q = where(); paint(); q = -1;
    seen.observe(el); box.observe(canvas);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); box.disconnect(); canvas.removeEventListener("webglcontextlost", lost); veil?.free(); };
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
            <video ref={film} muted playsInline preload="metadata" poster="/product/drop-start.webp" className="size-full object-cover motion-reduce:hidden" aria-hidden="true" tabIndex={-1}><source src="/product/drop.mp4" type="video/mp4" /></video>
            <Image src="/product/drop-end.webp" alt="" fill quality={85} sizes="100vw" className="object-cover motion-safe:hidden" />
          </div>
        </div>
        <canvas ref={sheet} className="chapter-veil" aria-hidden="true" />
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
