import type { Fact } from "./products/types.ts";

/**
 * Longwave Natto Loop 90, the programme with two tests.
 *
 * Nothing here is assumed from any other brand. Every `value: null` is a decision the business still has to make,
 * and shows as XXXXX on the page. Loop 90 cannot be bought until `pricePaise` has a value AND `open` is true.
 * See docs/TO-CONFIRM.md.
 */
export const loop = {
  name: "Longwave Natto Loop 90",
  href: "/loop",
  /** Set to true only when the laboratory, the areas, the report and the price are all agreed. */
  open: false,
  pricePaise: { value: null, pending: "Loop 90 price, including both tests and the report" } as Fact<number>,
  laboratory: { value: null, pending: "Laboratory" } as Fact,
  sampling: { value: null, pending: "Where the blood sample is taken, and by whom" } as Fact,
  areas: { value: null, pending: "Areas covered" } as Fact,
  pressure: { value: null, pending: "Who measures blood pressure, and with what" } as Fact,
  fasting: { value: null, pending: "Whether you need to fast" } as Fact,
  reviewer: { value: null, pending: "Who explains the report, with their qualification" } as Fact,
  reportTime: { value: null, pending: "How soon the report arrives" } as Fact,
  checkIns: { value: null, pending: "How check-ins happen, and who makes them" } as Fact,
};

/**
 * The sample report. Invented numbers, chosen to show all three outcomes: one a little lower, one unchanged, one higher.
 * They are not results, not targets, and not what anyone should expect.
 */
export const SAMPLE = "SAMPLE REPORT — FOR ILLUSTRATION ONLY. NOT PATIENT DATA.";
export type Reading = { name: string; what: string; unit: string; day0: string; day90: string; change: string; way: -1 | 0 | 1; note: string };
export const blood: Reading[] = [
  { name: "Total cholesterol", what: "All the cholesterol in the sample, added up.", unit: "mg/dL", day0: "214", day90: "211", change: "−3", way: -1, note: "Almost the same. Repeat tests often differ by more than this." },
  { name: "LDL", what: "Carries cholesterol out into the body.", unit: "mg/dL", day0: "136", day90: "131", change: "−5", way: -1, note: "A little lower. Too small a difference to read much into." },
  { name: "HDL", what: "Carries cholesterol back to the liver.", unit: "mg/dL", day0: "46", day90: "46", change: "0", way: 0, note: "No change." },
  { name: "Triglycerides", what: "Fat carried in the blood.", unit: "mg/dL", day0: "158", day90: "171", change: "+13", way: 1, note: "Higher. Meals, alcohol and weight all move this one. Worth raising with a doctor." },
];
export const pressure: Reading = { name: "Blood pressure", what: "The push of blood on the artery walls.", unit: "mmHg", day0: "134/86", day90: "131/85", change: "−3/−1", way: -1, note: "Close to where it began. One reading can vary from hour to hour." };
