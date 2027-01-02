"use client";
import { useEffect, useRef, type PointerEvent } from "react";
import type { Product } from "@/lib/products/index.ts";
import { onScroll, onSize } from "@/lib/scroll.ts";

const FACES = ["front", "side", "back", "info", "top"] as const;
const FACING = { front: 0, side: 90, back: 180, info: -90 } as const;
/** Without a hand to turn it, a box only ever shows these. The rest are not even downloaded. */
const SEEN = ["front", "side", "top"] as const;
const TILT = -3.5;
const rad = Math.PI / 180;

/** How dark a face is when the box is turned. The light comes from the front left. */
const shade = (turn: number, facing: number) => {
  const a = (turn + facing) * rad;
  return Math.max(0, 0.34 * (1 - Math.max(0, -0.5 * Math.sin(a) + 0.87 * Math.cos(a)) * 1.04));
};
const boxAt = (turn: number, tilt = TILT) => `rotateX(${tilt.toFixed(2)}deg) rotateY(${turn.toFixed(2)}deg)`;
const floorAt = (turn: number, tilt = TILT) => `rotateX(${tilt.toFixed(2)}deg) translateY(calc(var(--h) / 2)) rotateX(90deg) rotateZ(${(-turn).toFixed(2)}deg)`;

/** Faces turned well away are not drawn at all. The margin allows for perspective. */
const faces = (turn: number, facing: number) => Math.cos((turn + facing) * rad) > -0.12;

/**
 * A carton you can turn. It is a real box made from the flat pack artwork, so the label is never redrawn or bent.
 * `turn` is the resting angle in degrees. Negative shows the dark side panel, 180 the back.
 * It only works while something is moving it: the first turn, a pointer, or the page scrolling. Then it stops completely.
 */
export function Carton({ p, turn = -27, scroll = 0, drag = false, hover = 0, intro = 0, priority = false, label, className = "", ride }: {
  p: Product;
  turn?: number;
  /** Extra turn as the box crosses the screen, in degrees. */
  scroll?: number;
  drag?: boolean;
  /** Extra turn while the pointer is over the nearest link or card. */
  hover?: number;
  /** How far round it starts on first load, in degrees. It turns to rest once, and stops. */
  intro?: number;
  priority?: boolean;
  label?: string;
  className?: string;
  /** Follow the pinned opening of the homepage: where it ends up, and how much of the scroll it takes to get there. */
  ride?: { turn: number; tilt: number; from: number; to: number };
}) {
  const sides: readonly (typeof FACES)[number][] = drag ? FACES : SEEN;
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const rest = useRef(turn);
  const held = useRef<{ x: number; from: number } | null>(null);
  const own = useRef(0);
  const speed = useRef(0);
  const over = useRef(false);
  const wake = useRef(() => {});

  useEffect(() => {
    // Take the shortest way round to the new view.
    const now = rest.current + own.current;
    rest.current = turn + Math.round((now - turn) / 360) * 360;
    own.current = now - rest.current;
    speed.current = 0;
    wake.current();
  }, [turn]);

  useEffect(() => {
    const el = root.current!, still = matchMedia("(prefers-reduced-motion: reduce)"), view = box.current!, ground = floor.current!;
    const panels = [...view.children] as HTMLElement[];
    const host = hover ? el.closest<HTMLElement>("a, article") ?? el : null;
    const pin = el.closest<HTMLElement>("[data-opening]");
    let frame = 0, last = 0, lean = 0, shown = NaN, tilted = NaN, age = 0, near = false;
    let mid = 0, pinTop = 0, pinRun = 1, pinned = false;   // measured when the page changes size, never while it moves

    const measure = () => {
      if (!near) return;
      pinned = Boolean(pin && getComputedStyle(pin).getPropertyValue("--pinned"));
      const r = el.getBoundingClientRect();
      mid = r.top + r.height / 2 + scrollY;
      if (pin) { const q = pin.getBoundingClientRect(); pinTop = q.top + scrollY; pinRun = Math.max(1, q.height - innerHeight); }
    };
    const shades = new Map<string, string>();
    const paint = (a: number, tilt: number) => {
      if (Math.abs(a - shown) < 0.02 && Math.abs(tilt - tilted) < 0.02) return;
      shown = a; tilted = tilt;
      view.style.transform = boxAt(a, tilt);
      ground.style.transform = floorAt(a, tilt);
      sides.forEach((f, i) => {
        if (f === "top") return;
        const on = faces(a, FACING[f]), dark = on ? (Math.round(shade(a, FACING[f]) * 50) / 50).toFixed(2) : "off";
        if (shades.get(f) === dark) return;
        shades.set(f, dark);
        panels[i].style.visibility = on ? "visible" : "hidden";
        if (on) panels[i].style.setProperty("--shade", dark);
      });
    };
    const tick = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016, calm = still.matches;
      last = t;
      if (!held.current) {
        own.current += speed.current * dt;
        speed.current *= Math.exp(-3 * dt);
        own.current *= calm ? 0 : Math.exp(-(drag ? 1.5 : 3) * dt * (Math.abs(speed.current) < 12 ? 1 : 0));
        if (Math.abs(own.current) < 0.05 && Math.abs(speed.current) < 1) own.current = speed.current = 0;
      }
      const want = over.current && !calm ? hover : 0;
      lean += (want - lean) * (1 - Math.exp(-4 * dt));
      if (Math.abs(want - lean) < 0.05) lean = want;
      const k = intro && !calm ? Math.min(1, (age += dt) / 2.6) : 1;
      let a = rest.current + own.current + lean + intro * (1 - k) ** 3, tilt = TILT;
      if (scroll && !calm && !pinned) a += scroll * Math.max(-0.6, Math.min(0.6, (mid - scrollY) / innerHeight - 0.5));
      if (ride && pinned && !calm) {
        const r = Math.max(0, Math.min(1, ((scrollY - pinTop) / pinRun - ride.from) / (ride.to - ride.from))), e = r * r * (3 - 2 * r);
        a += (ride.turn - a) * e;
        tilt += (ride.tilt - TILT) * e;
      }
      paint(a, tilt);
      // Anything still moving by itself asks for another frame. Otherwise it sleeps until it is woken.
      frame = k < 1 || held.current || own.current || speed.current || lean !== want ? requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    };
    const go = () => { if (near && !frame) frame = requestAnimationFrame(tick); };
    wake.current = go;
    const enter = () => { over.current = true; go(); }, leave = () => { over.current = false; go(); };
    host?.addEventListener("pointerenter", enter);
    host?.addEventListener("pointerleave", leave);
    const unsize = onSize(() => { measure(); go(); });
    const unscroll = scroll || ride ? onScroll(() => { if (near && !frame) tick(performance.now()); }) : null;
    const seen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near) { measure(); go(); } else { cancelAnimationFrame(frame); frame = 0; last = 0; }
    }, { rootMargin: "10%" });
    seen.observe(el);
    return () => { cancelAnimationFrame(frame); wake.current = () => {}; seen.disconnect(); unsize(); unscroll?.(); host?.removeEventListener("pointerenter", enter); host?.removeEventListener("pointerleave", leave); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `sides` follows `drag`
  }, [scroll, hover, intro, drag, ride?.turn, ride?.tilt, ride?.from, ride?.to]);

  const grab = drag ? {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.setPointerCapture(e.pointerId); held.current = { x: e.clientX, from: own.current }; speed.current = 0; wake.current(); },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      if (!held.current) return;
      const next = held.current.from + (e.clientX - held.current.x) * 0.55;
      speed.current = (next - own.current) * 20;
      own.current = next;
    },
    onPointerUp: () => { held.current = null; wake.current(); },
    onPointerCancel: () => { held.current = null; wake.current(); },
  } : {};

  const src = (f: string) => `/packs/faces/${p.code.toLowerCase()}-${f}.webp`;
  return (
    <div ref={root} role="img" aria-label={label ?? `${p.fullName} carton. Pack design concept.`} className={`carton ${drag ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""} ${className}`} {...grab}>
      <div className="carton-view">
        <div ref={floor} className="carton-floor" style={{ transform: floorAt(turn + intro) }}><b className="far" /><b className="near" /></div>
        <div ref={box} className="carton-box" style={{ transform: boxAt(turn + intro) }}>
          {sides.map((f) => (
            <i key={f} className={`face-${f}`} style={{ background: f === "side" ? "#121211" : p.colour.ground, ...(f === "top" ? { "--shade": 0 } : { "--shade": shade(turn + intro, FACING[f]).toFixed(2), visibility: faces(turn + intro, FACING[f]) ? "visible" : "hidden" }) } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(f)} srcSet={`${src(`${f}-s`)} ${f === "side" || f === "info" ? 240 : 520}w, ${src(f)} ${f === "side" || f === "info" ? 460 : 1000}w`} sizes={f === "side" || f === "info" ? "(max-width: 48rem) 18vw, 17vw" : "(max-width: 48rem) 40vw, 36vw"} alt="" width={f === "side" || f === "info" ? 460 : 1000} height={f === "top" ? 460 : 1860} draggable={false} decoding="async" loading={priority && (f === "front" || f === "side") ? "eager" : "lazy"} fetchPriority={priority && f === "front" ? "high" : undefined} />
            </i>
          ))}
        </div>
      </div>
    </div>
  );
}
