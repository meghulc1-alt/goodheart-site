import { blood, pressure, SAMPLE, type Reading } from "@/lib/loop.ts";
import { loop } from "@/lib/loop.ts";
import { FactText, Wordmark } from "./ui";

/** A line from Day 0 to Day 90. It shows which way the number moved, and no colour says good or bad. */
function Way({ way }: { way: Reading["way"] }) {
  const y = [20, 20 + way * -9];
  return <svg viewBox="0 0 84 40" className="h-8 w-full max-w-[4.2rem] overflow-visible" fill="none" aria-hidden="true"><path d={`M6 ${y[0]}L78 ${y[1]}`} pathLength={1} className="scroll-draw soon" stroke="currentColor" strokeWidth="1.25" /><circle cx="6" cy={y[0]} r="3.5" fill="#fff" stroke="currentColor" strokeWidth="1.25" /><circle cx="78" cy={y[1]} r="3.5" fill="currentColor" /></svg>;
}

function Group({ title, rows, how }: { title: string; how: string; rows: Reading[] }) {
  const cell = "d3 text-[clamp(1.5rem,2.7vw,2.6rem)] tabular-nums";
  return (
    <table className="mt-10 w-full border-collapse text-left max-md:block md:table-fixed [&_td]:align-top [&_th]:align-top">
      <caption className="pb-4 text-left max-md:block"><span className="q">{title}</span> <span className="text-ink/75 max-sm:block">{how}</span></caption>
      <thead className="max-md:sr-only"><tr className="[&>th]:border-t [&>th]:border-ink [&>th]:py-3 [&>th]:font-medium"><th scope="col" className="w-[29%]">Measurement</th><th scope="col" className="w-[13%]">Day 0</th><th scope="col" className="w-[9%]"><span className="sr-only">Direction</span></th><th scope="col" className="w-[13%]">Day 90</th><th scope="col" className="w-[12%]">Change</th><th scope="col">In plain words</th></tr></thead>
      <tbody className="max-md:block">
        {rows.map((r) => (
          <tr key={r.name} className="border-t border-ink/15 max-md:grid max-md:grid-cols-[auto_minmax(0,1fr)_auto_auto] max-md:items-end max-md:gap-x-3 max-md:py-5 md:[&>*]:py-5">
            <th scope="row" className="pr-6 font-normal max-md:col-span-4 max-md:pr-0"><span className="font-medium">{r.name}</span> <span className="note">{r.unit}</span><span className="small block text-ink/75">{r.what}</span></th>
            <td className="max-md:mt-4"><span className="note block md:hidden">Day 0</span><span className={cell}>{r.day0}</span></td>
            <td className="max-md:mb-1.5 md:pt-6! md:pr-5"><Way way={r.way} /></td>
            <td><span className="note block md:hidden">Day 90</span><span className={cell}>{r.day90}</span></td>
            <td className="max-md:pl-2 max-md:text-right"><span className="note block md:hidden">Change</span><span className={`${cell} whitespace-nowrap`}>{r.change}</span></td>
            <td className="max-md:col-span-4 max-md:mt-3">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** What a customer would receive. Every number on it is invented, and it says so at the top and the bottom. */
export function SampleReport() {
  return (
    <figure className="sheet-up mx-auto max-w-[72rem] bg-white px-[clamp(1.25rem,4.4vw,4.5rem)] py-[clamp(1.75rem,4vw,4rem)]">
      <figcaption className="border border-ink px-4 py-3 text-center text-[0.9375rem] leading-snug font-medium">{SAMPLE}</figcaption>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div><Wordmark className="w-32" /><h3 className="d2 mt-6">Day 0 and Day 90</h3></div>
        <p className="small max-w-[20rem] text-ink/75">Name: Sample only<br />Laboratory: <FactText fact={loop.laboratory} /><br />Explained by: <FactText fact={loop.reviewer} /></p>
      </div>
      <Group title="From your blood test." how="Two samples, 90 days apart." rows={blood} />
      <Group title="Measured separately." how="Blood pressure isn’t a blood test. It’s read from your arm with a cuff." rows={[pressure]} />
      <p className="note mt-8 border-t border-ink/15 pt-5">Sample only. These numbers are invented. They are not a result, a target or a promise.</p>
    </figure>
  );
}
