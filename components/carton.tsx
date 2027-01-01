"use client";
import { useEffect, useRef, type PointerEvent } from "react";
import type { Product } from "@/lib/products/index.ts";

const FACES = ["front", "side", "back", "info", "top"] as const;
const FACING = { front: 0, side: 90, back: 180, info: -90 } as const;
const TILT = -3.5;
const rad = Math.PI / 180;

/** How dark a face is when the box is turned. The light comes from the front left. */
const shade = (turn: number, facing: number) => {
  const a = (turn + facing) * rad;
  return Math.max(0, 0.34 * (1 - Math.max(0, -0.5 * Math.sin(a) + 0.87 * Math.cos(a)) * 1.04));
};
const boxAt = (turn: number, tilt = TILT) => `rotateX(${tilt.toFixed(2)}deg) rotateY(${turn.toFixed(2)}deg)`;
const floorAt = (turn: number, tilt = TILT) => `rotateX(${tilt.toFixed(2)}deg) translateY(calc(var(--h) / 2)) rotateX(90deg) rotateZ(${(-turn).toFixed(2)}deg)`;

/**
 * A carton you can turn. It is a real box made from the flat pack artwork, so the label is never redrawn or bent.
 * `turn` is the resting angle in degrees. Negative shows the dark side panel, 180 the back.
 */
export function Carton({ p, turn = -27, sway = 0, scroll = 0, drag = false, hover = 0, intro = 0, priority = false, label, className = "", phase = 0, ride }: {
  p: Product;
  turn?: number;
  /** Slow movement either side of the resting angle, in degrees. */
  sway?: number;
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
  phase?: number;
  /** Follow the pinned opening of the homepage: where it ends up, and how much of the scroll it takes to get there. */
  ride?: { turn: number; tilt: number; from: number; to: number };
}) {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const rest = useRef(turn);
  const held = useRef<{ x: number; from: number } | null>(null);
  const own = useRef(0);
  const speed = useRef(0);
  const over = useRef(false);

  useEffect(() => {
    // Take the shortest way round to the new view.
    const now = rest.current + own.current;
    rest.current = turn + Math.round((now - turn) / 360) * 360;
    own.current = now - rest.current;
    speed.current = 0;
  }, [turn]);

  useEffect(() => {
    const el = root.current!, still = matchMedia("(prefers-reduced-motion: reduce)");
    const host = hover ? el.closest<HTMLElement>("a, article") ?? el : null;
    const enter = () => { over.current = true; }, leave = () => { over.current = false; };
    host?.addEventListener("pointerenter", enter);
    host?.addEventListener("pointerleave", leave);
    let live = true, frame = 0, last = 0, lean = 0, shown = NaN, clock = 0, age = 0;
    const pin = ride ? el.closest<HTMLElement>("[data-opening]") : null;
    let tilted = TILT;
    const paint = (a: number, tilt = TILT) => {
      if ((Math.abs(a - shown) < 0.01 && Math.abs(tilt - tilted) < 0.01) || !box.current || !floor.current) return;
      shown = a;
      tilted = tilt;
      box.current.style.transform = boxAt(a, tilt);
      floor.current.style.transform = floorAt(a, tilt);
      FACES.forEach((f, i) => f !== "top" && (box.current!.children[i] as HTMLElement).style.setProperty("--shade", shade(a, FACING[f]).toFixed(3)));
    };
    const tick = (t: number) => {
      if (!live) return;
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0);
      last = t;
      const calm = still.matches;
      if (!held.current) {
        own.current += speed.current * dt;
        speed.current *= Math.exp(-3 * dt);
        own.current *= calm ? 0 : Math.exp(-(drag ? 1.5 : 3) * dt * (Math.abs(speed.current) < 12 ? 1 : 0));
        clock += dt;
      }
      lean += ((over.current && !calm ? hover : 0) - lean) * Math.min(1, dt * 4);
      const k = intro && !calm ? Math.min(1, (age += dt) / 2.6) : 1;
      let a = rest.current + own.current + lean + intro * (1 - k) ** 3;
      if (!calm) {
        a += sway * Math.sin(clock * 0.55 + phase);
        if (scroll) {
          const r = el.getBoundingClientRect();
          a += scroll * Math.max(-0.6, Math.min(0.6, (r.top + r.height / 2) / innerHeight - 0.5));
        }
      }
      if (ride && pin && !calm && getComputedStyle(pin).getPropertyValue("--pinned")) {
        const r = pin.getBoundingClientRect(), k = Math.max(0, Math.min(1, (-r.top / (r.height - innerHeight) - ride.from) / (ride.to - ride.from))), e = k * k * (3 - 2 * k);
        paint(a + (ride.turn - a) * e, TILT + (ride.tilt - TILT) * e);
      } else paint(a);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    }, { rootMargin: "10%" });
    seen.observe(el);
    return () => { live = false; cancelAnimationFrame(frame); seen.disconnect(); host?.removeEventListener("pointerenter", enter); host?.removeEventListener("pointerleave", leave); };
  }, [sway, scroll, hover, intro, drag, phase, ride?.turn, ride?.tilt, ride?.from, ride?.to]);

  const grab = drag ? {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.setPointerCapture(e.pointerId); held.current = { x: e.clientX, from: own.current }; speed.current = 0; },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      if (!held.current) return;
      const next = held.current.from + (e.clientX - held.current.x) * 0.55;
      speed.current = (next - own.current) * 20;
      own.current = next;
    },
    onPointerUp: () => { held.current = null; },
    onPointerCancel: () => { held.current = null; },
  } : {};

  const src = (f: string) => `/packs/faces/${p.code.toLowerCase()}-${f}.webp`;
  return (
    <div ref={root} role="img" aria-label={label ?? `${p.fullName} carton. Pack design concept.`} className={`carton ${drag ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""} ${className}`} {...grab}>
      <div className="carton-view">
        <div ref={floor} className="carton-floor" style={{ transform: floorAt(turn + intro) }}><b className="far" /><b className="near" /></div>
        <div ref={box} className="carton-box" style={{ transform: boxAt(turn + intro) }}>
          {FACES.map((f) => (
            <i key={f} className={`face-${f}`} style={{ background: f === "side" ? "#121211" : p.colour.ground, ...(f === "top" ? { "--shade": 0 } : { "--shade": shade(turn + intro, FACING[f]).toFixed(3) }) } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(f)} alt="" width={f === "side" || f === "info" ? 460 : 1000} height={f === "top" ? 460 : 1860} draggable={false} decoding="async" loading={priority && (f === "front" || f === "side") ? "eager" : "lazy"} fetchPriority={priority && f === "front" ? "high" : undefined} />
            </i>
          ))}
        </div>
      </div>
    </div>
  );
}
