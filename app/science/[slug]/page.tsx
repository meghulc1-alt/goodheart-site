import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyList } from "@/components/evidence";
import { Figure } from "@/components/figures";
import { Crumbs, PageHead } from "@/components/ui";
import { getProduct } from "@/lib/products/index.ts";
import { getStudy, ingredients } from "@/lib/science.ts";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ingredients.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const hit = ingredients.find((x) => x.slug === slug);
  return { title: `${hit?.name}: the evidence`, description: hit?.line };
}

/** Five layers: simple, detailed, what research shows, what it doesn't, and the papers. Read as far down as you like. */
export default async function IngredientPage({ params }: P) {
  const { slug } = await params;
  const i = ingredients.find((x) => x.slug === slug);
  const p = i && getProduct(i.product);
  if (!i || !p) notFound();
  const layers: [string, string][] = [["In a minute", "simple"], ["In detail", "detail"], ["What research shows", "shows"], ["What is uncertain", "uncertain"], ["The papers", "papers"]];
  return (
    <>
      <div className="wrap pt-6"><Crumbs trail={[["Our science", "/science"], [i.name]]} /></div>
      <PageHead title={i.name} lead={i.line} />
      <nav aria-label="On this page" className="sticky top-[4.5rem] z-20 border-y border-ink/15 bg-ivory"><ul className="scroller wrap flex gap-8 md:gap-11">{layers.map(([n, id]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="flex min-h-14 items-center font-medium underline-offset-8 hover:underline">{n}</a></li>)}</ul></nav>

      <section id="simple" className="bg-white">
        <div className="wrap grid gap-10 py-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-[1fr_1.5fr] lg:gap-[clamp(3rem,7vw,7rem)]">
          <h2 className="d2">In a minute</h2>
          <dl className="rows">{p.science.map(([t, b]) => <div key={t} className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-medium">{t}</dt><dd className="lead">{b}</dd></div>)}</dl>
        </div>
      </section>

      <section id="detail" className="wrap py-[clamp(4rem,7vw,6.5rem)]">
        <h2 className="d2">In detail</h2>
        <div className="rows mt-10">
          {p.chapters.map((c, n) => (
            <details key={c.id} id={c.id} className="acc scroll-mt-36" open={n === 0}>
              <summary><h3 className="d3">{c.title}</h3></summary>
              <div className={`grid gap-10 pt-2 pb-14 lg:grid-cols-2 lg:gap-[clamp(3rem,7vw,7rem)] ${c.figure ? "items-center" : ""}`}>
                <div className="lead max-w-[34rem] space-y-5">{c.body.map((b) => <p key={b}>{b}</p>)}{(c.sources ?? []).map(getStudy).map((s) => s && <p key={s.id} className="note">Source: <a href={s.url} target="_blank" rel="noreferrer" className="link">{s.short}</a></p>)}</div>
                {c.figure && <div className="w-full max-w-[36rem]"><Figure id={c.figure} /></div>}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section id="shows" className="bg-white">
        <div className="wrap grid gap-x-[clamp(3rem,7vw,7rem)] gap-y-14 py-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-2">
          <div><h2 className="d2">What research shows</h2><p className="lead mt-4">{p.evidence.headline}</p><ul className="rows mt-8">{[...p.evidence.known, ...p.evidence.studied].map((t) => <li key={t} className="py-4">{t}</li>)}</ul></div>
          <div id="uncertain" className="scroll-mt-36"><h2 className="d2">What is uncertain</h2><p className="lead mt-4">Nobody has shown these things yet, and neither have we.</p><ul className="rows mt-8">{p.evidence.open.map((t) => <li key={t} className="py-4">{t}</li>)}</ul></div>
        </div>
      </section>

      <section id="papers" className="wrap py-[clamp(4rem,7vw,6.5rem)]">
        <div className="flex flex-wrap items-end justify-between gap-5"><h2 className="d2">The papers</h2><Link href="/science#grading" className="link font-medium">How we grade evidence</Link></div>
        <div className="mt-8"><StudyList ids={p.evidence.studies} /></div>
        <div className="mt-10"><Link href={`/products/${p.slug}`} className="btn btn-ink">See {p.fullName}</Link></div>
        <p className="note mt-8 max-w-[44rem]">This page summarises published research for information. It isn’t medical advice, and it doesn’t describe what {p.fullName} will do for you.</p>
      </section>
    </>
  );
}
