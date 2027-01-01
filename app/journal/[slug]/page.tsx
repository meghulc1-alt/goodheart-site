import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover, PostCard, coverCredit } from "@/components/covers";
import { Crumbs } from "@/components/ui";
import { getPost, posts } from "@/lib/journal.ts";
import { getProduct } from "@/lib/products/index.ts";
import { studiesFor, WEIGHTS } from "@/lib/science.ts";
import { site } from "@/lib/site.ts";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPost((await params).slug)!;
  return { title: p.title, description: p.summary, openGraph: { type: "article" } };
}
export default async function Post({ params }: P) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const product = p.product ? getProduct(p.product) : undefined;
  const at = posts.indexOf(p);
  const more = [1, 2, 3].map((n) => posts[(at + n) % posts.length]);
  const credit = coverCredit(p.slug);
  const refs = [
    ...studiesFor(p.sources ?? []).map((s) => ({ by: s.authors, title: s.title, where: `${s.journal}, ${s.year}`, url: s.url, kind: `${WEIGHTS[s.weight].name}. ${s.kind}, ${s.people}.` })),
    ...(p.links ?? []).map((l) => ({ ...l, kind: "" })),
  ];
  return (
    <article>
      <header>
        <div className="wrap pt-6"><Crumbs trail={[["Journal", "/journal"], [p.title]]} />
          <div className="grid items-end gap-x-16 gap-y-6 pt-12 pb-10 md:pt-20 md:pb-14 lg:grid-cols-[1.7fr_1fr]">
            <h1 className="d0 max-w-[11ch]">{p.title}</h1>
            <div className="lg:pb-3"><p className="lead max-w-[28rem]">{p.summary}</p><p className="small mt-5"><span className="font-medium">{p.category}</span><span className="ml-5">{p.minutes} min read</span></p></div>
          </div>
        </div>
        <figure><Cover slug={p.slug} priority sizes="100vw" className="aspect-[5/4] md:aspect-[21/9]" />{credit && <figcaption className="wrap note pt-3">Photograph: <a href={credit.url} target="_blank" rel="noreferrer" className="link">{credit.by}, Unsplash</a></figcaption>}</figure>
      </header>
      <div className="wrap grid gap-x-16 pt-14 pb-20 md:pt-20 md:pb-28 lg:grid-cols-[1fr_2.6fr]">
        <div className="article max-w-[42rem] lg:col-start-2">
          {p.body.map((b, i) => "h" in b ? <h2 key={i}>{b.h}</h2> : "q" in b ? <p key={i} className="pull">{b.q}</p> : "p" in b ? <p key={i}>{b.p}</p> : <ul key={i}>{b.ul.map((l) => <li key={l}>{l}</li>)}</ul>)}
        </div>
      </div>
      {refs.length > 0 && <section aria-labelledby="refs" className="bg-stone"><div className="wrap grid gap-x-16 gap-y-8 py-[clamp(3rem,5vw,5rem)] lg:grid-cols-[1fr_2.6fr]">
        <div><h2 id="refs" className="d2">References</h2></div>
        <ol className="rows">{refs.map((r, i) => <li key={r.url} className="grid grid-cols-[2.5rem_1fr] py-6"><span className="d3" aria-hidden="true">{i + 1}</span><div><p className="d3 max-w-[40rem] text-[1.35rem]"><a href={r.url} target="_blank" rel="noreferrer" className="link">{r.title}</a></p><p className="small mt-2">{r.by.replace(/\.?$/, ".")} <span className="text-ink/75">{r.where}</span></p>{r.kind && <p className="small mt-1 font-medium">{r.kind}</p>}</div></li>)}</ol>
      </div></section>}
      {product && <div className="wrap"><Link href={`/products/${product.slug}`} className="group grid items-baseline gap-x-16 gap-y-2 border-b border-ink/20 py-10 lg:grid-cols-[1fr_2.6fr]"><span>The product this is about</span><span className="d3 decoration-1 underline-offset-4 group-hover:underline">{product.fullName}, {product.strength.value}</span></Link></div>}
      <section aria-labelledby="more" className="wrap py-[clamp(4rem,7vw,7rem)]">
        <h2 id="more" className="d2">Keep reading</h2>
        <div className="mt-9 grid gap-x-[clamp(1rem,1.6vw,1.75rem)] gap-y-12 md:grid-cols-3">{more.map((m) => <PostCard key={m.slug} p={m} sizes="(min-width: 48rem) 31vw, 92vw" />)}</div>
        <p className="small mt-14 max-w-[44rem]">General information, not medical advice. Speak to your doctor about your own health.</p>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.summary, articleSection: p.category, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}/journal/${p.slug}` }) }} />
    </article>
  );
}
