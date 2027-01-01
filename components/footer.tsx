import Link from "next/link";
import { site } from "@/lib/site.ts";
import { Region } from "./region";

const main: [string, string][] = [["Shop", "/shop"], ["Our science", "/science"], ["Our approach", "/approach"], ["About", "/about"], ["Journal", "/journal"]];
const help: [string, string][] = [["Questions", "/faq"], ["Delivery", "/shipping"], ["Returns and refunds", "/returns"], ["Track an order", "/track-order"]];
const legal: [string, string][] = [["Company details", "/contact#company"], ["Grievance Officer", "/contact#grievance"], ["Terms", "/terms"], ["Privacy", "/privacy"], ["Health disclaimer", "/disclaimer"]];

function Row({ label, links, className = "" }: { label: string; links: [string, string][]; className?: string }) {
  return <nav aria-label={label}><ul className={`flex flex-wrap ${className}`}>{links.map(([t, h]) => <li key={h}><Link href={h} className="block py-2 underline-offset-4 hover:underline">{t}</Link></li>)}</ul></nav>;
}

/** The registered address, CIN and FSSAI licence are on /contact#company, /terms and each product page. */
export function Footer() {
  const c = site.company;
  return (
    <footer id="footer" className="bg-black text-ivory">
      <div className="wrap pt-[clamp(4rem,7vw,6.5rem)] pb-8">
        <p className="font-medium tracking-[0.14em]">LONGWAVE HEALTH</p>
        <p className="d1 mt-4">Go the distance.</p>
        <div className="mt-[clamp(2.5rem,4.5vw,4rem)] flex flex-wrap items-end justify-between gap-x-12 gap-y-8 border-t border-ivory/25 pt-6">
          <Row label="Footer" links={main} className="lead gap-x-[clamp(1.5rem,2.6vw,2.75rem)]" />
          <p className="flex flex-wrap gap-x-7"><a href={`mailto:${c.email.value}`} className="block py-2 underline-offset-4 hover:underline">{c.email.value}</a><a href={`tel:${c.phone.value?.replace(/ /g, "")}`} className="block py-2 underline-offset-4 hover:underline">{c.phone.value}</a></p>
        </div>
        <div className="small mt-[clamp(2.5rem,4.5vw,4rem)] flex flex-wrap justify-between gap-x-12 gap-y-2 text-ivory/80">
          <Row label="Help" links={help} className="gap-x-6" />
          <Row label="Legal" links={legal} className="gap-x-6" />
        </div>
        <div className="small mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 text-ivory/80">
          <p className="max-w-[44rem]">Health supplements, not medicines. Not intended to diagnose, treat, cure or prevent any disease. Not for medicinal use.<span className="mt-1 block">© 2027 Longwave Health</span></p>
          <Region />
        </div>
      </div>
    </footer>
  );
}
