import type { NextConfig } from "next";

const config: NextConfig = {
  images: { formats: ["image/webp"], qualities: [75, 85], deviceSizes: [420, 640, 828, 1200, 1600, 2000] },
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
