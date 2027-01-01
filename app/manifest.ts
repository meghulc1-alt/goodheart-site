import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Longwave Health", short_name: "Longwave", start_url: "/", display: "standalone", theme_color: "#F5F1E7", background_color: "#F5F1E7", icons: [{ src: "/apple-icon.png", sizes: "180x180", type: "image/png" }] };
}
