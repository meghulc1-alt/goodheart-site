import Link from "next/link";
import { loop } from "@/lib/loop.ts";
import { Ring } from "./ring";

/** The Loop on the homepage. The whole idea sits inside the ring, and the sachets light as it comes up the screen. */
export function LoopHome() {
  return (
    <section aria-labelledby="loop-t" className="part overflow-clip bg-black text-ivory">
      <div className="wrap py-[clamp(4rem,7vw,7rem)]">
        <div className="mx-auto w-full max-w-[min(54rem,calc(100svh-5rem))] max-lg:max-w-[38rem] max-sm:-mx-[2.5%] max-sm:w-[105%]">
          <Ring sizes="(min-width: 64rem) 54rem, 100vw" className="ring-fill">
            <div>
              <h2 id="loop-t" className="d1 text-[clamp(2rem,min(5.4vw,9svh),5.2rem)] max-sm:text-[9.2vw]">90 days.<br />Two tests.<br />Your numbers.</h2>
              <p className="lead mx-auto mt-6 max-w-[24rem] max-sm:hidden">A blood test before your first Natto sachet, and another at Day 90. Then both, side by side.</p>
              <Link href={loop.href} className="btn btn-ivory mt-7 max-sm:hidden">Discover the 90-Day Loop</Link>
            </div>
          </Ring>
        </div>
        <div className="mt-9 sm:hidden"><p className="lead">A blood test before your first Natto sachet, and another at Day 90. Then both, side by side.</p><Link href={loop.href} className="btn btn-ivory mt-7 w-full">Discover the 90-Day Loop</Link></div>
      </div>
    </section>
  );
}

/** The Loop on the Natto page, straight after the packs. */
export function LoopNatto() {
  const path: [string, string][] = [["Day 0", "Blood test and blood pressure"], ["Every morning", "One sachet in water"], ["Day 90", "The same measurements again"], ["Your report", "Both days, side by side"]];
  return (
    <section aria-labelledby="loop-t" className="part relative mt-[clamp(4rem,7vw,6.5rem)] overflow-clip bg-black text-ivory">
      <div className="absolute top-1/2 -right-[13rem] w-[min(58vw,54rem)] -translate-y-1/2 max-lg:hidden" aria-hidden="true"><Ring sizes="54rem" className="ring-fill" /></div>
      <div className="wrap relative py-[clamp(4rem,8vw,8rem)]">
        <h2 id="loop-t" className="d0 text-[clamp(3.3rem,6.9vw,7.2rem)]"><span className="block">90 days.</span><span className="block">Two tests.</span><span className="block">Your numbers.</span></h2>
        <p className="lead mt-7 max-w-[27rem]">Start with a baseline. Follow a daily routine. Measure again.</p>
        <dl className="mt-9 grid max-w-[44rem] gap-x-8 gap-y-5 border-t border-ivory/25 pt-5 max-sm:gap-y-3 sm:grid-cols-4 lg:max-w-[42rem]">{path.map(([k, v]) => <div key={k} className="max-sm:grid max-sm:grid-cols-[8rem_1fr]"><dt className="font-medium">{k}</dt><dd className="small text-ivory/85 sm:mt-1">{v}</dd></div>)}</dl>
        <p className="mt-10"><Link href={loop.href} className="btn btn-ivory">Discover the 90-Day Loop</Link></p>
        <p className="note mt-4 max-w-[30rem]">Loop 90 will be sold separately, at its own price. Testing isn’t part of the Daily packs above.</p>
      </div>
    </section>
  );
}
