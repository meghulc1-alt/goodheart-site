import { getRegion, liveRegions } from "./regions.ts";

/** `state` and `pin` hold whatever the chosen country calls them: an emirate, a county, a ZIP code. */
export type Customer = {
  country: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin: string;
};
export const emptyCustomer: Customer = { country: "IN", name: "", email: "", phone: "", address: "", city: "", state: "", pin: "" };

/** Accepts the country code, a leading 0 or spaces, and returns the local digits. */
export function phoneDigits(s: string, country = "IN") {
  const { dial, ok } = getRegion(country).phone;
  const d = s.replace(/\D/g, "").replace(/^00/, "");
  const tries = [d, d.replace(/^0/, ""), d.startsWith(dial) ? d.slice(dial.length).replace(/^0/, "") : d];
  return tries.find((t) => ok.test(t)) ?? d;
}
/** Details saved on this device, moved to a country we sell in if the old one isn’t. */
export const restore = (saved: Partial<Customer>): Customer => {
  const c = { ...emptyCustomer, ...saved };
  return liveRegions.some((r) => r.code === c.country) ? c : { ...c, country: liveRegions[0]?.code ?? "IN", state: "", pin: "" };
};
export const fullPhone = (c: Customer) => `+${getRegion(c.country).phone.dial} ${phoneDigits(c.phone, c.country)}`;

export function validateCustomer(c: Customer): Partial<Record<keyof Customer, string>> {
  const r = getRegion(c.country);
  const e: Partial<Record<keyof Customer, string>> = {};
  if (r.code !== c.country) e.country = "Choose a country from the list.";
  if (c.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = "Enter an email address, like name@example.com.";
  if (!r.phone.ok.test(phoneDigits(c.phone, r.code))) e.phone = `Enter a mobile number for ${r.name}. ${r.phone.hint}.`;
  if (c.address.trim().length < 6) e.address = "Enter your building, street and area.";
  if (c.city.trim().length < 2) e.city = "Enter your town or city.";
  if (r.area.required && !(r.area.options ? r.area.options.includes(c.state) : c.state.trim())) e.state = `Choose your ${r.area.label!.toLowerCase()}.`;
  if (r.post.label && !r.post.ok.test(c.pin.trim())) e.pin = r.post.error;
  return e;
}

export type SavedOrder = {
  ref: string;
  placedAt: string;
  items: { slug: string; qty: number }[];
  totalPaise: number | null;
  /** "preview" orders are practice runs. Nothing was charged and nothing will be sent. */
  status: "preview" | "paid";
};
