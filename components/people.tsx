import Image from "next/image";

/**
 * Real people only. When a genuine portrait exists, put it in public/photos and fill in this object:
 * { src: "/photos/name.webp", alt: "…", name: "…", role: "…", words: "a real quote" }. The layout is ready for a 4 by 5 portrait.
 */
const person: { src: string; alt: string; name: string; role: string; words: string } | null = null as { src: string; alt: string; name: string; role: string; words: string } | null;

export function People() {
  return (
    <section aria-labelledby="people" className="mt-[clamp(4rem,8vw,8rem)] grid items-end gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 md:grid-cols-[1fr_1.5fr]">
      {person
        ? <div className="relative aspect-[4/5] overflow-clip bg-mist"><Image src={person.src} alt={person.alt} fill quality={85} sizes="(min-width: 48rem) 38vw, 92vw" className="object-cover" /></div>
        : <div className="flex aspect-[4/5] items-end border border-ink/35 p-5"><p className="small">Portrait to come</p></div>}
      <div>
        <h2 id="people" className="d1 max-w-[12ch]">{person ? person.words : "This space is for a real face"}</h2>
        <p className="lead mt-6 max-w-[30rem]">{person ? `${person.name}, ${person.role}` : "We haven’t taken our own portraits yet. We could have filled the frame with a model and a white coat. We’d rather leave it empty until it’s us."}</p>
      </div>
    </section>
  );
}
