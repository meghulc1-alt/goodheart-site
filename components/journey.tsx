"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { onScroll, onSize } from "@/lib/scroll.ts";
import { Ring } from "./ring";

export type Step = { id: string; when: string; title: string; body: ReactNode; /** Where the dial stands when this step is read. */ day: number };

/**
 * The opening of the Loop page. On a wide screen the ring stays beside you while the steps go past, and its sachets light one a day.
 * On a phone it is a list down a line, because a circle that small can't be read.
 */
export function Journey({ intro, steps }: { intro: ReactNode; steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const shadeOf = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = root.current!, wide = matchMedia("(min-width: 64rem)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
    const stops = [...el.querySelectorAll<HTMLElement>("[data-day]")], marks = [...el.querySelectorAll<HTMLElement>("[data-mark]")];
    let shown = -1, begun = false, start = 0, at: (readonly [number, number])[] = [];
    const size = () => {
      if (!wide.matches) return;
      start = el.getBoundingClientRect().top + scrollY;
      at = stops.map((s) => { const r = s.getBoundingClientRect(); return [r.top + scrollY + r.height / 2, Number(s.dataset.day)] as const; });
    };
    const read = (y: number) => {
      if (!wide.matches || !dial.current || !at.length) return;
      const eye = y + innerHeight * 0.55;
      let day = at[0][1];
      for (let i = 0; i < at.length; i++) {
        if (at[i][0] > eye) { if (i) { const k = (eye - at[i - 1][0]) / (at[i][0] - at[i - 1][0]); day = calm.matches ? (k > 0.5 ? at[i][1] : at[i - 1][1]) : at[i - 1][1] + (at[i][1] - at[i - 1][1]) * Math.max(0, Math.min(1, (k - 0.12) / 0.76)); } break; }
        day = at[i][1];
      }
      const now = y - start > innerHeight * 0.3, d = Math.round(day);
      if (now !== begun) { begun = now; dial.current.toggleAttribute("data-begun", now); }
      if (d === shown) return;
      shown = d;
      shadeOf.current!.style.setProperty("--day", String(d));
      if (num.current) num.current.textContent = String(d);
      marks.forEach((m) => { const on = Number(m.dataset.mark) <= d; if (m.hasAttribute("data-on") !== on) m.toggleAttribute("data-on", on); });
    };
    shadeOf.current = dial.current!.querySelector<HTMLElement>(".ring-shade");
    size();
    const unsize = onSize(size), unscroll = onScroll(read);
    return () => { unsize(); unscroll(); };
  }, []);

  const mark = "absolute text-[0.9375rem] font-medium text-ivory/45 transition-colors duration-500 data-on:text-ivory";
  return (
    <section ref={root} data-head="dark" className="relative -mt-[4.5rem] bg-black text-ivory">
      <div className="wrap lg:grid lg:grid-cols-[1fr_1.18fr] lg:gap-x-[clamp(2rem,4vw,4rem)]">
        <div>
          <div data-day="90" className="pt-[7.5rem] lg:flex lg:min-h-[calc(100svh-2rem)] lg:flex-col lg:justify-center lg:pt-[4.5rem] lg:pb-10">{intro}</div>
          <div className="mx-auto mt-10 w-full max-w-[34rem] lg:hidden"><Ring priority sizes="(min-width: 34rem) 34rem, 92vw"><p><span className="d0 block text-[clamp(4.5rem,23vw,8rem)]">90</span><span className="mt-1 block">sachets, one a day</span></p></Ring></div>
          <ol id="days" className="journey relative mt-16 lg:mt-0">
            {steps.map((s) => (
              <li key={s.id} id={s.id} data-day={s.day} className="relative pb-16 pl-9 last:pb-20 lg:flex lg:min-h-[74svh] lg:flex-col lg:justify-center lg:py-10 lg:pl-0">
                <p className="d3 text-ivory/70">{s.when}</p>
                <h2 className="d2 mt-2 max-w-[12ch]">{s.title}</h2>
                <div className="mt-5 max-w-[30rem] space-y-5">{s.body}</div>
              </li>
            ))}
          </ol>
        </div>
        <div className="max-lg:hidden">
          <div ref={dial} className="dial sticky top-0 flex h-svh items-center justify-center pt-[3.5rem]" aria-hidden="true">
            <div className="relative w-[min(100%,calc(100svh-11rem))]">
              <Ring priority sizes="(min-width: 64rem) 50vw, 1px" className="m-[3%]">
                <p className="dial-open"><span className="d0 block text-[clamp(6rem,11vw,11rem)]">90</span><span className="lead mt-2 block">sachets, one a day</span></p>
                <p className="dial-day"><span className="lead block">Day</span><span ref={num} className="d0 mt-5 block text-[clamp(7rem,13vw,13rem)] tabular-nums">0</span></p>
              </Ring>
              <span data-mark="0" className={`${mark} -top-3 left-[51.5%]`}>Day 0</span>
              <span data-mark="90" className={`${mark} -top-3 right-[51.5%]`}>Day 90</span>
              <span className="absolute -top-4 left-1/2 h-[14%] w-px bg-ivory/60" />
              <span data-mark="30" className={`${mark} right-[1%] bottom-[16%]`}>Day 30</span>
              <span data-mark="60" className={`${mark} bottom-[16%] left-[1%]`}>Day 60</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Ninety short lines, filled as you scroll. Three rows, so Day 30 and Day 60 fall at the end of a row. */
export function Mornings() {
  return (
    <div className="mornings max-w-[21rem] space-y-2.5 lg:hidden" aria-hidden="true">
      {[30, 60, 90].map((n, i) => <div key={n} className="flex items-end gap-3"><span className="morning relative h-7 flex-1 overflow-clip" style={{ "--r": i } as React.CSSProperties} /><span className="note w-12">Day {n}</span></div>)}
    </div>
  );
}
