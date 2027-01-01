/**
 * Countries the shop is being prepared for. Nothing here is switched on.
 * Set `live: true` only when prices, delivery, payment and the local supplement rules are all confirmed for that country.
 * docs/MARKETS.md lists what to check. Until a country is live, only practice orders work for it.
 */
export type Region = {
  code: string;
  name: string;
  currency: string;
  live: boolean;
  phone: { dial: string; ok: RegExp; hint: string };
  /** `options: null` is a free text field. `label: null` leaves the field out. */
  area: { label: string | null; options: string[] | null; required: boolean };
  post: { label: string | null; ok: RegExp; error: string; digits: boolean };
};

const IN = ["Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];
const AE = ["Abu Dhabi", "Ajman", "Dubai", "Fujairah", "Ras Al Khaimah", "Sharjah", "Umm Al Quwain"];
const US = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"];

export const regions: Region[] = [
  { code: "IN", name: "India", currency: "INR ₹", live: false, phone: { dial: "91", ok: /^[6-9]\d{9}$/, hint: "10 digits" }, area: { label: "State", options: IN, required: true }, post: { label: "PIN code", ok: /^[1-9]\d{5}$/, error: "Enter a 6-digit PIN code.", digits: true } },
  { code: "AE", name: "United Arab Emirates", currency: "AED", live: false, phone: { dial: "971", ok: /^5\d{8}$/, hint: "9 digits, starting with 5" }, area: { label: "Emirate", options: AE, required: true }, post: { label: null, ok: /^/, error: "", digits: false } },
  { code: "GB", name: "United Kingdom", currency: "GBP £", live: false, phone: { dial: "44", ok: /^7\d{9}$/, hint: "Starting 07" }, area: { label: "County, if you use one", options: null, required: false }, post: { label: "Postcode", ok: /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i, error: "Enter a full postcode, like SW1A 1AA.", digits: false } },
  { code: "US", name: "United States", currency: "USD $", live: false, phone: { dial: "1", ok: /^[2-9]\d{2}[2-9]\d{6}$/, hint: "10 digits" }, area: { label: "State", options: US, required: true }, post: { label: "ZIP code", ok: /^\d{5}(-\d{4})?$/, error: "Enter a 5-digit ZIP code.", digits: true } },
];
export const getRegion = (code?: string) => regions.find((r) => r.code === code) ?? regions[0];
export const liveRegions = regions.filter((r) => r.live);
