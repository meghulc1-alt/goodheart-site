# Pictures

About one picture in ten shows a person, always hands and never a face. Credits live in `lib/photos.ts`.

## Photographs
All five are used under the free Unsplash License, which allows commercial use. They show nobody from Longwave and no Longwave product.

| File | Photographer | Used for |
|---|---|---|
| `morning-water.webp` | [Syuhei Inoue](https://unsplash.com/photos/person-holding-clear-drinking-glass-U9yeBuLltZc) | End of the home page |
| `milk-pour.webp` | [Eiliv Aceron](https://unsplash.com/photos/person-pours-milk-into-glass-_8bnn1GqX70) | Lactoferrin on the home page |
| `natto-straw.webp` | [Seiya Maeda](https://unsplash.com/photos/a-person-holding-a-stick-over-a-bowl-of-food-69rdqUL_iNA) | Natto on the home page |
| `natto-table.webp` | [Seiya Maeda](https://unsplash.com/photos/a-wooden-table-topped-with-plates-and-bowls-filled-with-food-H3wsvC2Tgk8) | Journal |
| `reading.webp` | [Marjhon Obsioma](https://unsplash.com/photos/a-person-holding-a-book-in-their-hands-cRHZsrvJe0s) | Journal |

## Computer-made
| Picture | Where it comes from |
|---|---|
| Window-light scenes, sachets, softgels, label close-ups | `npm run scenes`, from the real pack artwork |
| Turning cartons | The flat pack artwork in `scripts/packs/art.mjs`, folded into a box by the browser |
| Pack renderings | `scripts/packs/render.py` |
| Fermented soybeans | `scripts/brand/natto.py` |
| Lactoferrin chain | `components/chain.tsx`. 689 beads is the real count. The fold is our own drawing |

## Needed
- The real sachet and softgel, or a clear photo of each. The ones on the site are plain because their final look isn't confirmed.
- A genuine portrait of the founder or team, 4 by 5, in daylight. Add it in `components/people.tsx`.
- Once the packs are printed: daylight photographs of them, from the same angles as the scenes.
