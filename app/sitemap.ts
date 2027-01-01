import type { MetadataRoute } from "next";
import { activeCategories, products } from "@/lib/products/index.ts";
import { posts } from "@/lib/journal.ts";
import { ingredients } from "@/lib/science.ts";
import { site } from "@/lib/site.ts";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/shop", "/loop", "/categories", "/science", "/approach", "/about", "/journal", "/faq", "/contact", "/shipping", "/returns", "/privacy", "/terms", "/disclaimer",
    ...products.flatMap((p) => [`/products/${p.slug}`, `/evidence/${p.code.toLowerCase()}`]),
    ...activeCategories.map((c) => `/categories/${c.slug}`),
    ...ingredients.map((i) => `/science/${i.slug}`),
    ...posts.map((p) => `/journal/${p.slug}`),
  ].map((u) => ({ url: site.url + u }));
}
