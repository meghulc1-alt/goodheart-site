import type { Metadata } from "next";
import Link from "next/link";
import { Stage } from "@/components/arch";
import { Carton } from "@/components/carton";
import { PageHead } from "@/components/ui";
import { activeCategories, productsIn } from "@/lib/products/index.ts";

export const metadata: Metadata = { title: "Categories", description: "Find Longwave products by what the ingredient is studied for." };

export default function Categories() {
  return (
    <>
      <PageHead title="Categories" lead="Grouped by what researchers study the ingredient for. A category appears here once it has a product in it, and not before." />
      <div className="wrap grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-20 pb-36 md:grid-cols-2">
        {activeCategories.map((c) => {
          const list = productsIn(c.slug);
          return (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="group">
              <Stage slug={list[0].slug} className="aspect-[4/4.4]"><div className="absolute bottom-[13.5%] left-1/2 w-[58%] -translate-x-1/2"><Carton p={list[0]} turn={-35} sway={3} scroll={34} hover={-24} /></div></Stage>
              <span className="d3 mt-8 block underline-offset-4 group-hover:underline group-hover:decoration-1">{c.name}</span><span className="mt-3 block text-ink/75">{c.blurb}</span><span className="note mt-4 block">{list.length} {list.length === 1 ? "product" : "products"}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
