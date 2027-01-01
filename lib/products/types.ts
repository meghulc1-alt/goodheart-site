/**
 * A fact that may still be waiting for confirmation.
 * `value: null` shows a clearly marked placeholder on the site and blocks payment where it matters.
 * Fill in `value` and the placeholder disappears everywhere at once.
 */
export type Fact<T = string> = { value: T | null; pending: string };

export type FigureId =
  | "natto-threads"
  | "fibrin"
  | "fu-field"
  | "two-lobes"
  | "iron-grip"
  | "milk-bars";

export type Chapter = {
  id: string;
  /** Short name for the page's own navigation. */
  nav: string;
  title: string;
  body: string[];
  figure?: FigureId;
  /** "ground" uses the product colour, "night" the dark ground, "salt" the page ground. */
  tone: "ground" | "night" | "salt";
  /** Keys from lib/science.ts */
  sources?: string[];
};

export type SafetyQuestion = {
  id: string;
  question: string;
  /** "stop" ends the sale of this item, "ask" tells the customer to speak to a doctor first. */
  ifYes: "stop" | "ask";
  message: string;
};

export type Product = {
  slug: string;
  /** LW and two digits. Codes are never reused, and a higher number always means a longer wave. */
  code: string;
  name: string;
  fullName: string;
  ingredient: string;
  /** Used by the filters in the shop. */
  ingredientType: string;
  source: string;
  categories: string[];
  contains: string[];
  colour: { name: string; ground: string; line: string };
  /** Waves across the front of the pack. Each new code is 1.4 times longer than the last. */
  waves: number;
  pack: { nameSize: number; note: string[]; hasRenders: boolean };
  summary: string;
  description: string[];

  strength: Fact;
  format: Fact;
  packSize: Fact;
  serving: Fact;
  directions: Fact;
  otherIngredients: Fact;
  nutrition: Fact;
  storage: Fact;
  shelfLife: Fact;
  origin: Fact;
  manufacturer: Fact;
  licence: Fact;
  /** Price a customer pays, in paise, including all taxes. 49900 means ₹499. */
  pricePaise: Fact<number>;
  /** Optional. Leave null and the subscription choice stays off the page. */
  subscription: { pricePaise: number; everyDays: number } | null;
  inStock: boolean;

  readFirst: string;
  warnings: string[];
  safetyQuestions: SafetyQuestion[];

  chapters: Chapter[];
  evidence: {
    headline: string;
    known: string[];
    studied: string[];
    open: string[];
    studies: string[];
  };
  faqs: { q: string; a: string }[];
};
