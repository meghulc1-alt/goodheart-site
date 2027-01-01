import type { Metadata } from "next";
import { Done } from "@/components/checkout";
export const metadata: Metadata = { title: "Order placed" };
export default function Page() { return <Done />; }
