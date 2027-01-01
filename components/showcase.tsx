import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { hasOptions, type Product } from "@/lib/products/index.ts";
import { photos, scenes, type Photo } from "@/lib/photos.ts";
import { AddToCart } from "./cart";
import { Price } from "./ui";

function Shot({ p, sizes, className = "", children }: { p: Photo & { at?: string }; sizes: string; className?: string; children?: ReactNode }) {
  return <figure className={className}><div className="unveil relative size-full overflow-clip"><Image src={p.src} alt={p.alt} fill quality={85} sizes={sizes} className="ease-in-place object-cover" style={{ objectPosition: p.at }} /></div>{children}</figure>;
}

function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return <dl className="rows mt-8">{rows.map(([k, v]) => <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5"><dt className="font-medium">{k}</dt><dd>{v}</dd></div>)}</dl>;
}

function Actions({ p }: { p: Product }) {
  return <div className="mt-8 flex flex-wrap items-center gap-3"><Link href={`/products/${p.slug}`} className="btn btn-ink">Explore {p.name}</Link><AddToCart slug={p.slug} name={p.fullName} options={hasOptions(p)} quiet /></div>;
}

/** Natto: open the box, see the sachets, meet the food it comes from. */
export function NattoStory({ p }: { p: Product }) {
  return (
    <section id="natto" aria-labelledby="natto-t" className="bg-[#c4bfb8]">
      <div className="grid lg:grid-cols-[1.28fr_1fr]">
        <Shot p={{ ...scenes.sachets, at: "30% 50%" }} sizes="(min-width: 64rem) 57vw, 100vw" className="relative aspect-square lg:aspect-auto lg:min-h-[max(44rem,56vw)]" />
        <div className="flex flex-col justify-center bg-ivory px-[clamp(1.25rem,4.2vw,4.5rem)] py-16 lg:py-20">
          <h2 id="natto-t" className="d1">{p.name}</h2>
          <p className="lead mt-5 max-w-[30rem]">One enzyme from a very old breakfast, in a sachet you stir into water.</p>
          <Facts rows={[["Inside", "Nattokinase, from fermented soybeans"], ["Each sachet", p.strength.value?.replace(/ per .*/, "")], ["Flavours", p.flavours.map((f) => f.name).join(" or ")], ["Evidence", p.evidence.headline], ["Read first", p.readFirst], ["Price", <Price key="p" p={p} />]]} />
          <Actions p={p} />
        </div>
      </div>
      <div className="grid bg-ivory md:grid-cols-[1fr_1.28fr]">
        <Shot p={scenes.labelNatto} sizes="(min-width: 48rem) 44vw, 100vw" className="relative aspect-[3/2] md:aspect-auto md:min-h-[clamp(20rem,33vw,34rem)]" />
        <div className="relative isolate flex min-h-[24rem] items-end overflow-clip text-ivory">
          <Image src={photos.straw.src} alt={photos.straw.alt} fill quality={85} sizes="(min-width: 48rem) 57vw, 100vw" className="-z-10 object-cover" />
          <div className="w-full bg-linear-to-t from-black/80 to-transparent px-[clamp(1.25rem,3vw,3rem)] pt-24 pb-8"><p className="d3 max-w-[22ch]">For centuries, rice straw did the fermenting.</p><p className="mt-3"><Link href="/journal/breakfast-tied-in-straw" className="link font-medium">Read the story of natto</Link></p></div>
        </div>
      </div>
    </section>
  );
}

/** Lactoferrin: dark, quiet, one protein. The layout turns round so the two never look like a pair of cards. */
export function LactoStory({ p }: { p: Product }) {
  return (
    <section id="lactoferrin" aria-labelledby="lacto-t" className="bg-ivory">
      <div className="wrap grid items-end gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-[clamp(4.5rem,9vw,9rem)] pb-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-[1.5fr_1fr]">
        <h2 id="lacto-t" className="dx">{p.name}</h2>
        <p className="lead max-w-[28rem] lg:pb-4">Your own body makes a version of this protein. Ours comes from cow’s milk, and it has one unusual habit: it holds on to iron, tightly.</p>
      </div>
      <div className="wrap grid gap-[clamp(1rem,1.6vw,1.75rem)] pb-[clamp(4rem,8vw,8rem)] md:grid-cols-[1fr_1.15fr] lg:grid-cols-[1fr_1.15fr_1fr]">
        <Shot p={photos.milk} sizes="(min-width: 64rem) 30vw, 92vw" className="relative aspect-[4/5] md:aspect-auto" />
        <div className="grid content-start gap-[clamp(1rem,1.6vw,1.75rem)]">
          <Shot p={scenes.softgels} sizes="(min-width: 64rem) 36vw, 92vw" className="relative aspect-square" />
          <Shot p={scenes.labelLacto} sizes="(min-width: 64rem) 36vw, 92vw" className="relative aspect-[3/2]" />
        </div>
        <div className="max-lg:mt-6 md:col-span-2 lg:col-span-1 lg:self-end">
          <p className="d0 text-[clamp(3.5rem,6vw,6rem)]">1,000 mg</p>
          <p className="lead mt-3">in one softgel, once a day.</p>
          <Facts rows={[["Inside", "Lactoferrin, from cow’s milk"], ["Evidence", p.evidence.headline], ["Read first", p.readFirst], ["Price", <Price key="p" p={p} />]]} />
          <Actions p={p} />
          <p className="note mt-6">Pictures on this page are computer-made from our pack designs. The final sachets and softgels may look different.</p>
        </div>
      </div>
    </section>
  );
}

/** The close. A real morning on the left, the pack on the same kind of table on the right. */
export function Ritual() {
  return (
    <section aria-labelledby="ritual" className="overflow-clip bg-black text-ivory">
      <div className="grid md:grid-cols-[1.45fr_1fr]">
        <div className="relative isolate flex min-h-[max(38rem,86svh)] flex-col md:min-h-[clamp(40rem,56vw,58rem)]">
          <Image src={photos.water.src} alt={photos.water.alt} fill quality={85} sizes="(min-width: 48rem) 60vw, 150vw" className="-z-10 object-cover object-[50%_25%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/75 via-black/30 via-45% to-transparent to-70%" />
          <div className="px-[clamp(1.25rem,4.2vw,4rem)] pt-[clamp(3rem,6vw,6rem)]">
            <h2 id="ritual" className="d0 max-w-[8ch]">Health is a long game.</h2>
            <p className="lead mt-6 max-w-[21rem]">Most of it is ordinary mornings. If something of ours has earned a place in yours, we’ll be glad. If you’re still deciding, take your time.</p>
          </div>
        </div>
        <div className="relative isolate flex min-h-[34rem] flex-col justify-end md:min-h-0">
          <Image src={scenes.morning.src} alt={scenes.morning.alt} fill quality={85} sizes="(min-width: 48rem) 42vw, 100vw" className="-z-10 object-cover object-[40%_40%]" />
          <div className="bg-linear-to-t from-black/60 to-transparent px-[clamp(1.25rem,3vw,3rem)] pt-32 pb-[clamp(2rem,4vw,3.5rem)]">
            <p><Link href="/shop" className="btn btn-ivory">Choose yours</Link></p>
          </div>
        </div>
      </div>
    </section>
  );
}
