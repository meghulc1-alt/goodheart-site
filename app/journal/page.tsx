import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/covers";
import { PageHead } from "@/components/ui";
import { posts } from "@/lib/journal.ts";
export const metadata: Metadata = { title: "Journal", description: "Short, plain explanations of supplements and the science behind them." };

export default function Journal() {
  return (
    <>
      <PageHead title="Journal" lead="One question at a time, answered in plain words." />
      <div className="wrap grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-20 pb-36 md:grid-cols-2">
        {posts.map((p, i) => (
          <Link key={p.slug} href={`/journal/${p.slug}`} className={`group ${i === 0 ? "grid items-end gap-x-[clamp(1.5rem,3vw,3rem)] md:col-span-2 md:grid-cols-[1.5fr_1fr]" : ""}`}>
            <div className="overflow-hidden"><Cover slug={p.slug} className="aspect-[16/10] transition-transform duration-[1.2s] ease-(--ease-long) group-hover:scale-[1.025]" /></div>
            <div className={i === 0 ? "max-md:mt-7" : "mt-7"}><h2 className="d2 max-w-[13ch] underline-offset-[0.12em] group-hover:underline group-hover:decoration-1">{p.title}</h2><p className="lead mt-4 max-w-[30rem]">{p.summary}</p><p className="note mt-4">{p.minutes} min read</p></div>
          </Link>
        ))}
      </div>
    </>
  );
}
