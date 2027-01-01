# Pictures

There are no photographs on the site. Every picture is a Longwave product, made by computer from the real pack artwork, and labelled as a design concept.

| Picture | Where it comes from |
|---|---|
| Turning cartons | Flat pack artwork in `scripts/packs/art.mjs`, folded into a box by the browser |
| Pack views | `scripts/packs/render.py` |
| Sachets, open box, softgels, closing picture, falling softgels | `npm run scenes`, which runs `scripts/packs/scenes.py` |
| Lactoferrin chain | `components/chain.tsx`. 689 beads is the real count. The fold is our own drawing |

## Needed
- Photographs of the printed carton, both sachets and the softgel. Same angles, plain paper, one soft light from the left. Save them in `public/product` under the same names.
- If you want people later: genuine ones. `components/people.tsx` shows a portrait on the About page as soon as its details are filled in.
