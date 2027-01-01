import Link from "next/link";
import { PageHead } from "@/components/ui";
export default function NotFound() {
  return (
    <div className="pb-28">
      <PageHead title="This page isn’t here" lead="The address may have changed, or there may be a typo in it." />
      <div className="wrap -mt-8 flex flex-wrap gap-4"><Link href="/" className="btn btn-night">Go to the home page</Link><Link href="/shop" className="btn btn-line">Shop products</Link></div>
    </div>
  );
}
