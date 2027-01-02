import { arcHeight } from "@/lib/arcs.ts";

const N = 365, PEAK = 1.62 ** 2;
const at = (i: number) => arcHeight((i + 0.5) / N);

/** Thirty years as 365 lines of thirty days each. The tips trace the Longwave line. The heavy one is a thirty-day plan. */
export function Days() {
  const r = 126, base = PEAK * r + 2, height = base + 1.62 * r + 2, step = 1320 / N;
  const wide = Array.from({ length: N }, (_, i) => (i === 0 ? "" : `M${((i + 0.5) * step).toFixed(1)} ${base.toFixed(1)}V${(base - Math.sign(at(i)) * Math.max(5, Math.abs(at(i)) * r)).toFixed(1)}`)).join("");
  const tr = 62, tb = 1.62 * tr + 6, tw = tb + PEAK * tr + 4, ts = 1.95;
  const tall = Array.from({ length: N }, (_, i) => (i === 0 ? "" : `M${tb.toFixed(1)} ${((i + 0.5) * ts).toFixed(1)}H${(tb + Math.sign(at(i)) * Math.max(4, Math.abs(at(i)) * tr)).toFixed(1)}`)).join("");
  const label = "365 thin lines side by side. Their tips trace one long wave. The first line is heavier than the rest.";
  return (
    <>
      <div className="relative max-md:hidden" role="img" aria-label={label}>
        <div className="wipe"><svg viewBox={`0 0 1320 ${height.toFixed(0)}`} className="block w-full"><path d={wide} stroke="var(--color-graphite)" strokeWidth="0.9" /></svg></div>
        <svg viewBox={`0 0 1320 ${height.toFixed(0)}`} className="absolute inset-0 w-full"><path d={`M${(step * 0.5).toFixed(1)} ${(base + 64).toFixed(1)}V${(base - 64).toFixed(1)}`} stroke="var(--color-ink)" strokeWidth="4" /></svg>
      </div>
      <div className="relative mx-auto w-full max-w-[22rem] md:hidden" role="img" aria-label={label}>
        <div className="wipe down"><svg viewBox={`0 0 ${tw.toFixed(0)} ${(N * ts).toFixed(0)}`} className="block w-full"><path d={tall} stroke="var(--color-graphite)" strokeWidth="0.7" /></svg></div>
        <svg viewBox={`0 0 ${tw.toFixed(0)} ${(N * ts).toFixed(0)}`} className="absolute inset-0 w-full"><path d={`M${(tb - 46).toFixed(1)} 1.2H${(tb + 46).toFixed(1)}`} stroke="var(--color-ink)" strokeWidth="3.4" /></svg>
      </div>
    </>
  );
}
