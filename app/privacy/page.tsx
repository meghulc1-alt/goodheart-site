import type { Metadata } from "next";
import { CompanyDetails, Grievance, Policy, UL } from "@/components/legal";
export const metadata: Metadata = { title: "Privacy policy" };
export default function Page() {
  return (
    <Policy title="Privacy policy" lead="What we collect, why, and the choices you have, in line with India’s Digital Personal Data Protection Act, 2023."
      draft="Rewritten from the earlier policy to cover a shop. A lawyer should check it before launch."
      sections={[
        { id: "who", title: "Who we are", body: <><p>Longwave Health is run by the company below. Under Indian data protection law, it is the Data Fiduciary for the personal data in this policy.</p><CompanyDetails /></> },
        { id: "device", title: "What stays on your device", body: <><p>Your cart, your saved delivery details and a list of orders are kept in your browser’s storage. We don’t receive them until you place an order. You can delete them from the Account page at any time.</p><p>We don’t use advertising or analytics cookies.</p></> },
        { id: "order", title: "What we receive when you order", body: <><p>When you place a paid order, we receive:</p><UL items={["your name, email, mobile number and delivery address", "what you ordered and what you paid", "a payment reference from Razorpay, our payment provider"]} /><p>Razorpay collects your card, UPI or bank details directly. We never see them.</p></> },
        { id: "health", title: "Health questions", body: <p>At checkout we ask a few health questions, to avoid selling a product to someone it isn’t safe for. Your answers are checked on the spot. We don’t store them with your order or use them for anything else.</p> },
        { id: "write", title: "If you write to us", body: <p>We keep your message and contact details so we can reply, for up to 24 months unless the law requires longer. Job applications are kept for up to 12 months.</p> },
        { id: "logs", title: "Technical logs", body: <p>Our hosting provider records basic logs, such as IP address, browser type and time. They keep the site secure and running. We don’t use them to profile you.</p> },
        { id: "share", title: "Who we share it with", body: <><UL items={["Razorpay, to take payment", "a courier, to deliver your order", "companies that host this website and our email", "our professional advisers, under a duty of confidentiality", "authorities, when the law requires it"]} /><p>Some of these may store data outside India. We follow any limits the Government of India places on that. We don’t sell personal data.</p></> },
        { id: "keep", title: "How long we keep orders", body: <p>We keep order records for as long as tax and consumer law requires, then delete them.</p> },
        { id: "rights", title: "Your rights", body: <><p>You can:</p><UL items={["ask for a summary of the data we hold about you", "ask us to correct, complete or update it", "ask us to erase it when we no longer need it, or when you withdraw consent", "name someone to use these rights if you die or can’t use them yourself", "complain to us, and then to the Data Protection Board of India"]} /><p>Write to our Grievance Officer. We may need to confirm who you are first.</p></> },
        { id: "children", title: "Children", body: <p>This website is for adults. We don’t knowingly collect data from anyone under 18. If a child has sent us data, tell us and we’ll delete it.</p> },
        { id: "security", title: "Security", body: <p>This website uses an encrypted connection, and we limit who can see personal data. No system is perfect. If a breach affects your data, we’ll tell you and the authorities as the law requires.</p> },
        { id: "changes", title: "Changes", body: <p>If we change this policy, we’ll update the date below, and point out any change that matters to you.</p> },
        { id: "grievance", title: "Grievance Officer", body: <Grievance /> },
      ]} />
  );
}
