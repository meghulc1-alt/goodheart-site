/**
 * Product pictures, all made from the pack artwork by scripts/packs/scenes.py. There are no photographs on the site yet.
 * When real product photography exists, put it in public/product under the same names.
 */
export const CONCEPT = "Sachet design concept, computer-made.";

/** The carton with the chosen flavour beside it. */
export const choice = (flavour: string) => `/product/choice-${flavour}.webp`;

/** The open box. Each layer is cut out, with where it sits in the picture, in percent: left, top, width, then width over height. */
export const set: { src: string; at: [number, number, number, number] }[] = [
  { src: "/product/set-0.webp", at: [15.95, 3.654, 84.05, 1.7584] },
  { src: "/product/set-1.webp", at: [43.85, 53.397, 29.55, 2.4221] },
  { src: "/product/set-2.webp", at: [52.7, 59.551, 27.8, 1.823] },
  { src: "/product/set-3.webp", at: [72.8, 56.859, 14.7, 0.7946] },
  { src: "/product/set-4.webp", at: [20.15, 74.103, 35.9, 4.7867] },
  { src: "/product/set-5.webp", at: [49.65, 74.295, 36.2, 2.7954] },
];
