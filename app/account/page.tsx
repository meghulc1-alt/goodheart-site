import type { Metadata } from "next";
import { Account } from "@/components/checkout";
export const metadata: Metadata = { title: "Account" };
export default function Page() {
  return <><div className="wrap pt-12 pb-12"><h1 className="d2">Account</h1><p className="lead mt-6 max-w-[38rem]">Your details and orders, kept on this device. Signing in from other devices will come with the live store.</p></div><Account /></>;
}
