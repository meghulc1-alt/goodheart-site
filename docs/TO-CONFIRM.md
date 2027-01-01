# Waiting for confirmation

Each item shows as "Still to be confirmed", "Not published yet" or XXXXX on the site until it is filled in.

| What | Where to put it |
|---|---|
| FSSAI licence number, company and each product | `lib/site.ts`, `lib/products/*.ts` |
| GSTIN | `lib/site.ts` |
| Nutrition table | `lib/products/*.ts` |
| Full ingredient list, with the oat fibre amount and the softgel shell | `lib/products/*.ts` |
| Shelf life, country of origin, manufacturer | `lib/products/*.ts` |
| Natto storage | `lib/products/natto.ts` |
| Courier, return window, refund time | `lib/site.ts` |
| MRP matches the printed packs | `lib/products/*.ts` |
| Test reports and batch documents | Not built until the first report exists |

## Wording to approve
- "Why we chose it" on each product page. It is written from the rules on the approach page, not from your own notes.
- Policies marked Draft, by a lawyer.
- Strengths, ingredient category and pack wording, by a food-law adviser. See `docs/MARKETS.md`.

## Sachet and softgel
- Sachet design: artwork, size (30 by 130 mm is an assumption) and film. Then batch, use by, net quantity and FSSAI number for the back.
- Softgel: real colour, size and shape, and how it is packed inside the carton. The pictures assume amber, 25 by 10 mm, and show no bottle or blister.
- Whether each carton holds one flavour. The outer carton doesn't name a flavour yet.

## Journal
- "A breakfast tied in straw" and "Start with the back" need the same expert check as the other articles. The second describes Indian label rules.
