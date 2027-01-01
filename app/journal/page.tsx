import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { posts } from "@/lib/journal.ts";
export const metadata: Metadata = { title: "Journal", description: "Short, plain explanations of supplements and the science behind them." };
export default function Journal() {
  return (
    <>
      <PageHead tone="tide" title="Journal" lead="One question at a time, answered in plain words." />
      <div className="wrap py-14 md:py-20"><div className="rows">
        {posts.map((p) => (
          <Link key={p.slug} href={`/journal/${p.slug}`} className="group grid items-baseline gap-x-10 gap-y-3 py-10 md:grid-cols-[1.4fr_1fr_5rem]">
            <h2 className="d2 text-[clamp(2.1rem,4.4vw,4rem)] decoration-[3px] underline-offset-[0.1em] group-hover:underline">{p.title}</h2><p className="lead">{p.summary}</p><p className="mono small md:text-right">{p.minutes} min</p>
          </Link>
        ))}
      </div></div>
    </>
  );
}
