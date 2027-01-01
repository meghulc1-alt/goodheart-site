"use client";
import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  color?: string;
  lines?: number;
  /** Line thickness in px. */
  weight?: number;
  /** settle: the long rule, each wave 1.4 times longer, then calm. even: the pack wave, with this many waves. */
  waves?: number;
  /** Swing of the middle line, as a share of the height. */
  swing?: number;
  /** Draw once, left to right, when it comes into view. Then hold still. */
  draw?: boolean;
  /** Moving across it stretches the wave. It only ever gets longer. */
  stretch?: boolean;
};

const R = 1.4;

/** Follows the brand book: starts busy on the left, gets longer, settles. Never speeds up, never loops. */
export function Wave({ className = "", color = "#15171C", lines = 30, weight = 2, waves, swing = 0.17, draw = false, stretch = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, last = 0;
    let shown = draw && !still ? 0 : 1;
    let started = shown === 1;
    let len = 1, want = 1;

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color;
      ctx.lineWidth = weight;
      ctx.lineJoin = "round";
      const small = w < 700;
      const n = small ? Math.round(lines * 0.8) : lines;
      const first = Math.max(w * (small ? 0.075 : 0.042), 24) * len;
      const step = 3;
      for (let i = 0; i < n; i++) {
        const v = n === 1 ? 0.5 : i / (n - 1);
        const y0 = weight + (h - weight * 2) * v;
        // never swing past the top or bottom line
        const a = Math.min(h * swing * Math.pow(Math.sin(Math.PI * v), waves ? 0.8 : 0.7), h * Math.min(v, 1 - v) * 0.94);
        // the middle line enters first, the others join it one at a time
        const late = Math.abs(v - 0.5) * 0.7;
        const end = w * Math.min(1, Math.max(0, shown * 1.7 - late));
        if (end <= 0) continue;
        ctx.beginPath();
        for (let x = 0; x <= end + step; x += step) {
          const px = Math.min(x, end);
          const u = px / w;
          let y: number;
          if (waves) {
            y = y0 + a * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.55) * Math.sin(2 * Math.PI * waves * u + v * 2.2 - 0.6);
          } else {
            const k = Math.log(1 + ((R - 1) * px) / first) / Math.log(R);
            const calm = u < 0.56 ? 1 : 0.5 + 0.5 * Math.cos(Math.PI * Math.min(1, (u - 0.56) / 0.4));
            y = y0 - a * calm * Math.sin(2 * Math.PI * k + v * 1.5 - 0.7);
          }
          if (x === 0) ctx.moveTo(px, y);
          else ctx.lineTo(px, y);
        }
        ctx.stroke();
      }
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
      last = t;
      let busy = false;
      if (started && shown < 1) {
        shown = Math.min(1, shown + dt / 2.6);
        busy = true;
      }
      if (Math.abs(want - len) > 0.002) {
        len += (want - len) * (1 - Math.exp(-dt * 3.2));
        busy = true;
      }
      paint();
      if (busy) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; }
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const size = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      const d = Math.min(2, devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      el.width = Math.round(w * d);
      el.height = Math.round(h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      paint();
    });
    size.observe(el);

    const see = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) { started = true; go(); }
    }, { threshold: 0.15 });
    see.observe(el);

    const host = el.parentElement!.parentElement!;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      want = 1 + 1.1 * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      go();
    };
    const leave = () => { want = 1; go(); };
    if (stretch && !still) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      see.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [color, lines, weight, waves, swing, draw, stretch]);

  return <span aria-hidden="true" className={`relative block h-full w-full ${className}`}><canvas ref={ref} className="absolute inset-0 h-full w-full" /></span>;
}
