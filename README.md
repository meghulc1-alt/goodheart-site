# Longwave Health

The Longwave Health website and shop. Next.js, React, TypeScript and Tailwind CSS, hosted on Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # cart, health questions, addresses, search, catalogue
npm run build
```

## Where things live

| What | Where |
|---|---|
| Products, prices, strengths, warnings, FAQs | `lib/products/natto.ts`, `lib/products/lactoferrin.ts` |
| Company details, delivery, returns | `lib/site.ts` |
| Studies and how they are graded | `lib/science.ts` |
| Countries, address formats, what is live | `lib/regions.ts` |
| What to check before selling in a country | `docs/MARKETS.md` |
| The identity: logo, colour, type, motion | `docs/BRAND.md`, `public/brand/` |
| What is still to be confirmed | `docs/TO-CONFIRM.md` |
| Pictures and where they come from | `docs/PHOTOGRAPHY.md` |
| Journal articles | `lib/journal.ts` |
| Logo paths, generated | `lib/logo.ts`, `scripts/brand/logo.py` |
| Colours and type | `app/globals.css` |
| Pack artwork and 3D renders | `scripts/packs/` |

## Placeholders

A fact that isn't confirmed has `value: null`, and the site shows it as `XXXXX`. Replace `null` with the real value and it updates on every page:

```ts
licence: { value: "12345678901234", pending: "FSSAI licence number" },   // example only
```

Sizes, flavours and prices are in `packs` and `flavours` in the same files. Prices are in paise: `530000` is ₹5,300, with all taxes.

Then run `npm run packs` to redraw the packs with the new facts.

## Before launch

1. Fill in every `value: null` in `lib/products/` and `lib/site.ts`.
2. Have a regulatory adviser check ingredients, amounts, category names, evidence pages and pack wording.
3. Have a lawyer check the privacy, terms and returns pages.
4. In Vercel, add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. Then mark a country as `live` in `lib/regions.ts`. Payments switch on once the keys and every FSSAI licence number are set. They charge in rupees only.
5. Update the payment and testing answers in `app/faq/page.tsx`.
6. The site lives at longwavehealth.com (DNS at GoDaddy, hosting at Vercel). To launch, set `NEXT_PUBLIC_PREVIEW` to `off` in Vercel. This removes the preview strip and lets search engines in.

Paid orders appear in the Razorpay dashboard with the items and delivery address in the order notes. Order emails, courier tracking, stock counts and customer sign-in need a store system, such as Shopify, and are not built.

## Adding a product

1. Copy `lib/products/natto.ts`, give it the next `LW` code and a colour, and fill it in.
2. Add it to the list in `lib/products/index.ts`.
3. Add its studies to `lib/science.ts`, and its ingredient to `ingredients` in the same file.
4. Run `npm run packs`. It needs Google Chrome and `pip install bpy pillow numpy`.

The shop, categories, search, cart, checkout questions, evidence page and sitemap pick it up from there.

## Keeping it smooth
- Anything that follows the scroll goes through `lib/scroll.ts`. Measure in `onSize`, write in `onScroll`, never the other way round.
- Nothing runs when nothing moves. A new animation loop must be able to stop itself.
- Scroll effects move `transform` and `opacity` only. No clipping, masks, blurs or blends that change while the page scrolls.
- Headlines that are uncovered once carry the class `up` (`components/reveal.tsx`).
- After changing pack art, make the `-s.webp` copies in `public/packs/faces` again (520 px wide, 240 for the sides).
