/**
 * Countries the shop is being prepared for. Nothing here is switched on.
 * Set `live: true` only when prices, delivery, payment and the local supplement rules are all confirmed for that country.
 */
export type Region = { code: string; name: string; currency: string; live: boolean };
export const regions: Region[] = [
  { code: "IN", name: "India", currency: "INR ₹", live: false },
  { code: "AE", name: "United Arab Emirates", currency: "AED", live: false },
  { code: "GB", name: "United Kingdom", currency: "GBP £", live: false },
  { code: "US", name: "United States", currency: "USD $", live: false },
];
