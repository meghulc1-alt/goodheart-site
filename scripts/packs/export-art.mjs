// Draws every pack face to PNG with a headless browser, so the brand fonts are used.
// Needs Google Chrome. Output: .packs/<code>-<face>.png
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { products } from "../../lib/products/index.ts";
import { art, SIZE, STICK, stick } from "./art.mjs";

const out = resolve(".packs");
mkdirSync(out, { recursive: true });
const font = (f) => `data:font/woff2;base64,${readFileSync(resolve("node_modules", f)).toString("base64")}`;
const css = `@font-face{font-family:"Instrument Sans";font-weight:400 700;src:url(${font("@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2")})}
@font-face{font-family:"DM Mono";src:url(${font("@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2")})}body{margin:0}svg{display:block}`;
function draw(name, svg, [w, h], scale) {
  writeFileSync(`${out}/${name}.html`, `<!doctype html><meta charset=utf-8><style>${css}</style>${svg}`);
  execFileSync(process.env.CHROME ?? "google-chrome", ["--headless=new", "--no-sandbox", "--hide-scrollbars", `--force-device-scale-factor=${scale}`, "--virtual-time-budget=3000", `--window-size=${w},${h}`, `--screenshot=${out}/${name}.png`, `file://${out}/${name}.html`], { stdio: "ignore" });
  console.log(name);
}
for (const p of products) {
  for (const face of Object.keys(SIZE)) draw(`${p.code.toLowerCase()}-${face}`, art(p, face), SIZE[face], 2);
  for (const f of p.flavours) for (const side of ["front", "back"]) draw(`${p.code.toLowerCase()}-stick-${f.id}-${side}`, stick(p, f, side), STICK, 4);
}
writeFileSync(`${out}/products.json`, JSON.stringify(products.map((p) => ({ code: p.code.toLowerCase(), ground: p.colour.ground }))));
