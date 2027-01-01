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
| Photographs, and what to shoot next | `lib/photos.ts`, `docs/PHOTOGRAPHY.md` |
| Journal articles | `lib/journal.ts` |
| Official logo paths, from the brand book | `lib/logo.ts` |
| Colours and type | `app/globals.css` |
| Pack artwork and 3D renders | `scripts/packs/` |

## Placeholders

A fact that isn't confirmed has `value: null`, and the site shows it in `[brackets]`. Replace `null` with the real value and it updates on every page:

```ts
strength: { value: "2,000 FU per serving", pending: "Strength in FU" },   // example only
pricePaise: { value: 99900, pending: "Price" },                           // ₹999, all taxes included
```

Then run `npm run packs` to redraw the packs with the confirmed strength.

## Before launch

1. Fill in every `value: null` in `lib/products/` and `lib/site.ts`.
2. Have a regulatory adviser check ingredients, amounts, category names, evidence pages and pack wording.
3. Have a lawyer check the privacy, terms and returns pages.
4. In Vercel, add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. Then mark a country as `live` in `lib/regions.ts`. Payments switch on once the keys, every price, the delivery charge and one live country are set. They charge in rupees only.
5. Update the payment and testing answers in `app/faq/page.tsx`.
6. In Vercel, set `NEXT_PUBLIC_SITE_URL` to the final domain, and `NEXT_PUBLIC_PREVIEW` to `off`. This removes the preview strip and lets search engines in.

Paid orders appear in the Razorpay dashboard with the items and delivery address in the order notes. Order emails, courier tracking, stock counts and customer sign-in need a store system, such as Shopify, and are not built.

## Adding a product

1. Copy `lib/products/natto.ts`, give it the next `LW` code and a colour, and fill it in.
2. Add it to the list in `lib/products/index.ts`.
3. Add its studies to `lib/science.ts`, and its ingredient to `ingredients` in the same file.
4. Run `npm run packs`. It needs Google Chrome and `pip install bpy pillow numpy`.

The shop, categories, search, cart, checkout questions, evidence page and sitemap pick it up from there.
