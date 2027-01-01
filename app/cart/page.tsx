import type { Metadata } from "next";
import { CartPage } from "@/components/checkout";
export const metadata: Metadata = { title: "Your bag" };
export default function Page() {
  return <><div className="wrap pt-16 pb-14 md:pt-24"><h1 className="d1">Your bag</h1></div><CartPage /></>;
}
