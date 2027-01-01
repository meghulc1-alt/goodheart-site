import Image from "next/image";
import { set } from "@/lib/pictures.ts";

/** The Natto carton with five sachets. They are laid down one after another as the picture comes up the screen. */
export function OpenBox({ sizes, still = false, className = "" }: { sizes: string; still?: boolean; className?: string }) {
  return (
    <div role="img" aria-label="The Longwave Natto carton with five stick sachets beside it, three Real Cocoa in black and two Natural Orange in white" className={`${still ? "" : "laid"} relative aspect-[2000/1560] ${className}`}>
      {set.map(({ src, at: [l, t, w, r] }, i) => (
        <div key={src} data-box={i ? undefined : ""} className={i ? "lay absolute" : "lay-box absolute"} style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, aspectRatio: r, "--i": i } as React.CSSProperties}>
          <Image src={src} alt="" fill quality={85} sizes={`calc((${sizes.replace(/.*, /, "")}) * ${(w / 100).toFixed(2)})`} className="object-contain" />
        </div>
      ))}
    </div>
  );
}
