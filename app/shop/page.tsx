import type { Metadata } from "next";
import { Compare } from "@/components/compare";
import { ShopGrid } from "@/components/product";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Shop", description: "Every Longwave product, each sold on its own." };

export default function Shop() {
  return (
    <>
      <PageHead title="Shop" lead="Every product is sold on its own. Read the note on each one before you add it." />
      <ShopGrid />
      <section id="compare" className="border-t border-ink/15 bg-white"><div className="wrap py-[clamp(4rem,7vw,6.5rem)]"><div className="mb-10 grid items-end gap-x-16 gap-y-4 lg:grid-cols-2"><h2 className="d1">Side by side</h2><p className="lead max-w-[30rem] lg:pb-2">They do different jobs. Start with the row that says who each one is not for.</p></div><Compare /></div></section>
    </>
  );
}
