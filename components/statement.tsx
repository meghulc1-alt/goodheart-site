import Link from "next/link";

/** Each word lifts out of the dark as the reader reaches it. Without scroll timelines, or with reduced motion, it is simply there. */
function Words({ children, className = "" }: { children: string; className?: string }) {
  return <p className={className}>{children.split(" ").map((w, i, all) => <span key={i} className="word" style={{ "--k": i % 11 } as React.CSSProperties}>{i < all.length - 1 ? `${w} ` : w}</span>)}</p>;
}

/** What Longwave believes, in type alone. The word "long" takes the whole width of the page to say, as you scroll. */
export function Statement() {
  return (
    <section aria-labelledby="statement" className="part overflow-clip bg-black text-ivory">
      <div className="wrap pt-[clamp(5rem,9vw,9rem)] pb-[clamp(4.5rem,8vw,8rem)]">
        <h2 id="statement" className="long-title" aria-label="Health is a long game.">
          <span aria-hidden="true">Health is a</span>
          <span aria-hidden="true" className="long">{[..."long"].map((c, i) => <i key={i} style={{ "--i": i } as React.CSSProperties}>{c}</i>)}</span>
          <span aria-hidden="true" className="text-right">game.</span>
        </h2>
        <div className="mt-[clamp(4rem,9vw,9rem)] grid gap-y-[clamp(2rem,3.4vw,3.25rem)] md:ml-[33.3%]">
          <Words className="say max-w-[24em]">Almost anything can look good for thirty days. We’re more interested in what you’ll still be glad you chose years from now.</Words>
          <Words className="say max-w-[24em]">So take your time. Turn the pack over. Ask who paid for the study. We would rather tell you “we don’t know” than make you a promise.</Words>
        </div>
        <div className="mt-[clamp(4rem,9vw,9rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-7 border-t border-ivory/25 pt-8">
          <p className="d2 max-w-[19ch]">Choose it like you’ll live with it. Because you will.</p>
          <Link href="/about" className="link mb-1 font-medium">What Longwave stands for</Link>
        </div>
      </div>
    </section>
  );
}
