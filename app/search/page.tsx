import type { Metadata } from "next";
import Link from "next/link";
import { search } from "@/lib/search.ts";
export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").slice(0, 80);
  const hits = search(q, 40);
  return (
    <div className="wrap min-h-[60vh] pt-12 pb-24">
      <h1 className="d2">Search</h1>
      <form action="/search" className="mt-8 flex max-w-[44rem] flex-col gap-3 sm:flex-row">
        <label className="flex-1"><span className="sr-only">Search Longwave</span><input key={q} name="q" type="search" defaultValue={q} className="field" placeholder="An ingredient, a product or a question" /></label>
        <button className="btn btn-night">Search</button>
      </form>
      {q && <p className="mt-8" role="status">{hits.length ? `${hits.length} ${hits.length === 1 ? "result" : "results"} for “${q}”` : `Nothing matches “${q}”. Try an ingredient, like nattokinase.`}</p>}
      {hits.length > 0 && (
        <ul className="rows mt-6">{hits.map((h) => <li key={h.href + h.title}><Link href={h.href} className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[8rem_1fr]"><span>{h.kind}</span><span><span className="text-xl font-medium tracking-tight underline-offset-4 group-hover:underline">{h.title}</span><span className="block">{h.line}</span></span></Link></li>)}</ul>
      )}
    </div>
  );
}
