import type { Product } from "@/lib/products/index.ts";
import { studiesFor, WEIGHTS, type Study } from "@/lib/science.ts";

/** What is known, what is being studied, what is not established. */
export function KnownList({ evidence }: { evidence: Product["evidence"] }) {
  const cols: [string, string[]][] = [["What is known", evidence.known], ["What is being studied", evidence.studied], ["What nobody has shown", evidence.open]];
  return (
    <div className="grid gap-x-14 gap-y-14 md:grid-cols-3">
      {cols.map(([t, items]) => (
        <div key={t}>
          <h3 className="d3">{t}</h3>
          <ul className="rows mt-6">{items.map((i) => <li key={i} className="py-5">{i}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

/** Four steps, filled up to the grade of the study. */
export function Grade({ weight }: { weight: Study["weight"] }) {
  return <span className="flex gap-1" aria-hidden="true">{[1, 2, 3, 4].map((n) => <span key={n} className={`h-1 w-6 ${n <= weight ? "bg-graphite" : "bg-ink/15"}`} />)}</span>;
}

export function StudyList({ ids }: { ids: string[] }) {
  return (
    <div className="rows">
      {studiesFor(ids).map((s) => (
        <details key={s.id} id={s.id} className="acc">
          <summary>
            <span className="grid flex-1 items-center gap-x-10 gap-y-2 md:grid-cols-[13rem_8rem_1fr]">
              <span className="q">{s.short}</span>
              <Grade weight={s.weight} />
              <span><span className="font-medium">{WEIGHTS[s.weight].name}.</span> {s.kind}, {s.people.toLowerCase()}</span>
            </span>
          </summary>
          <div className="grid gap-x-10 gap-y-6 pt-2 pb-10 md:grid-cols-[13rem_1fr_1fr]">
            <a href={s.url} target="_blank" rel="noreferrer" className="link self-start">Read the paper</a>
            <div><h4 className="font-medium">What it found</h4><p className="mt-1">{s.found}</p></div>
            <div><h4 className="font-medium">What to keep in mind</h4><p className="mt-1">{s.limits}</p></div>
            <p className="note md:col-span-2 md:col-start-2">{s.authors} {s.title}. {s.journal}, {s.year}.</p>
          </div>
        </details>
      ))}
    </div>
  );
}
