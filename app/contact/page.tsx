import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, Grievance, Policy } from "@/components/legal";
import { FactText } from "@/components/ui";
import { site } from "@/lib/site.ts";
export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return (
    <Policy title="Contact" lead="Questions about a product, an order, a job or your data. A person reads every message."
      sections={[
        { id: "orders", title: "Products and orders", body: <><p>Email: <FactText fact={site.company.email} /><br />Phone: <FactText fact={site.company.phone} /></p><p>Have your order number ready if you have one. You can also <Link href="/track-order" className="link">look up an order</Link> or read the <Link href="/faq" className="link">common questions</Link>.</p></> },
        { id: "unwell", title: "If you feel unwell", body: <p>Stop taking the product and speak to a doctor. In an emergency, call your local emergency number (112 in India). Once you’re safe, please tell us what happened.</p> },
        { id: "company", title: "Company details", body: <CompanyDetails /> },
        { id: "grievance", title: "Grievance Officer", body: <Grievance /> },
        { id: "press", title: "Press, partners and careers", body: <p>Write to the email above with a short note on who you are and what you’d like to talk about.</p> },
      ]} />
  );
}
