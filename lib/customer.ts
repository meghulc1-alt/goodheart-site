export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin: string;
};
export const emptyCustomer: Customer = { name: "", email: "", phone: "", address: "", city: "", state: "", pin: "" };

export const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir",
  "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

/** Accepts +91, 0 or spaces in front, returns the ten digits. */
export const phoneDigits = (s: string) => s.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");

export function validateCustomer(c: Customer): Partial<Record<keyof Customer, string>> {
  const e: Partial<Record<keyof Customer, string>> = {};
  if (c.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = "Enter an email address, like name@example.com.";
  if (!/^[6-9]\d{9}$/.test(phoneDigits(c.phone))) e.phone = "Enter a 10-digit Indian mobile number.";
  if (c.address.trim().length < 8) e.address = "Enter your house number, street and area.";
  if (c.city.trim().length < 2) e.city = "Enter your town or city.";
  if (!STATES.includes(c.state)) e.state = "Choose your state.";
  if (!/^[1-9]\d{5}$/.test(c.pin.trim())) e.pin = "Enter a 6-digit PIN code.";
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
