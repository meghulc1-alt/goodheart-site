"use client";
import { useState, type ReactNode } from "react";
import { categories, type Category } from "@/lib/journal.ts";

/** Articles by subject. Everything is on the page already, so this works without a wait. */
export function Shelf({ items }: { items: { slug: string; category: Category; card: ReactNode; onCover?: boolean }[] }) {
  const [on, setOn] = useState<Category | "">("");
  const count = items.filter((i) => !on || i.category === on).length;
  // The story on the cover isn't repeated below it until you pick its subject.
  const shown = items.filter((i) => (on ? i.category === on : !i.onCover));
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-y border-ink py-2">
        <div role="group" aria-label="Show articles about" className="-ml-3 flex flex-wrap">{(["", ...categories] as const).map((c) => <button key={c} type="button" aria-pressed={on === c} onClick={() => setOn(c)} className="min-h-12 px-3 font-medium text-ink/75 decoration-1 underline-offset-8 hover:text-ink aria-pressed:text-ink aria-pressed:underline">{c || "Everything"}</button>)}</div>
        <p role="status" className="small">{count} {count === 1 ? "article" : "articles"}</p>
      </div>
      <div className="mt-10 grid gap-x-[clamp(1.25rem,2.4vw,2.5rem)] gap-y-16 sm:grid-cols-2 md:mt-14">{shown.map((i) => <div key={i.slug}>{i.card}</div>)}</div>
    </>
  );
}
