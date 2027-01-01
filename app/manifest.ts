import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Longwave Health", short_name: "Longwave", start_url: "/", display: "standalone", theme_color: "#F8F6F1", background_color: "#F8F6F1", icons: [{ src: "/apple-icon.png", sizes: "180x180", type: "image/png" }] };
}
