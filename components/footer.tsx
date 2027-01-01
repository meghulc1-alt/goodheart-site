import Link from "next/link";
import { products } from "@/lib/products/index.ts";
import { site } from "@/lib/site.ts";
import { FactText, LongL, Wordmark } from "./ui";

const groups: [string, [string, string][]][] = [
  ["Shop", [["All products", "/shop"], ...products.map((p): [string, string] => [p.fullName, `/products/${p.slug}`]), ["Categories", "/categories"]]],
  ["Learn", [["Our science", "/science"], ["Our approach", "/approach"], ["About Longwave", "/about"], ["Journal", "/journal"]]],
  ["Help", [["Questions", "/faq"], ["Delivery", "/shipping"], ["Returns and refunds", "/returns"], ["Track an order", "/track-order"], ["Account", "/account"], ["Contact", "/contact"]]],
  ["Legal", [["Privacy policy", "/privacy"], ["Terms", "/terms"], ["Health disclaimer", "/disclaimer"], ["Grievance Officer", "/contact#grievance"]]],
];

export function Footer() {
  const c = site.company;
  return (
    <footer className="bg-night text-salt">
      <div className="wrap border-t border-salt/25 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr]">
          <div className="flex items-start justify-between lg:block">
            <Wordmark className="w-44" />
            <LongL className="w-14 text-light lg:mt-16 lg:w-24" />
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {groups.map(([name, links]) => (
              <nav key={name} aria-label={name}>
                <h2 className="text-[1.0625rem] font-semibold tracking-tight">{name}</h2>
                <ul className="mt-3">
                  {links.map(([t, h]) => <li key={h}><Link href={h} className="block py-1.5 text-salt/85 underline-offset-4 hover:text-salt hover:underline">{t}</Link></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="small mt-16 grid gap-6 border-t border-salt/25 pt-6 text-salt/80 md:grid-cols-2">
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
