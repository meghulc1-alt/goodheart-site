import type { Metadata } from "next";
import { Track } from "@/components/checkout";
export const metadata: Metadata = { title: "Track an order" };
export default function Page() {
  return <><div className="wrap pt-12 pb-10"><h1 className="d2">Track an order</h1></div><Track /></>;
}
