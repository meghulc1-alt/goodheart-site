import type { ReactNode } from "react";
import { site } from "@/lib/site.ts";
import { FactText } from "./ui";

export type Section = { id: string; title: string; body: ReactNode };

/** Policies and help pages share one readable layout. */
export function Policy({ title, lead, sections, updated = "1 January 2027", draft }: { title: string; lead: string; sections: Section[]; updated?: string; draft?: string }) {
  return (
    <>
      <div className="wrap pt-16 pb-14 md:pt-28 md:pb-20"><h1 className="d1 max-w-[14ch]">{title}</h1><p className="lead mt-6 max-w-[38rem]">{lead}</p>
        {draft && site.preview && <p className="mt-7 max-w-[44rem] border border-dashed border-ink px-5 py-4"><strong className="font-medium">Draft.</strong> {draft}</p>}</div>
      <div className="wrap grid gap-10 pb-24 lg:grid-cols-[16rem_minmax(0,44rem)] lg:gap-20">
        <nav aria-label="On this page" className="self-start lg:sticky lg:top-28"><ul className="border-t border-ink/15 pt-3">{sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block py-1.5 underline-offset-4 hover:underline">{s.title}</a></li>)}</ul></nav>
        <div>{sections.map((s) => <section key={s.id} id={s.id} className="prose border-t border-ink/15 pt-8 pb-14"><h2 className="!mt-0">{s.title}</h2>{s.body}</section>)}<p className="note">Last updated {updated}.</p></div>
      </div>
    </>
  );
}

export const UL = ({ items }: { items: ReactNode[] }) => <ul>{items.map((i, k) => <li key={k}>{i}</li>)}</ul>;

/** Email and phone, as links. */
export function Reach() {
  const { email, phone } = site.company;
  return <>Email: <a href={`mailto:${email.value}`} className="link">{email.value}</a><br />Phone: <a href={`tel:${phone.value?.replace(/ /g, "")}`} className="link">{phone.value}</a></>;
}
export function CompanyDetails() {
  const c = site.company;
  return <p>Longwave Health is marketed by {c.legalName}<br />Registered office: {c.address}<br />CIN {c.cin}<br />FSSAI Lic. No. <FactText fact={c.fssai} /><br />GSTIN <FactText fact={c.gstin} /><br /><Reach /></p>;
}
export function Grievance() {
  const c = site.company;
  return (
    <>
      <p>For a complaint about this website, an order or your personal data, write to our Grievance Officer. We acknowledge every complaint within 48 hours and aim to resolve it within 30 days.</p>
      <p>Name: <FactText fact={c.grievanceOfficer} /><br />Email: <a href={`mailto:${c.grievanceEmail.value}`} className="link">{c.grievanceEmail.value}</a><br />Address: {c.legalName}, {c.address}</p>
    </>
  );
}
