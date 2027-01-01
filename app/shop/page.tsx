import type { Metadata } from "next";
import { ShopGrid } from "@/components/product";

export const metadata: Metadata = { title: "Shop", description: "Every Longwave product, each sold on its own." };

export default function Shop() {
  return (
    <>
      <div className="wrap pt-12 pb-10 md:pt-16"><h1 className="d2">Shop</h1><p className="lead mt-5 max-w-[34rem]">Every product is sold on its own. Read the note on each one before you add it.</p></div>
      <ShopGrid />
    </>
  );
}
