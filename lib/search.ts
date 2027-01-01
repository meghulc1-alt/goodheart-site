import { activeCategories, products } from "./products/index.ts";
import { studies } from "./science.ts";
import { posts } from "./journal.ts";

export type Hit = { kind: "Product" | "Category" | "Science" | "Journal" | "Help"; title: string; line: string; href: string; words: string };

export const searchIndex: Hit[] = [
  ...products.map((p): Hit => ({
    kind: "Product", title: p.fullName, line: p.summary, href: `/products/${p.slug}`,
    words: [p.code, p.ingredient, p.ingredientType, p.source, ...p.contains, ...p.categories, ...p.chapters.map((c) => c.title), p.readFirst, p.strength.value, p.format.value, ...p.flavours.map((f) => f.name), ...p.warnings].join(" "),
  })),
  { kind: "Product", title: "The 90-Day Loop", line: "90 days. Two tests. Your numbers.", href: "/loop", words: "natto loop 90 programme program blood test cholesterol ldl hdl triglycerides blood pressure report day 0 baseline check-in" },
  ...activeCategories.map((c): Hit => ({ kind: "Category", title: c.name, line: c.blurb, href: `/categories/${c.slug}`, words: "category" })),
  { kind: "Science", title: "How we grade evidence", line: "Four kinds of study, and what each can tell you.", href: "/science#grading", words: "quality strength trial placebo" },
  ...products.map((p): Hit => ({ kind: "Science", title: `${p.ingredient}: the evidence`, line: p.evidence.headline, href: `/science/${p.ingredient.toLowerCase()}`, words: "research studies trials" })),
  ...studies.map((s): Hit => ({ kind: "Science", title: s.short, line: s.title, href: `/science/${s.ingredient}#${s.id}`, words: `${s.authors} ${s.journal} ${s.ingredient} study` })),
  ...posts.map((p): Hit => ({ kind: "Journal", title: p.title, line: p.summary, href: `/journal/${p.slug}`, words: p.words })),
  { kind: "Help", title: "Delivery", line: "Where we deliver, and what it costs.", href: "/shipping", words: "shipping courier postage" },
  { kind: "Help", title: "Returns and refunds", line: "What happens if something is wrong.", href: "/returns", words: "refund return cancel damaged" },
  { kind: "Help", title: "Track an order", line: "Look up an order.", href: "/track-order", words: "tracking where" },
  { kind: "Help", title: "Questions", line: "Short answers about products and orders.", href: "/faq", words: "faq help" },
  { kind: "Help", title: "Contact", line: "How to reach us.", href: "/contact", words: "email phone grievance" },
];

/** Every word you type has to appear somewhere. Matches in the title come first. */
export function search(q: string, limit = 20): Hit[] {
  const terms = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!terms.length) return [];
  return searchIndex
    .map((h) => {
      const title = h.title.toLowerCase();
      const all = `${title} ${h.line} ${h.words} ${h.kind}`.toLowerCase();
      if (!terms.every((t) => all.includes(t))) return { h, score: 0 };
      return { h, score: 1 + terms.filter((t) => title.includes(t)).length * 3 + (h.kind === "Product" ? 2 : 0) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.h);
}
