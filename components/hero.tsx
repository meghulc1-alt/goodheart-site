import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { products } from "@/lib/products/index.ts";
import { scenes } from "@/lib/photos.ts";
import { Price } from "./ui";

/** Where each pack stands in the picture, in percent: left, top, width, height. */
const SPOTS: [number, number, number, number][] = [[69.6, 10.4, 17.3, 54.6], [58.5, 63.6, 30.6, 30.2]];

/** The outline of each pack in the picture, cut out of the shade that falls on the rest of the room. */
const HOLES = [
  "polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, 69.77% 11.29%, 85.82% 9.92%, 87.27% 11.29%, 87.14% 64.35%, 85.73% 64.92%, 69.68% 64.19%, 69.77% 11.29%)",
  "polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, 58.41% 64.44%, 59.18% 63.31%, 69.68% 63.39%, 69.68% 64.19%, 85.73% 64.92%, 87.14% 64.35%, 87.05% 63.79%, 89.14% 64.92%, 89.09% 94.11%, 58.41% 92.98%, 58.41% 64.44%)",
];

/**
 * The opening picture. Three renders of the same set, with the window light a little further on in each,
 * so the morning moves slowly across the packs. Hover or focus a pack and the room dims around it.
 */
export function HeroScene() {
  return (
    <div className="hero-scene">
      <div className="hero-set">
        {scenes.hero.map((src, i) => <Image key={src} src={src} alt={i ? "" : "Longwave Natto standing on Longwave Lactoferrin, which lies on its side so its name reads straight across. Window light falls over both."} fill priority={i === 0} loading={i ? "lazy" : undefined} quality={85} sizes="(min-width: 64rem) 110vw, 230vw" className={`object-cover hero-light hero-light-${i}`} />)}
        {products.map((p, i) => {
          const [left, top, width, height] = SPOTS[i];
          return (
            <Fragment key={p.slug}><Link href={`/products/${p.slug}`} className="hero-spot group" style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} aria-label={`${p.fullName}. ${p.ingredient}, ${p.strength.value}.`}>
              <span className="hero-tag" aria-hidden="true">
                <span className="d3 block">{p.name}</span>
                <span className="small block">{p.ingredient}, {p.strength.value?.replace(/ per .*/, "")}</span>
                <span className="small block"><Price p={p} /></span>
              </span>
            </Link><span className="hero-dim" style={{ clipPath: HOLES[i] }} aria-hidden="true" /></Fragment>
          );
        })}
      </div>
    </div>
  );
}
