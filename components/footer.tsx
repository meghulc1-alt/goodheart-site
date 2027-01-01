import Link from "next/link";
import { products } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";
import { Region } from "./region";
import { FactText, Symbol, Wordmark } from "./ui";

const groups: [string, [string, string][]][] = [
  ["Shop", [["All products", "/shop"], ...products.map((p): [string, string] => [p.fullName, `/products/${p.slug}`]), ["Categories", "/categories"]]],
  ["Learn", [["Our science", "/science"], ["Our approach", "/approach"], ["About Longwave", "/about"], ["Journal", "/journal"]]],
  ["Help", [["Questions", "/faq"], ["Delivery", "/shipping"], ["Returns and refunds", "/returns"], ["Track an order", "/track-order"], ["Account", "/account"], ["Contact", "/contact"]]],
  ["Legal", [["Privacy policy", "/privacy"], ["Terms", "/terms"], ["Health disclaimer", "/disclaimer"], ["Grievance Officer", "/contact#grievance"]]],
];

export function Footer() {
  const c = site.company;
  return (
    <footer id="footer" className="bg-black text-ivory">
      <div className="wrap pt-16 pb-10 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr]">
          <div>
            <Symbol className="w-20" />
            <Wordmark className="mt-7 w-44" />
            <p className="mt-8"><a href={`mailto:${c.email.value}`} className="block py-1 underline-offset-4 hover:underline">{c.email.value}</a><a href={`tel:${c.phone.value?.replace(/ /g, "")}`} className="block py-1 underline-offset-4 hover:underline">{c.phone.value}</a></p>
            <div className="mt-6"><Region /></div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {groups.map(([name, links]) => (
              <nav key={name} aria-label={name}>
                <h2 className="text-[1.0625rem] font-medium tracking-tight">{name}</h2>
                <ul className="mt-3">
                  {links.map(([t, h]) => <li key={h}><Link href={h} className="block py-1.5 text-ivory/85 underline-offset-4 hover:text-ivory hover:underline">{t}</Link></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="small mt-16 grid gap-6 border-t border-ivory/25 pt-6 text-ivory/80 md:grid-cols-2">
          <p>Longwave products are health supplements, not medicines. They are not intended to diagnose, treat, cure or prevent any disease. Not for medicinal use.</p>
          <p>
            Longwave Health is marketed by {c.legalName}, {c.address}. CIN {c.cin}. FSSAI Lic. No. <FactText fact={c.fssai} />
            <span className="mt-2 block">© 2027 {c.legalName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
