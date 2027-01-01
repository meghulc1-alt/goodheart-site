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
      <section className="border-t border-ink/15 bg-white"><div className="wrap py-[clamp(4rem,7vw,6.5rem)]"><h2 className="d2 mb-8">Side by side</h2><Compare /></div></section>
    </>
  );
}
