import type { Fact } from "./products/types.ts";

/**
 * Company facts and shop settings in one place.
 * Anything with `value: null` shows as a marked placeholder until you fill it in.
 */
export const site = {
  name: "Longwave Health",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://goodheart-site.vercel.app",
  line: "Go the distance.",
  description: "Daily health supplements with one ingredient each, the amount on the front, and the evidence written down.",

  /** Shows the preview strip and keeps the site out of search engines. Turn off at launch. */
  preview: process.env.NEXT_PUBLIC_PREVIEW !== "off",

  company: {
    legalName: "Goodheart Wellness Private Limited",
    cin: "U46309KA2026PTC230682",
    address: "Flat No. C-258, Prestige Palms, ECC Road, Whitefield, Bengaluru South, Bengaluru 560066, Karnataka, India",
    email: { value: "info@longwavehealth.com", pending: "Support email" } as Fact,
    phone: { value: "+91 98945 54451", pending: "Support phone" } as Fact,
    fssai: { value: null, pending: "FSSAI licence number" } as Fact,
    gstin: { value: null, pending: "GSTIN" } as Fact,
    grievanceOfficer: { value: "Meghul Lakshmanan Chandran", pending: "Grievance Officer name" } as Fact,
    grievanceEmail: { value: "info@longwavehealth.com", pending: "Grievance email" } as Fact,
  },

  delivery: {
    /** In paise. 0 means free delivery. */
    feePaise: { value: 0, pending: "Delivery charge" } as Fact<number>,
    time: { value: "Metro cities in 1 to 2 days, the rest of India in 2 to 5 days", pending: "Delivery time" } as Fact,
    areas: { value: "Across India", pending: "Delivery areas" } as Fact,
    courier: { value: null, pending: "Courier partner" } as Fact,
  },
  returns: {
    window: { value: null, pending: "Return window" } as Fact,
    refundTime: { value: null, pending: "Refund time" } as Fact,
  },
  tax: { note: { value: null, pending: "GST rate and HSN code" } as Fact },
};
