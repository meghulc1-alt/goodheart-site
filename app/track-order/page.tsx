import type { Metadata } from "next";
import { Track } from "@/components/checkout";
export const metadata: Metadata = { title: "Track an order" };
export default function Page() {
  return <><div className="wrap pt-16 pb-14 md:pt-24"><h1 className="d1">Track an order</h1></div><Track /></>;
}
