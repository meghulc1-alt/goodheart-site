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

## The 90-Day Loop

Everything is in `lib/loop.ts`. A `null` value shows as XXXXX on `/loop` and on the Natto page. Loop 90 can't be bought, and there is no checkout for it yet: adding one is a separate job once these are agreed.

| What | Who decides |
|---|---|
| Price, covering 90 sachets, both tests, the report and support | Business |
| Laboratory, its accreditation, and the contract | Business |
| Home visit or centre, who takes the sample, and which areas | Business |
| Who measures blood pressure, and with what | Business, medical |
| Whether to fast, and the time of day, the same for both tests | Medical |
| The Day 0 and Day 90 panel: total cholesterol, LDL, HDL, triglycerides | Medical |
| Whether the last sachet is taken before or after the Day 90 test. The page says days 1 to 89, and the pack holds 90 | Medical |
| Who explains the report, their name, qualification and registration number | Medical |
| What happens the same day if a result needs urgent attention | Medical |
| Day 30 and Day 60 check-ins: how, and by whom | Business |
| How soon the report arrives | Business |
| Refunds once a test has been done | Business, lawyer |
| Consent and storage for health data, under India's data protection law | Lawyer |
| Whether a supplement and a blood test may be sold and advertised together in these words | Food-law adviser |
| The sample report: numbers are invented, explanations need a clinician's check | Medical |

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
