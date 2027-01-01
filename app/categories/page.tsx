import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { activeCategories, packImage, productsIn } from "@/lib/products/index.ts";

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
              <span className="reveal relative block aspect-[4/5] overflow-hidden" style={{ background: list[0].colour.ground }}><Image src={packImage(list[0], "hero")} alt="" fill quality={85} sizes="(min-width:48rem) 44vw, 90vw" className="object-contain object-bottom px-[9%] pt-[12%] pb-[9%]" /></span>
              <span className="d3 mt-8 block underline-offset-4 group-hover:underline group-hover:decoration-1">{c.name}</span><span className="mt-3 block text-night/75">{c.blurb}</span><span className="note mt-4 block">{list.length} {list.length === 1 ? "product" : "products"}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
