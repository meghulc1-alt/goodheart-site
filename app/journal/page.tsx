import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { posts } from "@/lib/journal.ts";
export const metadata: Metadata = { title: "Journal", description: "Short, plain explanations of supplements and the science behind them." };

export default function Journal() {
  return (
    <>
      <PageHead title="Journal" lead="One question at a time, answered in plain words." />
      <div className="wrap pb-36"><div className="rows">
        {posts.map((p) => (
          <Link key={p.slug} href={`/journal/${p.slug}`} className="group grid items-baseline gap-x-12 gap-y-4 py-12 md:grid-cols-[1.5fr_1fr_6rem] md:py-16">
            <h2 className="d2 max-w-[15ch] underline-offset-[0.12em] group-hover:underline group-hover:decoration-2">{p.title}</h2><p className="lead">{p.summary}</p><p className="note md:text-right">{p.minutes} min read</p>
          </Link>
        ))}
      </div></div>
    </>
  );
}
