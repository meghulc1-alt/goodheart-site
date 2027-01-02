import type { NextConfig } from "next";

const config: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400, qualities: [75, 85], deviceSizes: [420, 640, 828, 1200, 1600, 2000] },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Pack art and product pictures: kept for a day, and refreshed in the background after that.
      { source: "/:dir(packs|product|brand)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }] },
    ];
  },
  // Old addresses keep working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page(privacy|terms|disclaimer|contact).html", destination: "/:page", permanent: true },
      { source: "/tenaxa/:path*", destination: "/products/lactoferrin", permanent: false },
    ];
  },
};
export default config;
