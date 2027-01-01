/** The one photograph on the site: open water, no people. Everything else is the packs, drawings and 3D work. */
export type Photo = { src: string; width: number; height: number; alt: string };

export const photos = {
  ocean: { src: "/photos/ocean-large.webp", width: 2000, height: 2500, alt: "A long teal wave about to break, under pink clouds" },
} satisfies Record<string, Photo>;
