import type { Metadata } from "next";
import { CartPage } from "@/components/checkout";
export const metadata: Metadata = { title: "Cart" };
export default function Page() {
  return <><div className="wrap pt-12 pb-10"><h1 className="d2">Your cart</h1></div><CartPage /></>;
}
