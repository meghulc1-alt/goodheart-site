import Link from "next/link";

/** What anyone choosing a supplement should ask, and where we answer it. Written to hold for every product we ever make. */
const ASK: [string, string, string, string][] = [
  ["What exactly is in it?", "A named ingredient tells you something. A “proprietary blend” doesn’t. We name the main ingredient on the front of every pack.", "See a pack, side by side", "/shop#compare"],
  ["How much?", "An amount only helps if you can hold it up against the research. Ours is printed on the front, in the unit researchers use.", "What the numbers mean", "/journal/what-is-an-fu"],
  ["Has it been tested in people?", "A dish, a mouse and a person are three different things. We list every study we rely on, say which kind it is, and write down what it didn’t find.", "Read the studies", "/science"],
  ["Who shouldn’t take it?", "Every supplement is wrong for someone. We put that on the front too, and we ask again before you pay. Some people we turn away.", "Read the safety notes", "/products/natto#safety"],
  ["Will this form suit me?", "A sachet in water or a softgel with breakfast. The best format is the one you’ll still be taking next month.", "Compare the formats", "/shop#compare"],
  ["Who checked it?", "Look for a report with a laboratory’s name on it. We haven’t published ours yet, so for now our answer is “not good enough”.", "See what’s missing", "/approach#documents"],
];

export function Questions() {
  return (
    <section aria-labelledby="ask" className="bg-white">
      <div className="wrap grid gap-x-[clamp(3rem,7vw,7rem)] gap-y-10 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-[1fr_1.35fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="ask" className="d1 up max-w-[9ch]">Ask it anything.</h2>
          <p className="lead mt-7 max-w-[27rem]">Not everyone needs a supplement. If you’ve decided to look at one, these six questions will tell you more than the front of any pack.</p>
          <p className="mt-5 max-w-[27rem] text-ink/75">If a brand can’t answer them, keep walking. That includes us.</p>
        </div>
        <div className="rows ask">
          {ASK.map(([q, a, t, h], i) => (
            <details key={q} name="ask" className="acc" open={i === 0}>
              <summary><h3 className="d3 text-[clamp(1.5rem,2.5vw,2.45rem)]">{q}</h3></summary>
              <div className="max-w-[34rem] pb-8"><p className="lead">{a}</p><p className="mt-4"><Link href={h} className="link font-medium">{t}</Link></p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
