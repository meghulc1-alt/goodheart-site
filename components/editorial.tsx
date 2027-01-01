import Image from "next/image";

/** One wide picture, edge to edge. `look` holds its shape and crop, which are set by hand for phone and desktop so a pack is never cut. */
export function Editorial({ src, alt, note, look, pale = false, className = "" }: { src: string; alt: string; note?: string; look: string; pale?: boolean; className?: string }) {
  return (
    <figure className={`calm relative overflow-clip ${className}`}>
      <div className={`relative w-full md:max-h-[92svh] ${look}`}><Image src={`/editorial/${src}.webp`} alt={alt} fill quality={90} sizes="(max-width: 48rem) 190vw, 100vw" className="object-cover [object-position:inherit]" /></div>
      {note && <figcaption className={`note wrap inset-x-0 bottom-0 pb-5 md:absolute md:pb-7 ${pale ? "bg-black pt-4 text-ivory md:bg-transparent" : "absolute text-ink"}`}><span className="block max-w-[26rem]">{note}</span></figcaption>}
    </figure>
  );
}
