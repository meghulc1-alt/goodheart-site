import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Longwave Health", short_name: "Longwave", start_url: "/", display: "standalone", theme_color: "#F2B690", background_color: "#F6F2EC", icons: [{ src: "/apple-icon.png", sizes: "180x180", type: "image/png" }] };
}
