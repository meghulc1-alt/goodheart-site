/** Photographs and scenes. `by` and `url` are the photographer and the licence page. Replace with Longwave's own pictures as they are taken. */
export type Photo = { src: string; alt: string; by?: string; url?: string };
const unsplash = (slug: string) => `https://unsplash.com/photos/${slug}`;

export const photos = {
  water: { src: "/photos/morning-water.webp", alt: "A hand lifts a glass of water from an oak table, in striped morning light", by: "Syuhei Inoue", url: unsplash("person-holding-clear-drinking-glass-U9yeBuLltZc") },
  reading: { src: "/photos/reading.webp", alt: "Two hands hold an open book in low light", by: "Marjhon Obsioma", url: unsplash("a-person-holding-a-book-in-their-hands-cRHZsrvJe0s") },
  straw: { src: "/photos/natto-straw.webp", alt: "A hand holds natto in its traditional rice-straw wrapper, above a bowl", by: "Seiya Maeda", url: unsplash("a-person-holding-a-stick-over-a-bowl-of-food-69rdqUL_iNA") },
  table: { src: "/photos/natto-table.webp", alt: "Natto in rice straw on a stoneware plate, with chopsticks and seaweed", by: "Seiya Maeda", url: unsplash("a-wooden-table-topped-with-plates-and-bowls-filled-with-food-H3wsvC2Tgk8") },
  milk: { src: "/photos/milk-pour.webp", alt: "A hand pours milk from a glass jug into a tumbler", by: "Eiliv Aceron", url: unsplash("person-pours-milk-into-glass-_8bnn1GqX70") },
} satisfies Record<string, Photo>;

/** Computer-made pictures, built from the real pack artwork by scripts/packs/scenes.py. */
export const scenes = {
  hero: ["/scenes/hero-1.webp", "/scenes/hero-2.webp", "/scenes/hero-3.webp"],
  sachets: { src: "/scenes/sachets.webp", alt: "The Longwave Natto carton lying flat, with five stick sachets fanned out beside it" },
  softgels: { src: "/scenes/softgels.webp", alt: "The Longwave Lactoferrin carton with amber softgels scattered in front of it" },
  labelNatto: { src: "/scenes/label-natto.webp", alt: "Close-up of the Longwave Natto label: Nattokinase, 10,000 FU, with the warning beside it" },
  labelLacto: { src: "/scenes/label-lacto.webp", alt: "Close-up of the Longwave Lactoferrin label: Lactoferrin, 1,000 mg, with the warning beside it" },
  morning: { src: "/scenes/morning.webp", alt: "The Longwave Natto carton and one sachet on an oak table, in the same striped light" },
} as const;
