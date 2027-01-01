import Link from "next/link";

/** Each word lifts out of the dark as the reader reaches it. Without scroll timelines, or with reduced motion, it is simply there. */
function Words({ children, className = "" }: { children: string; className?: string }) {
  return <p className={className}>{children.split(" ").map((w, i, all) => <span key={i} className="word" style={{ "--k": i % 11 } as React.CSSProperties}>{i < all.length - 1 ? `${w} ` : w}</span>)}</p>;
}

/** The one thing we want people to remember. Type on black, nothing else. */
export function Statement() {
  return (
    <section aria-labelledby="statement" className="overflow-clip bg-black text-ivory">
      <div className="wrap pt-[clamp(5rem,10vw,10rem)] pb-[clamp(4.5rem,8vw,8rem)]">
        <h2 id="statement" className="dx text-[clamp(3.5rem,13vw,12.4rem)]"><span className="block">Choose it like</span><span className="block">you’ll live with it.</span></h2>
        <div className="mt-[clamp(3.5rem,8vw,8rem)] grid gap-y-[clamp(2rem,3.4vw,3.25rem)] md:ml-[33.3%]">
          <Words className="say max-w-[24em]">Trends ask for thirty days of your attention. Your health deserves a longer look than that.</Words>
          <Words className="say max-w-[24em]">You turn the pack over and read the small print. You ask who paid for the study. You would rather hear “we don’t know” than a promise.</Words>
          <Words className="say max-w-[24em]">We work for that person. One main ingredient, a stated amount, and the evidence with its gaps left in. When the market moves on, our standards stay where they are.</Words>
        </div>
        <div className="mt-[clamp(4rem,9vw,9rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-7 border-t border-ivory/25 pt-8">
          <p className="d1">Because you will.</p>
          <Link href="/about" className="link mb-2 font-medium">What Longwave stands for</Link>
        </div>
      </div>
    </section>
  );
}
