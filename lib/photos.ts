/** Every photograph, in one list. To change one, save the new file in public/photos and edit its entry. */
export type Photo = { src: string; width: number; height: number; alt: string };

export const photos = {
  runner: { src: "/photos/runner.webp", width: 600, height: 750, alt: "A man runs barefoot along a wide, wet beach at dawn, seen from behind" },
  runnerWide: { src: "/photos/runner-wide.webp", width: 1500, height: 750, alt: "A man runs barefoot along a wide, wet beach at dawn, seen from behind" },
  ocean: { src: "/photos/ocean-large.webp", width: 2000, height: 2500, alt: "A long teal wave about to break, under pink clouds" },
  ropes: { src: "/photos/ropes.webp", width: 498, height: 500, alt: "Two heavy ropes rise and fall in a dark gym, held by a woman at the far end" },
} satisfies Record<string, Photo>;
