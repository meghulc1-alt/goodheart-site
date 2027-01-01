import type { Metadata } from "next";
import { Account } from "@/components/checkout";
export const metadata: Metadata = { title: "Account" };
export default function Page() {
  return <><div className="wrap pt-16 pb-14 md:pt-24"><h1 className="d1">Account</h1><p className="lead mt-6 max-w-[38rem]">Your details and orders, kept on this device. Signing in from other devices will come with the live store.</p></div><Account /></>;
}
