import type { Metadata } from "next";
import Link from "next/link";
import { Journey, Mornings, type Step } from "@/components/journey";
import { Ring } from "@/components/ring";
import { SampleReport } from "@/components/report";
import { Faqs, FactText } from "@/components/ui";
import { rupees } from "@/lib/cart.ts";
import { loop } from "@/lib/loop.ts";
import { getProduct } from "@/lib/products/index.ts";

export const metadata: Metadata = { title: "The 90-Day Loop", description: "90 days. Two tests. Your numbers. Longwave Natto with a blood test before you start and another at Day 90, set side by side." };

const steps: Step[] = [
  { id: "day-0", when: "Day 0", title: "Find out where you start.", day: 0, body: (
    <>
      <p className="lead">Before the first sachet, a small blood sample is taken and your blood pressure is measured. These are your starting numbers.</p>
      <dl className="grid gap-x-8 gap-y-4 border-t border-ivory/25 pt-4 sm:grid-cols-2"><div><dt className="font-medium">From the blood test</dt><dd className="mt-1 text-ivory/85">Total cholesterol, LDL, HDL and triglycerides</dd></div><div><dt className="font-medium">With an arm cuff</dt><dd className="mt-1 text-ivory/85">Blood pressure. It’s a separate reading, not a blood test.</dd></div></dl>
    </>) },
  { id: "every-day", when: "Days 1 to 89", title: "One sachet, every morning.", day: 15, body: (
    <>
      <p className="lead">Stir it into 250 ml of water, on an empty stomach. That’s the whole routine. Keep taking any prescribed medicine exactly as your doctor told you.</p>
      <Mornings />
    </>) },
  { id: "check-ins", when: "Day 30 and Day 60", title: "We ask how it’s going.", day: 45, body: (
    <>
      <p className="lead">Two check-ins, to help you keep the routine and to answer practical questions. They aren’t a medical consultation.</p>
      <p className="border-t border-ivory/25 pt-4 text-ivory/85">Subject to confirmed service availability.</p>
    </>) },
  { id: "day-90", when: "Day 90", title: "Measure again.", day: 90, body: <p className="lead">The same blood test and the same blood pressure reading, at the same laboratory where it’s available. Like for like, so the two sets of numbers are fair to compare.</p> },
  { id: "your-report", when: "Your report", title: "Both days, side by side.", day: 90, body: <><p className="lead">Each number from Day 0 next to the same number from Day 90, the difference between them, and what it means in ordinary words.</p><p><a href="#report" className="link font-medium">See a sample report</a></p></> },
];

export default function Page() {
  const natto = getProduct("natto")!;
  const included: [string, React.ReactNode][] = [
    ["90 sachets", <>Nattokinase, {natto.strength.value}. Real Cocoa or Natural Orange.</>],
    ["Day 0 blood test", <>Four measurements. Laboratory: <FactText fact={loop.laboratory} />. Sample taken: <FactText fact={loop.sampling} /></>],
    ["Day 90 blood test", <>The same four, at the same laboratory where it’s available.</>],
    ["Blood pressure, both days", <>Measured by: <FactText fact={loop.pressure} /></>],
    ["Your report", <>Day 0 and Day 90 side by side. Explained by: <FactText fact={loop.reviewer} />. Arrives: <FactText fact={loop.reportTime} /></>],
    ["Day 30 and Day 60 check-ins", <>Subject to confirmed service availability. How and by whom: <FactText fact={loop.checkIns} /></>],
  ];
  return (
    <>
      <Journey steps={steps} intro={
        <>
          <h1 className="d0 text-[clamp(3.5rem,6.6vw,7rem)]"><span className="rise"><span>90 days.</span></span><span className="rise"><span style={{ "--i": 1 } as React.CSSProperties}>Two tests.</span></span><span className="rise"><span style={{ "--i": 2 } as React.CSSProperties}>Your numbers.</span></span></h1>
          <p className="lead mt-7 max-w-[27rem]">Most supplements ask you to take their word for it. The Longwave Natto Loop measures you before you start, and again at the end.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"><a href="#packs" className="btn btn-ivory">See what’s included</a><a href="#report" className="link py-2 font-medium">See a sample report</a></div>
        </>} />

      <section id="report" aria-labelledby="report-t" className="bg-mist">
        <div className="wrap py-[clamp(4rem,8vw,8rem)]">
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr]">
            <h2 id="report-t" className="d1 up max-w-[12ch]">A report you can read.</h2>
            <p className="lead max-w-[30rem]">Some numbers may improve. Some may hardly move. Some may go the other way. Yours will show whatever happened.</p>
          </div>
          <div className="mt-[clamp(2.5rem,5vw,4.5rem)]"><SampleReport /></div>
          <div className="mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] grid max-w-[72rem] gap-x-16 gap-y-8 md:grid-cols-2">
            <div><h3 className="d3">It can show you what changed</h3><p className="mt-3">Two sets of measurements, taken the same way, 90 days apart. Useful for you, and useful to take to your doctor.</p></div>
            <div><h3 className="d3">It can’t show you why</h3><p className="mt-3">Food, sleep, weight, medicines and plain chance all move these numbers. A change doesn’t prove that Natto caused it. This is not a clinical trial.</p></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="included" className="bg-white">
        <div className="wrap grid items-start gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-[1fr_1.25fr]">
          <div className="lg:sticky lg:top-28">
            <h2 id="included" className="d1 up max-w-[9ch]">What’s included</h2>
            <p className="lead mt-6 max-w-[27rem]">Loop 90 isn’t open yet. Anything marked XXXXX is still being agreed, and we’ll fill it in before we take a single order.</p>
          </div>
          <dl className="rows">{included.map(([k, v]) => <div key={k} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[13rem_1fr]"><dt className="q">{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </section>

      <section aria-labelledby="before" className="bg-ivory">
        <div className="wrap grid items-start gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-12 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-[1fr_1.25fr]">
          <div>
            <h2 id="before" className="d2 up max-w-[12ch]">Before you begin</h2>
            <p className="mt-6 max-w-[29rem] border-y border-ink py-4"><strong className="font-medium">Read first.</strong> {natto.readFirst} <Link href="/products/natto#safety" className="link">Full safety notes</Link></p>
            <p className="mt-5 max-w-[29rem]">If a test result worries you, or you feel unwell, see a doctor straight away. Don’t wait for a check-in or for Day 90. In an emergency in India, call 112.</p>
          </div>
          <Faqs items={[
            { q: "Will my numbers improve?", a: "We can’t promise that. People differ, and some see little change or none. Trials of nattokinase have mixed results, and no placebo-controlled trial we know of has tested 10,000 FU a day." },
            { q: "Does a better number mean Natto worked?", a: "Not on its own. Two tests can show that something changed. They can’t show what changed it." },
            { q: "Does this replace seeing my doctor?", a: "No. The report isn’t a diagnosis, and Natto isn’t a medicine. Never stop or change a prescribed medicine because of a number on it." },
            { q: "Can I buy the sachets without the tests?", a: "Yes. That’s Natto Daily. It’s the same sachet, with no testing, report or check-ins." },
          ]} />
        </div>
      </section>

      {/* The choice. Two offers, never mixed. */}
      <section id="packs" aria-labelledby="packs-t" className="grid scroll-mt-0 lg:grid-cols-[1.35fr_1fr]">
        <h2 id="packs-t" className="sr-only">Two ways to buy Natto</h2>
        <div className="relative overflow-clip bg-black text-ivory">
          <div className="absolute top-1/2 -right-[38%] w-[72%] -translate-y-1/2 max-xl:hidden" aria-hidden="true"><Ring sizes="45vw" /></div>
          <div className="relative flex h-full flex-col px-[clamp(1.25rem,5vw,5.5rem)] py-[clamp(4rem,7vw,7rem)]">
            <p className="lead">Longwave Natto</p>
            <h3 className="d0 up mt-2">Loop 90</h3>
            <p className="lead mt-6 max-w-[25rem]">90 sachets, a blood test before, a blood test after, and the report that puts them side by side.</p>
            <dl className="rows mt-10 mb-10 max-w-[25rem]">
              <div className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-4"><dt>Price, with both tests and the report</dt><dd className="d3">{loop.pricePaise.value !== null ? rupees(loop.pricePaise.value) : <FactText fact={loop.pricePaise as never} />}</dd></div>
              <div className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-4"><dt>Where it’s available</dt><dd><FactText fact={loop.areas} /></dd></div>
            </dl>
            <div className="mt-auto"><Link href="/contact" className="btn btn-ivory">Ask us about Loop 90</Link><p className="note mt-4">Not on sale yet. It will have its own price, set once testing is confirmed.</p></div>
          </div>
        </div>
        <div className="bg-silver">
          <div className="flex h-full flex-col px-[clamp(1.25rem,5vw,5.5rem)] py-[clamp(4rem,7vw,7rem)] lg:px-[clamp(2rem,4vw,4rem)]">
            <p className="lead">Longwave Natto</p>
            <h3 className="d2 mt-2">Daily</h3>
            <p className="lead mt-6">The sachets on their own. No testing, no report, no check-ins.</p>
            <dl className="rows mt-10 mb-10">{natto.packs.map((x) => <div key={x.id} className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-4"><dt>{x.label}</dt><dd>{rupees(x.pricePaise)}</dd></div>)}</dl>
            <p className="mt-auto"><Link href="/products/natto#choose" className="btn btn-ink">Choose a Daily pack</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
