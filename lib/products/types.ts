/**
 * A fact that may still be waiting for confirmation.
 * `value: null` shows a clearly marked placeholder on the site and blocks payment where it matters.
 * Fill in `value` and the placeholder disappears everywhere at once.
 */
export type Fact<T = string> = { value: T | null; pending: string };

export type FigureId = "fu-field" | "two-lobes" | "milk-bars" | "threads" | "chain";

export type Chapter = {
  id: string;
  /** Short name for the page's own navigation. */
  nav: string;
  title: string;
  body: string[];
  /** A drawing, only where it explains more than words do. */
  figure?: FigureId;
  /** Keys from lib/science.ts */
  sources?: string[];
};

/** Prices are in paise and include all taxes. 530000 means ₹5,300. `mrpPaise` is the maximum retail price printed on the pack. */
export type Pack = { id: string; label: string; lasts: string; pricePaise: number; mrpPaise: number };
export type Flavour = { id: string; name: string; note: string };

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
  /** `ground` and `line` are the pack's own inks. `stage` is the colour the pack stands on across the site. */
  colour: { name: string; ground: string; line: string; stage: string };
  /** Waves across the front of the pack. Each new code is 1.4 times longer than the last. */
  waves: number;
  pack: { nameSize: number; note: string[]; hasRenders: boolean };
  summary: string;
  description: string[];

  strength: Fact;
  format: Fact;
  /** Sizes on sale, smallest first. Every size is the same product at a different count. */
  packs: Pack[];
  /** Leave empty when there is nothing to choose. */
  flavours: Flavour[];
  serving: Fact;
  directions: Fact;
  otherIngredients: Fact;
  nutrition: Fact;
  storage: Fact;
  shelfLife: Fact;
  origin: Fact;
  manufacturer: Fact;
  licence: Fact;
  inStock: boolean;

  readFirst: string;
  warnings: string[];
  safetyQuestions: SafetyQuestion[];

  /** The short version, used side by side on the home page and in the shop. */
  glance: { what: string; from: string; studied: string; notFor: string };
  /** The simple explanation, before the detailed chapters. */
  science: [string, string][];
  /** Why Longwave picked it, measured against the rules on the approach page. */
  why: string;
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
