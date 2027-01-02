import Image from "next/image";
import type { ReactNode } from "react";

/** Ninety Natto sachets in a circle. `--day` says how many are lit, from 0 to 90. Words can sit in the middle. */
export function Ring({ children, sizes, priority = false, className = "" }: { children?: ReactNode; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={`ring-box relative aspect-square ${className}`}>
      <Image src="/product/ring.webp" alt="Ninety Natural Orange Natto sachets laid in a circle, with a gap at the top where the two tests go" fill sizes={sizes} quality={85} priority={priority} />
      {/* Black film over the days not yet reached. One picture, and nothing to mask. */}
      <i className="ring-shade absolute inset-0" />
      {children && <div className="absolute inset-[16%] grid place-items-center text-center">{children}</div>}
    </div>
  );
}
