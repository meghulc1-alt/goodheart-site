"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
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

/** Softgels dropped beside the pack. Plays once when it is on screen. With reduced motion it is the last frame, still. */
export function Drop({ className = "" }: { className?: string }) {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = film.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.play().catch(() => {}); seen.disconnect(); } }, { threshold: 0.55 });
    seen.observe(v);
    return () => seen.disconnect();
  }, []);
  return (
    <div className={`relative overflow-clip ${className}`} role="img" aria-label="Amber softgels fall beside the Longwave Lactoferrin carton and come to rest">
      <video ref={film} muted playsInline preload="metadata" poster="/product/drop-start.webp" className="size-full object-cover object-[66%_50%] motion-reduce:hidden" aria-hidden="true" tabIndex={-1}><source src="/product/drop.mp4" type="video/mp4" /></video>
      <Image src="/product/drop-end.webp" alt="" fill quality={85} sizes="100vw" className="object-cover object-[66%_50%] motion-safe:hidden" />
    </div>
  );
}
