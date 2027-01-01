import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Editorial } from "@/components/editorial";
import { Grade } from "@/components/evidence";
import { PageHead } from "@/components/ui";
import { posts } from "@/lib/journal.ts";
import { ingredients, studies, WEIGHTS, type Study } from "@/lib/science.ts";

export const metadata: Metadata = { title: "Our science", description: "Ingredients, the studies behind them, and how we decide what a study can tell you." };

export default function Science() {
  return (
    <>
      <PageHead title="Read the studies with us" lead="Every ingredient we use, every study we rely on, and what each one can’t tell you." />
      <section aria-labelledby="ing" className="wrap pb-[clamp(6rem,12vw,11rem)]">
        <h2 id="ing" className="sr-only">Ingredients</h2>
        <div className="rows">
          {ingredients.map((i) => (
            <Link key={i.slug} href={`/science/${i.slug}`} className="group grid items-baseline gap-x-12 gap-y-3 py-10 md:grid-cols-[1.3fr_1fr_6rem] md:py-14">
              <span className="d2 underline-offset-[0.12em] group-hover:underline group-hover:decoration-2">{i.name}</span>
              <span className="lead">{i.line}</span>
              <span className="note md:text-right">{studies.filter((s) => s.ingredient === i.slug).length} papers</span>
            </Link>
          ))}
        </div>
      </section>

      <Editorial src="molecule" pale look="aspect-square object-[27%_50%] md:aspect-[2/1] md:object-[50%_40%]" alt="A clear, folded shape like a protein, lit from inside, beside long pale threads on a dark ground" note="An imagined enzyme beside protein threads, made by computer. It isn’t a real image of nattokinase, or of anything happening in the body." />

      <section id="grading" className="bg-stone">
        <div className="wrap band">
          <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
            <div><h2 className="d2 max-w-[14ch]">How we grade evidence</h2>
            <p className="lead mt-8 max-w-[34rem]">Not every study can answer the same question. We sort them into four kinds, from the ones that settle most to the ones that settle least.</p></div>
            <div className="relative aspect-[388/170] w-full max-w-[33rem] lg:justify-self-end"><Image src="/editorial/notebook.webp" alt="An open notebook and a pen in low sun. Four words are written down: questions, methods, evidence, next steps" fill quality={90} sizes="(min-width: 64rem) 33rem, 92vw" className="object-cover" /></div>
          </div>
          <ol className="rows mt-16">
            {([4, 3, 2, 1] as Study["weight"][]).map((w) => (
              <li key={w} className="grid items-center gap-x-10 gap-y-3 py-8 md:grid-cols-[9rem_1fr_1.6fr]"><Grade weight={w} /><h3 className="d3">{WEIGHTS[w].name}</h3><p className="text-ink/75">{WEIGHTS[w].meaning}</p></li>
            ))}
          </ol>
          <div className="mt-24 grid gap-x-14 gap-y-12 md:grid-cols-3">
            {[["Ingredient or product?", "A study of an ingredient is not a study of our pack. None of our finished products has been through a clinical trial, and we say so on each page."], ["Who paid?", "When the authors worked for a company that sells the ingredient, we tell you, and we don’t build a claim on it."], ["When it changes", "New research can prove us wrong. When it does, we change the page. Last checked January 2027."]].map(([t, b]) => <div key={t}><h3 className="d3">{t}</h3><p className="mt-4 text-ink/75">{b}</p></div>)}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="d2">Plain explanations</h2>
          <div className="rows mt-12">{posts.map((p) => <Link key={p.slug} href={`/journal/${p.slug}`} className="group grid items-baseline gap-x-10 gap-y-2 py-8 md:grid-cols-[1.3fr_1fr]"><span className="d3 underline-offset-4 group-hover:underline group-hover:decoration-1">{p.title}</span><span className="text-ink/75">{p.summary}</span></Link>)}</div>
        </div>
      </section>
    </>
  );
}
