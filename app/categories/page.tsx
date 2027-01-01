import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { Wave } from "@/components/wave";
import { activeCategories, productsIn } from "@/lib/products/index.ts";

export const metadata: Metadata = { title: "Categories", description: "Find Longwave products by what the ingredient is studied for." };

export default function Categories() {
  return (
    <>
      <PageHead title="Categories" lead="Grouped by what researchers study the ingredient for. A category appears here once it has a product in it, and not before." />
      <div className="grid lg:grid-cols-2">
        {activeCategories.map((c) => {
          const list = productsIn(c.slug);
          const p = list[0];
          return (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="group relative flex flex-col overflow-hidden" style={{ background: p.colour.ground }}>
                            <span className="relative px-[clamp(1.25rem,4.2vw,4rem)] pt-10"><span className="d2 block max-w-[10ch]">{c.name}</span><span className="lead mt-4 block max-w-[24rem]">{c.blurb}</span></span>
              <span className="relative mt-10 block h-[24rem] lg:h-[30rem]"><span className="absolute inset-0"><Wave waves={p.waves * 1.3} color={p.colour.line} lines={20} swing={0.1} /></span><Image src={`/packs/${p.code.toLowerCase()}-hero.webp`} alt="" fill sizes="40vw" className="object-contain object-bottom" /></span>
              <span className="relative px-[clamp(1.25rem,4.2vw,4rem)] py-7 font-medium underline-offset-8 group-hover:underline">{list.length} {list.length === 1 ? "product" : "products"}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
