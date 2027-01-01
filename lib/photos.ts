/**
 * Every photograph, in one list. To change one, save the new file in public/photos and edit its entry.
 * `own` pictures came from Longwave. `stock` pictures are licensed stand-ins until ours are shot.
 */
export type Photo = { src: string; width: number; height: number; alt: string; from: "own" | { by: string; url: string } };
const u = (s: string) => `https://unsplash.com/photos/${s}`;

export const photos = {
  runner: { src: "/photos/runner.webp", width: 600, height: 750, alt: "A man runs barefoot along a wide, wet beach at dawn, seen from behind", from: "own" },
  runnerWide: { src: "/photos/runner-wide.webp", width: 1500, height: 750, alt: "A man runs barefoot along a wide, wet beach at dawn, seen from behind", from: "own" },
  ocean: { src: "/photos/ocean.webp", width: 600, height: 750, alt: "A long teal wave about to break, under pink clouds", from: "own" },
  ropes: { src: "/photos/ropes.webp", width: 498, height: 500, alt: "Two heavy ropes rise and fall in a dark gym, held by a woman at the far end", from: "own" },
  portrait: { src: "/photos/portrait.webp", width: 1200, height: 1800, alt: "An older man in a white shirt on a sunlit hillside, looking at the camera", from: { by: "Andreea Pop", url: u("man-in-white-button-up-shirt-standing-on-brown-field-during-daytime-Oxizwli0PZs") } },
  straw: { src: "/photos/natto-straw.webp", width: 1480, height: 986, alt: "Hands hold natto in its rice-straw wrapper over a bowl, with chopsticks, at a breakfast table", from: { by: "Seiya Maeda", url: u("a-person-holding-a-stick-over-a-bowl-of-food-69rdqUL_iNA") } },
  table: { src: "/photos/natto-table.webp", width: 1480, height: 986, alt: "Natto in rice straw on a stoneware plate", from: { by: "Seiya Maeda", url: u("a-wooden-table-topped-with-plates-and-bowls-filled-with-food-H3wsvC2Tgk8") } },
  pour: { src: "/photos/milk-pour.webp", width: 1200, height: 1800, alt: "Milk poured from a glass jug into a tumbler", from: { by: "Eiliv Aceron", url: u("person-pours-milk-into-glass-_8bnn1GqX70") } },
  pipette: { src: "/photos/pipette.webp", width: 1480, height: 928, alt: "Gloved hands move a sample into a small tube. Stock photograph.", from: { by: "Julia Koblitz", url: u("scientist-using-pipette-with-test-tubes-in-lab-RlOAwXt2fEA") } },
} satisfies Record<string, Photo>;
