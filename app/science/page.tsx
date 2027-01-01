import type { Metadata } from "next";
import Link from "next/link";
import { Strength } from "@/components/evidence";
import { PageHead } from "@/components/ui";
import { Wave } from "@/components/wave";
import { posts } from "@/lib/journal.ts";
import { getProduct } from "@/lib/products/index.ts";
import { ingredients, studies, WEIGHTS, type Study } from "@/lib/science.ts";

export const metadata: Metadata = { title: "Our science", description: "Ingredients, the studies behind them, and how we decide what a study can tell you." };

export default function Science() {
  return (
    <>
      <PageHead tone="night" title="Read the studies with us" lead="Every ingredient we use, every study we rely on, and what each one can’t tell you.">
        <div className="h-44 md:h-64"><Wave color="#F2B690" lines={18} draw weight={2} /></div>
      </PageHead>

      <section aria-labelledby="ing">
        <h2 id="ing" className="sr-only">Ingredients</h2>
        <div className="grid lg:grid-cols-2">
          {ingredients.map((i) => {
            const p = getProduct(i.product)!;
            return (
              <Link key={i.slug} href={`/science/${i.slug}`} className="group relative block overflow-hidden px-[clamp(1.25rem,4.2vw,4rem)] pt-14 pb-56 md:pt-20 md:pb-72" style={{ background: p.colour.ground }}>
                <span className="absolute inset-x-0 bottom-0 h-44 md:h-56"><Wave waves={p.waves * 1.2} color="#15171C" lines={12} swing={0.14} /></span>
                <span className="relative block"><span className="d2 block">{i.name}</span><span className="lead mt-5 block max-w-[26rem]">{i.line}</span>
                  <span className="mt-8 block font-medium underline-offset-8 group-hover:underline">{studies.filter((s) => s.ingredient === i.slug).length} papers</span></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="grading" className="band">
        <div className="wrap">
          <h2 className="d2 max-w-[14ch]">How we grade evidence</h2>
          <p className="lead mt-6 max-w-[38rem]">Not every study can answer the same question. We sort them into four kinds. The longer the wave, the more it can tell you.</p>
          <ol className="rows mt-12">
            {([4, 3, 2, 1] as Study["weight"][]).map((w) => (
              <li key={w} className="grid items-center gap-x-10 gap-y-3 py-7 md:grid-cols-[10rem_1fr_1.6fr]"><Strength weight={w} /><h3 className="d3">{WEIGHTS[w].name}</h3><p className="lead">{WEIGHTS[w].meaning}</p></li>
            ))}
          </ol>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <div><h3 className="text-xl font-semibold tracking-tight">Ingredient or product?</h3><p className="mt-3">A study of an ingredient is not a study of our pack. None of our finished products has been through a clinical trial, and we say so on each page.</p></div>
            <div><h3 className="text-xl font-semibold tracking-tight">Who paid?</h3><p className="mt-3">When the authors worked for a company that sells the ingredient, we tell you, and we don’t build a claim on it.</p></div>
            <div><h3 className="text-xl font-semibold tracking-tight">When it changes</h3><p className="mt-3">New research can prove us wrong. When it does, we change the page. Last checked January 2027.</p></div>
          </div>
        </div>
      </section>

      <section className="band bg-tide">
        <div className="wrap">
          <h2 className="d2 pb-10">Plain explanations</h2>
          <div className="rows">{posts.map((p) => <Link key={p.slug} href={`/journal/${p.slug}`} className="group grid items-baseline gap-x-10 gap-y-2 py-6 md:grid-cols-[1.3fr_1fr]"><span className="d3 underline-offset-4 group-hover:underline">{p.title}</span><span className="lead">{p.summary}</span></Link>)}</div>
        </div>
      </section>
    </>
  );
}
