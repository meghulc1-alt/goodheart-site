"use client";
import { useEffect, useRef } from "react";

/* Cow's lactoferrin is one chain of 689 amino acids, folded into two lobes that each hold one iron atom.
   So: 689 beads, two lobes, two irons. The count is real. The path inside each lobe is our own drawing. */
const BEADS = 689, LINK = 15;
type V = [number, number, number];

function lobe(n: number, cx: number, cy: number, seed: number, face: number): V[] {
  // A long smooth curve that fills a ball but leaves a cleft on one side, then evenly spaced beads along it.
  const fine: V[] = [];
  for (let i = 0; i <= 9000; i++) {
    const t = (i / 9000) * Math.PI * 2;
    const a = 11 * t + 0.8 * Math.sin(5 * t + seed), b = Math.acos(Math.max(-1, Math.min(1, Math.cos(7.5 * t + seed) * 0.98)));
    const r = 0.56 + 0.42 * Math.sin(17 * t + seed * 2.1) ** 2;
    let x = r * Math.sin(b) * Math.cos(a), y = r * Math.cos(b);
    const z = r * Math.sin(b) * Math.sin(a);
    const fx = Math.cos(face), fy = Math.sin(face), along = x * fx + y * fy, across = -x * fy + y * fx;
    if (along > 0) { const push = Math.sign(across || 1) * 0.3 * along * Math.exp(-((across / 0.5) ** 2)); x += -fy * push; y += fx * push; }
    fine.push([cx + x, cy + y, z]);
  }
  const len = [0];
  for (let i = 1; i < fine.length; i++) len.push(len[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1], fine[i][2] - fine[i - 1][2]));
  const out: V[] = [];
  for (let i = 0, j = 0; i < n; i++) { const want = (i / (n - 1)) * len.at(-1)!; while (j < len.length - 1 && len[j] < want) j++; out.push(fine[j]); }
  return out;
}

function chain() {
  const A = Math.round((BEADS - LINK) / 2), B = BEADS - LINK - A;
  const one = lobe(A, -0.92, 0.3, 0.4, -1.05), two = lobe(B, 0.92, -0.3, 2.2, 2.1);
  const from = one.at(-1)!, to = two[0];
  const link = Array.from({ length: LINK }, (_, i): V => { const t = (i + 1) / (LINK + 1), a = t * Math.PI * 7; return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t + 0.07 * Math.sin(a), from[2] + (to[2] - from[2]) * t + 0.07 * Math.cos(a)]; });
  return [...one, ...link, ...two];
}
const IRON: V[] = [[-0.92 + 0.45 * Math.cos(-1.05), 0.3 + 0.45 * Math.sin(-1.05), 0], [0.92 + 0.45 * Math.cos(2.1), -0.3 + 0.45 * Math.sin(2.1), 0]];

function bead(size: number, light: string, mid: string, dark: string) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d")!, r = size / 2, f = g.createRadialGradient(r * 0.68, r * 0.6, 0, r, r, r);
  f.addColorStop(0, light); f.addColorStop(0.42, mid); f.addColorStop(1, dark);
  g.fillStyle = f; g.beginPath(); g.arc(r, r, r - 0.5, 0, 7); g.fill();
  return c;
}

export function Chain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const beads = chain();
    const tones = [["#F4C27F", "#DF9546", "#8A521C"], ["#F8CF93", "#E9A357", "#9C6025"], ["#FFE0B0", "#F0B068", "#AE6E2E"]].map(([a, b, d]) => bead(64, a, b, d));
    const iron = bead(128, "#7A7873", "#2A2927", "#0A0A09");
    const order = Array.from({ length: beads.length + 2 }, (_, i) => i), depth = new Float32Array(order.length), xs = new Float32Array(order.length), ys = new Float32Array(order.length);
    let w = 0, h = 0, turn = still ? 0.35 : 0, speed = 0, frame = 0, last = 0, hold: number | null = null, dirty = true, age = 0, was = 0, near = false;
    const SWEEP = Math.PI * 5200;   // out, back, and still
    const size = new ResizeObserver(() => { const d = Math.min(2, devicePixelRatio); w = c.width = Math.round(c.clientWidth * d); h = c.height = Math.round(c.clientHeight * d); dirty = true; wake(); });
    size.observe(c);
    const draw = (t: number) => {
      // It turns too slowly for anyone to see more than 30 steps a second. A finger gets every frame.
      if (hold === null && !dirty && Math.abs(speed) < 0.2 && t - last < 30) { frame = requestAnimationFrame(draw); return; }
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
      if (hold === null) { turn += speed * dt; speed *= Math.exp(-2 * dt); }
      const sweep = still || (age += dt * 1000) >= SWEEP ? 0 : Math.sin(age / 5200) * 0.62;
      if (sweep || dirty || sweep !== was || Math.abs(speed) > 0.01 || hold !== null) {
        dirty = false; was = sweep;
        const a = sweep + turn, co = Math.cos(a), si = Math.sin(a), k = Math.min(w / 4.15, h / 3.0);
        for (let i = 0; i < order.length; i++) {
          const p = i < beads.length ? beads[i] : IRON[i - beads.length], x = p[0] * co + p[2] * si, z = -p[0] * si + p[2] * co, s = 7 / (7 - z);
          depth[i] = z; xs[i] = w / 2 + x * k * s; ys[i] = h / 2 - p[1] * k * s;
        }
        order.sort((m, n) => depth[m] - depth[n]);
        g.clearRect(0, 0, w, h);
        for (const i of order) {
          const z = depth[i], s = 7 / (7 - z), r = (i < beads.length ? 0.072 : 0.15) * k * s;
          g.drawImage(i < beads.length ? tones[z < -0.35 ? 0 : z < 0.35 ? 1 : 2] : iron, xs[i] - r, ys[i] - r, r * 2, r * 2);
        }
      }
      // Still: nothing asks for another frame until it is touched or resized.
      frame = sweep || hold !== null || Math.abs(speed) > 0.01 || (!still && age < SWEEP) ? requestAnimationFrame(draw) : 0;
      if (!frame) last = 0;
    };
    const wake = () => { if (near && !frame) frame = requestAnimationFrame(draw); };
    const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); last = 0; frame = 0; near = e.isIntersecting; wake(); });
    seen.observe(c);
    const down = (e: PointerEvent) => { hold = e.clientX; c.setPointerCapture(e.pointerId); wake(); };
    const move = (e: PointerEvent) => { if (hold === null) return; const d = (e.clientX - hold) * 0.008; turn += d; speed = d * 30; hold = e.clientX; };
    const up = () => { hold = null; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); size.disconnect(); c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up); };
  }, []);
  return <canvas ref={ref} role="img" aria-label="A chain of 689 beads folded into two rounded lobes, with one iron atom resting in each" className={`block w-full cursor-grab touch-pan-y active:cursor-grabbing ${className}`} />;
}
