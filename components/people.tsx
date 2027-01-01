import Image from "next/image";

/**
 * Real people only. When a genuine portrait exists, put it in public/photos and fill in this object:
 * { src: "/photos/name.webp", alt: "…", name: "…", role: "…", words: "a real quote" }. The layout is ready for a 4 by 5 portrait.
 */
const person: { src: string; alt: string; name: string; role: string; words: string } | null = null as { src: string; alt: string; name: string; role: string; words: string } | null;

/** Shows nothing until there is a real person to show. */
export function People() {
  if (!person) return null;
  return (
    <section aria-labelledby="people" className="mt-[clamp(4rem,8vw,8rem)] grid items-end gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 md:grid-cols-[1fr_1.5fr]">
      <div className="relative aspect-[4/5] overflow-clip bg-mist"><Image src={person.src} alt={person.alt} fill quality={85} sizes="(min-width: 48rem) 38vw, 92vw" className="object-cover" /></div>
      <div><h2 id="people" className="d1 max-w-[12ch]">{person.words}</h2><p className="lead mt-6 max-w-[30rem]">{person.name}, {person.role}</p></div>
    </section>
  );
}
