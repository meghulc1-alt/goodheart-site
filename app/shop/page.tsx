import type { Metadata } from "next";
import { ShopGrid } from "@/components/product";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Shop", description: "Every Longwave product, each sold on its own." };

export default function Shop() {
  return (
    <>
      <PageHead title="Shop" lead="Every product is sold on its own. Read the note on each one before you add it." />
      <ShopGrid />
    </>
  );
}
