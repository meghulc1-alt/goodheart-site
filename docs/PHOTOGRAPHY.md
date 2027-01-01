# Pictures

There are no photographs on the site. Product pictures are made by computer from the real pack artwork, and labelled as design concepts.

## Editorial pictures
Six supplied pictures, in `public/editorial`, each used once: light Natto (home), dark Natto and light Lactoferrin (their own pages), molecule and notebook (science), ocean (about). They are computer-made too.
- The supplied product pictures had unreadable small print, including the blood thinner warning. `scripts/packs/relabel.py` lays the real pack artwork over each face. If the artwork changes, run it again with the folder that holds the supplied pictures.
- Only the notebook is used from the desk picture. The rest shows invented pages under the names of two real journals.

| Picture | Where it comes from |
|---|---|
| Turning cartons | Flat pack artwork in `scripts/packs/art.mjs`, folded into a box by the browser |
| Pack views | `scripts/packs/render.py` |
| Sachets, open box, softgels, closing picture, falling softgels | `npm run scenes`, which runs `scripts/packs/scenes.py` |
| Lactoferrin chain | `components/chain.tsx`. 689 beads is the real count. The fold is our own drawing |

## Needed
- Photographs of the printed carton, both sachets and the softgel. Same angles, plain paper, one soft light from the left. Save them in `public/product` under the same names.
- If you want people later: genuine ones. `components/people.tsx` shows a portrait on the About page as soon as its details are filled in.
