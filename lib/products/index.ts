import type { Product } from "./types.ts";
import { natto } from "./natto.ts";
import { lactoferrin } from "./lactoferrin.ts";

/**
 * The whole catalogue. To launch a product: copy natto.ts, fill it in, add it here.
 * The shop, category pages, product page, search, cart, checkout and sitemap all read from this list.
 */
export const products: Product[] = [natto, lactoferrin];

/** Rendered by `npm run packs`. */
export const packImage = (p: Product, view: "hero" | "front" | "back" | "back-flat" | "still") => `/packs/${p.code.toLowerCase()}-${view}.webp`;
/** The lowest price on sale, in paise. */
export const fromPrice = (p: Product) => Math.min(...p.packs.map((x) => x.pricePaise));
/** True when a customer has to choose a size or flavour first. */
export const hasOptions = (p: Product) => p.packs.length > 1 || p.flavours.length > 1;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductByCode = (code: string) =>
  products.find((p) => p.code.toLowerCase() === code.toLowerCase());

export type Category = { slug: string; name: string; blurb: string; note?: string };

/** Only categories with at least one product are ever shown. See `activeCategories`. */
const categories: Category[] = [
  {
    slug: "heart-and-circulation",
    name: "Heart and circulation",
    blurb: "Ingredients studied for how blood moves.",
    note: "The category describes what researchers study. It isn’t a promise about what a product will do for you.",
  },
  {
    slug: "iron-and-nutrient-balance",
    name: "Iron and nutrient balance",
    blurb: "Ingredients that work with the minerals you already have.",
    note: "Lactoferrin holds iron. It doesn’t supply it, and it isn’t a treatment for low iron.",
  },
  { slug: "gut-health", name: "Gut health", blurb: "" },
  { slug: "brain-health", name: "Brain health", blurb: "" },
  { slug: "sleep", name: "Sleep", blurb: "" },
  { slug: "hydration", name: "Hydration", blurb: "" },
  { slug: "metabolic-health", name: "Metabolic health", blurb: "" },
  { slug: "healthy-ageing", name: "Healthy ageing", blurb: "" },
];

export const productsIn = (slug: string) => products.filter((p) => p.categories.includes(slug));
export const activeCategories = categories.filter((c) => productsIn(c.slug).length > 0);
export const getCategory = (slug: string) => activeCategories.find((c) => c.slug === slug);

export type { Product, Pack, Flavour, Fact, Chapter, SafetyQuestion, FigureId } from "./types.ts";
