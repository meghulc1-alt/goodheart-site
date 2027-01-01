import type { MetadataRoute } from "next";
import { site } from "@/lib/site.ts";
export default function robots(): MetadataRoute.Robots {
  return site.preview
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/checkout", "/cart", "/account", "/search"] }, sitemap: `${site.url}/sitemap.xml` };
}
