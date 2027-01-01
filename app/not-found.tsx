import Link from "next/link";
import { Wave } from "@/components/wave";
export default function NotFound() {
  return (
    <section data-head="light" className="bg-light">
      <div className="wrap pt-14 md:pt-20"><h1 className="d2 max-w-[13ch]">This page drifted off.</h1><p className="lead mt-6 max-w-[32rem]">The address may have changed, or there may be a typo in it.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-night">Go to the home page</Link><Link href="/shop" className="btn btn-line">Shop products</Link></div></div>
      <div className="mt-12 h-72 md:h-96"><Wave lines={18} draw weight={2} /></div>
    </section>
  );
}
