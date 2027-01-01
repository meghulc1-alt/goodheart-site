// Flat pack artwork, drawn from product data so every new product gets the same system.
// Two inks: the product colour and Ink. One unit here is 0.1 mm on a 100 x 186 x 46 mm working carton.
import { SYMBOL, SYMBOL_VIEWBOX, WORDMARK, WORDMARK_VIEWBOX } from "../../lib/logo.ts";

const NIGHT = "#121211";
const SALT = "#F8F6F1";
export const SIZE = { front: [1000, 1860], back: [1000, 1860], side: [460, 1860], info: [460, 1860], top: [1000, 460] };

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const wordmark = (x, y, w, c) => {
  const [vx, vy, vw, vh] = WORDMARK_VIEWBOX.split(" ").map(Number);
  return `<svg x="${x}" y="${y}" width="${w}" height="${(w * vh) / vw}" viewBox="${vx} ${vy} ${vw} ${vh}" fill="none">${WORDMARK.map(([d, s]) => `<path d="${d}" ${s ? `stroke="${c}" stroke-width="${s + 0.9}"` : `fill="${c}" stroke="${c}" stroke-width="0.9"`}/>`).join("")}</svg>`;
};
const symbol = (x, y, w, c) => {
  const [vx, vy, vw, vh] = SYMBOL_VIEWBOX.split(" ").map(Number);
  return `<svg x="${x}" y="${y}" width="${w}" height="${(w * vh) / vw}" viewBox="${vx} ${vy} ${vw} ${vh}" fill="none" stroke="${c}"><path d="${SYMBOL[0]}" stroke-width="${SYMBOL[1]}"/></svg>`;
};

/** Lines leave each face at the same heights, so faces and neighbouring packs join up. */
function field(w, h, { waves, lines = 25, amp = 62, stroke, width, opacity = 1, top = 0, bottom = h }) {
  let out = "";
  for (let i = 0; i < lines; i++) {
    const v = i / (lines - 1);
    const y0 = top + (bottom - top) * v;
    const a = amp * Math.pow(Math.sin(Math.PI * v), 0.8);
    let d = "";
    for (let s = 0; s <= 160; s++) {
      const u = s / 160;
      const edge = Math.pow(Math.sin(Math.PI * u), 0.55);
      const y = y0 + a * edge * Math.sin(2 * Math.PI * waves * u + v * 2.2 - 0.6);
      d += `${s ? "L" : "M"}${(u * w).toFixed(1)} ${y.toFixed(1)}`;
    }
    out += `<path d="${d}"/>`;
  }
  return `<g fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}">${out}</g>`;
}

// The wave sits between clear bands, so the wordmark and the warning stay easy to read.
const BAND = { top: 236, bottom: 1540, amp: 92, lines: 27 };

const text = (x, y, size, s, { weight = 400, fill = NIGHT, anchor = "start", mono = false, track = mono ? 0 : -0.012 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${mono ? "DM Mono" : "Instrument Sans"}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${track}em">${esc(s)}</text>`;

const strength = (p) => p.strength.value ?? "XXXXX";
const amount = (p) => strength(p).replace(/ per .*/, "");

const faces = {
  front(p) {
    const cap = p.pack.nameSize * 0.72;
    return [
      field(1000, 1860, { waves: p.waves, stroke: p.colour.line, width: 5, ...BAND }),
      wordmark(74, 84, 420, NIGHT),
      text(926, 138, 40, p.code, { mono: true, anchor: "end" }),
      `<text transform="translate(${74 + cap} 1492) rotate(-90)" font-family="Instrument Sans" font-weight="500" font-size="${p.pack.nameSize}" letter-spacing="-0.045em" fill="${NIGHT}">${p.name}</text>`,
      text(74, 1668, 62, p.ingredient, { weight: 600 }),
      text(74, 1740, 62, amount(p)),
      ...p.pack.note.map((n, i) => text(606, 1634 + i * 42, 34, n, { weight: i === 2 || i === 3 ? 600 : 400 })),
    ];
  },
  // The night side carries the coloured wave: the lid idea from the brand book, on a single pack.
  side(p) {
    return [
      field(460, 1860, { waves: p.waves * 0.46, stroke: p.colour.ground, width: 6, ...BAND }),
      symbol(64, 88, 190, SALT),
      text(64, 1690, 58, "Go the", { weight: 500, fill: SALT, track: -0.04 }),
      text(64, 1752, 58, "distance.", { weight: 500, fill: SALT, track: -0.04 }),
    ];
  },
  info(p) {
    const row = (y, t, lines) => [text(54, y, 32, t, { weight: 600 }), ...lines.map((l, i) => text(54, y + 42 + i * 38, 30, l))];
    return [
      symbol(54, 96, 170, NIGHT),
      ...row(300, "How to take it", p.slug === "natto" ? ["One sachet in 250 ml", "of water every morning,", "on an empty stomach."] : ["One softgel a day", "with water."]),
      ...row(500, "Ingredients", p.slug === "natto" ? ["Nattokinase, oat fibre,", "flavour. XXXXX"] : ["Lactoferrin. XXXXX"]),
      ...row(640, "Allergens", [`Contains ${p.contains.join(", ").toLowerCase()}.`]),
      ...row(750, "Store", p.storage.value ? ["Cap closed, in a cool,", "dry place."] : ["XXXXX"]),
      ...row(890, "Made by", ["XXXXX"]),
      ...row(1080, "Marketed by", ["Goodheart Wellness", "Private Limited", "Flat No. C-258,", "Prestige Palms, ECC Road,", "Whitefield,", "Bengaluru 560066"]),
      ...row(1410, "Customer care", ["+91 98945 54451", "info@longwavehealth.com"]),
      text(54, 1690, 28, "FSSAI", { mono: true }),
      text(54, 1732, 28, "Lic. No. XXXXX", { mono: true }),
    ];
  },
  back(p) {
    const rows = [["Per serving", "Amount"], [p.ingredient, amount(p)], ["Energy", "XXXXX"], ["Protein", "XXXXX"], ["Carbohydrate", "XXXXX"], ["Total sugars", "XXXXX"], ["Fat", "XXXXX"]];
    const wrap = (s, n) => s.split(" ").reduce((a, w) => ((a.at(-1) + " " + w).trim().length > n ? a.push(w) : (a[a.length - 1] = (a.at(-1) + " " + w).trim()), a), [""]);
    const read = wrap(`${p.readFirst} Not for medicinal use. Do not exceed the recommended daily usage. Not a substitute for a varied diet. Keep out of reach of children.`, 47);
    return [
      wordmark(74, 84, 300, NIGHT),
      text(926, 128, 36, p.code, { mono: true, anchor: "end" }),
      text(74, 330, 118, p.name, { weight: 500, track: -0.045 }),
      ...wrap(p.summary, 44).map((l, i) => text(74, 400 + i * 50, 42, l)),
      ...rows.flatMap(([a, b], i) => [
        `<path d="M74 ${500 + i * 62}H926" stroke="${NIGHT}" stroke-width="${i < 2 ? 4 : 2}"/>`,
        text(74, 543 + i * 62, 34, a, { weight: i === 1 ? 600 : 400 }),
        text(926, 543 + i * 62, 32, b, { mono: true, anchor: "end" }),
      ]),
      `<path d="M74 ${500 + rows.length * 62}H926" stroke="${NIGHT}" stroke-width="2"/>`,
      `<rect x="74" y="996" width="852" height="${100 + read.length * 42}" fill="none" stroke="${NIGHT}" stroke-width="4"/>`,
      text(106, 1054, 36, "Read first", { weight: 600 }),
      ...read.map((l, i) => text(106, 1100 + i * 42, 33, l)),
      `<rect x="74" y="1500" width="240" height="240" fill="none" stroke="${NIGHT}" stroke-width="3" stroke-dasharray="10 8"/>`,
      text(194, 1612, 28, "QR code", { mono: true, anchor: "middle" }),
      text(194, 1650, 26, "evidence page", { mono: true, anchor: "middle" }),
      text(354, 1534, 32, "Scan for the studies,", { weight: 600 }),
      text(354, 1574, 32, "their limits and this", { weight: 600 }),
      text(354, 1614, 32, "batch’s documents.", { weight: 600 }),
      ...["Batch XXXXX", "Made XXXXX", "Use by XXXXX", "MRP XXXXX", "Net qty XXXXX", "FSSAI XXXXX"].map((s, i) =>
        text(i % 2 ? 690 : 354, 1676 + Math.floor(i / 2) * 42, 28, s, { mono: true })),
    ];
  },
  top(p) {
    return [field(1000, 460, { waves: p.waves, lines: 9, amp: 46, stroke: p.colour.line, width: 5 }), symbol(74, 130, 330, NIGHT), text(926, 340, 48, p.code, { mono: true, anchor: "end" })];
  },
};

// ---- Stick sachet. 30 x 130 mm, same unit of 0.1 mm. Design concept.
// The sachet is the carton's black side panel, made into a stick. Ground tells you the flavour before you read it:
// black for Real Cocoa, paper white for Natural Orange. The seals carry the flavour colour.
// Smallest type is 24 units, 2.4 mm, about 7 pt when printed.
export const STICK = [300, 1300];
const STICKS = {
  cocoa: { ground: NIGHT, ink: SALT, seal: "#5B3526", line: "#8E2F20" },
  orange: { ground: SALT, ink: NIGHT, seal: "#F0912F", line: "#F3B3A6" },
};
export function stick(p, flavour, side = "front") {
  const [w, h] = STICK, c = STICKS[flavour.id];
  const t = (x, y, size, s, o = {}) => text(x, y, size, s, { fill: c.ink, ...o });
  const seal = `<rect width="${w}" height="74" fill="${c.seal}"/><rect y="${h - 74}" width="${w}" height="74" fill="${c.seal}"/>`;
  const body = side === "front" ? [
    field(w, h, { waves: 1.15, lines: 23, amp: 46, stroke: c.line, width: 3.4, top: 232, bottom: 970 }),
    wordmark(40, 116, 220, c.ink),
    `<text transform="translate(${150 + 0.36 * 268} 934) rotate(-90)" font-family="Instrument Sans" font-weight="500" font-size="268" letter-spacing="-0.06em" fill="${c.ink}">${p.name}</text>`,
    t(40, 1044, 37, p.ingredient, { weight: 600 }),
    t(40, 1086, 37, amount(p)),
    `<path d="M40 1112H260" stroke="${c.ink}" stroke-width="2"/>`,
    t(40, 1154, 32, flavour.name, { weight: 600 }),
    t(40, 1192, 24, "Health supplement"),
  ] : [
    symbol(40, 112, 104, c.ink),
    t(40, 226, 30, p.name, { weight: 600 }),
    t(40, 262, 30, flavour.name),
    ...["Tear here. Stir into", "250 ml of water,", flavour.id === "cocoa" ? "lukewarm, never hot." : "cool, never hot."].map((l, i) => t(40, 340 + i * 34, 25, l)),
    ...["On blood thinners?", "Ask your doctor", "first."].map((l, i) => t(40, 476 + i * 34, 27, l, { weight: 600 })),
    ...["Contains soy, oats.", "Not for medicinal", "use."].map((l, i) => t(40, 610 + i * 34, 25, l)),
    ...["Batch XXXXX", "Use by XXXXX", "Net qty XXXXX", "FSSAI XXXXX"].map((l, i) => t(40, 1010 + i * 38, 24, l, { mono: true })),
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${c.ground}"/>${body.join("")}${seal}</svg>`;
}

export function art(p, face) {
  const [w, h] = SIZE[face];
  const ground = face === "side" ? NIGHT : p.colour.ground;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${ground}"/>${faces[face](p).join("")}</svg>`;
}
