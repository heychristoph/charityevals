// Drawing the site's images: the share image (public/og.png, scripts/og-image.ts) and each charity's card
// (/card/<id>.svg and .png, src/pages/card/), which is also that charity page's social preview. Build time
// only (Node: fs, sharp).
//
// Everything is drawn as paths, so an image never depends on the fonts installed where it is shown (a
// card's SVG goes on other people's sites): the logo from public/logo.svg, text from Source Sans 3. The
// font is the static @fontsource/source-sans-3 (dev dependency): the site's variable .woff2 can't be set to
// a weight by the font reader, fontkitten (installed with Astro; add it as a dev dependency if Astro stops
// bringing it).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { create, type Font } from "fontkitten";

// The repository root: set by the Astro build (astro.config.mjs); scripts run from the root.
const root = typeof __REPO_ROOT__ === "string" ? __REPO_ROOT__ : process.cwd();

export const INK = "#1d2433";
export const INK_2 = "#4a5468";
export const RULE = "#dfe3ea";
export const CAUSE_INK: Record<string, string> = {
  "global-health": "#2e7d5b",
  "animal-welfare": "#b0532a",
  "catastrophic-risk": "#6a4bb3",
  climate: "#2a6f97",
  meta: "#7a6a3a",
};

type Weight = 400 | 600;
const fonts = new Map<string, Font>();
function font(weight: Weight, subset: "latin" | "latin-ext"): Font {
  const key = `${subset}-${weight}`;
  let f = fonts.get(key);
  if (!f) {
    const file = join(root, `node_modules/@fontsource/source-sans-3/files/source-sans-3-${key}-normal.woff`);
    fonts.set(key, (f = create(readFileSync(file)) as Font));
  }
  return f;
}

// Powers of ten in small results ("2.9 × 10⁻⁴", src/lib/format.ts): the font has no superscript digits,
// so they are its own digits, smaller and raised.
const SUPERSCRIPT: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "−" };

/** Each character's glyph, from the latin file or, for the few it lacks (ő, ł), the latin-ext one; with
 * its scale and how far it is raised, in ems. */
function glyphs(text: string, weight: Weight) {
  return [...text].map((c) => {
    const sup = SUPERSCRIPT[c];
    const ch = sup ?? c;
    const latin = font(weight, "latin");
    const f = latin.hasGlyphForCodePoint(ch.codePointAt(0)!) ? latin : font(weight, "latin-ext");
    return { glyph: f.glyphForCodePoint(ch.codePointAt(0)!), em: f.unitsPerEm, scale: sup ? 0.62 : 1, rise: sup ? 0.36 : 0 };
  });
}

/** How wide a piece of text is set, in px. */
export function measure(text: string, size: number, weight: Weight = 400): number {
  return glyphs(text, weight).reduce((w, g) => w + (g.glyph.advanceWidth * size * g.scale) / g.em, 0);
}

/** A line of text as SVG paths, its baseline at (x, y), in Source Sans 3 at the given weight. */
export function textPath(text: string, x: number, y: number, size: number, weight: Weight = 400): string {
  let pen = x;
  return glyphs(text, weight)
    .map(({ glyph, em, scale, rise }) => {
      const k = (size * scale) / em;
      const d = glyph.path.toSVG();
      const part = d ? `<path transform="translate(${round(pen)} ${round(y - rise * size)}) scale(${round(k, 5)} ${round(-k, 5)})" d="${d}"/>` : "";
      pen += glyph.advanceWidth * k;
      return part;
    })
    .join("");
}

const round = (x: number, d = 2) => Number(x.toFixed(d));

type Run = { text: string; weight: Weight };
type Placed = Run & { x: number };

/** Runs of text ("**bold**" marks 600) wrapped to `width`: each line a list of pieces and where they start. */
export function wrap(text: string, size: number, width: number): Placed[][] {
  const runs: Run[] = text.split(/\*\*(.+?)\*\*/g).map((t, i) => ({ text: t, weight: i % 2 ? 600 : 400 }));
  // Words keep the weight of their run; a space joins words, set at the weight before it.
  const words = runs.flatMap((r) => r.text.split(/(\s+)/).filter(Boolean).map((t) => ({ text: t, weight: r.weight })));
  const lines: Placed[][] = [[]];
  let x = 0;
  for (const w of words) {
    const space = /^\s+$/.test(w.text);
    const dx = measure(space ? " " : w.text, size, w.weight);
    if (space) {
      if (x > 0) x += dx;
      continue;
    }
    if (x > 0 && x + dx > width) {
      lines.push([]);
      x = 0;
    }
    lines.at(-1)!.push({ ...w, x });
    x += dx;
  }
  return lines;
}

/** Wrapped lines at most `max` long; the last one cut with an ellipsis if the text runs over. */
function fit(text: string, sizes: number[], width: number, max: number): { size: number; lines: Placed[][] } {
  for (const size of sizes) {
    const lines = wrap(text, size, width);
    if (lines.length <= max) return { size, lines };
  }
  const size = sizes.at(-1)!;
  const lines = wrap(text, size, width).slice(0, max);
  const last = lines[max - 1];
  const end = () => last.at(-1)!;
  // Room for the ellipsis: drop words from the end of the last line until it fits.
  while (last.length > 1 && end().x + measure(`${end().text}…`, size, end().weight) > width) last.pop();
  last[last.length - 1] = { ...end(), text: `${end().text.replace(/[,;:.]$/, "")}…` };
  return { size, lines };
}

const drawLines = (lines: Placed[][], x: number, y: number, size: number, lead: number) =>
  lines.map((line, i) => line.map((p) => textPath(p.text, x + p.x, y + i * lead, size, p.weight)).join("")).join("");

/** The logo's inner markup and size (public/logo.svg), to draw as a group. */
export function logo(): { inner: string; width: number; height: number } {
  const svg = readFileSync(join(root, "public/logo.svg"), "utf8");
  const [, width, height] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!.map(Number);
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title[^>]*>[\s\S]*?<\/title>/, "");
  return { inner, width, height };
}

export const CARD_W = 1200;
export const CARD_H = 630;

export type CardText = {
  /** The charity's name. */
  name: string;
  /** What $1,000 does, in the page's own words (**bold** as on the page). */
  sentence: string;
  /** "3.1 to 12 years of healthy life per $1,000". */
  range: string;
  /** Left of the footer: "charityevals estimate · 3 December 2026". */
  credit: string;
  /** Right of the footer: "open model · charityevals.org/<id>". */
  address: string;
  cause: string;
};

/** A charity's card, 1200×630 (the social preview size; pages embed it at half that): the logo, the name,
 * the sentence, the range in the cause's ink, and a footer saying whose estimate it is, when, and where. */
export function cardSvg(c: CardText): string {
  return shareGlyphs(drawCard(c));
}

/** Each glyph's outline once, in <defs>, and every use of it a <use>: a card's SVG a third the size. */
function shareGlyphs(svg: string): string {
  const ids = new Map<string, string>();
  const body = svg.replace(/<path transform="([^"]+)" d="([^"]+)"\/>/g, (_, t: string, d: string) => {
    let id = ids.get(d);
    if (!id) ids.set(d, (id = `g${ids.size}`));
    return `<use href="#${id}" transform="${t}"/>`;
  });
  const defs = [...ids].map(([d, id]) => `<path id="${id}" d="${d}"/>`).join("");
  return body.replace(/(<svg[^>]*>)/, `$1\n<defs>${defs}</defs>`);
}

function drawCard(c: CardText): string {
  const pad = 72;
  const width = CARD_W - 2 * pad;
  const l = logo();
  const logoW = 250;
  const k = logoW / l.width;
  const title = fit(`**${c.name}**`, [52, 46, 40], width, 2);
  const titleTop = 150 + title.size;
  const titleEnd = titleTop + (title.lines.length - 1) * title.size * 1.15;
  const sentence = fit(c.sentence, [36, 32, 29], width, title.lines.length > 1 ? 3 : 4);
  const sentenceTop = titleEnd + 26 + sentence.size * 1.3;
  const sentenceEnd = sentenceTop + (sentence.lines.length - 1) * sentence.size * 1.3;
  const range = fit(`**${c.range}**`, [32, 28], width, 1);
  const ruleY = 540;
  const rangeY = Math.min(sentenceEnd + 36 + range.size, ruleY - 28);
  const foot = 24;
  const footY = ruleY + 48;
  const addressW = measure(c.address, foot);
  const credit = fit(c.credit, [foot], width - addressW - 32, 1);
  const ink = CAUSE_INK[c.cause] ?? INK;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_W}" height="${CARD_H}" viewBox="0 0 ${CARD_W} ${CARD_H}" role="img" aria-label="charityevals">
<rect width="${CARD_W}" height="${CARD_H}" fill="#fff"/>
<rect x="0.5" y="0.5" width="${CARD_W - 1}" height="${CARD_H - 1}" fill="none" stroke="${RULE}"/>
<g transform="translate(${pad} 56) scale(${round(k, 5)})">${l.inner}</g>
<g fill="${INK}">${drawLines(title.lines, pad, titleTop, title.size, title.size * 1.15)}</g>
<g fill="${INK}">${drawLines(sentence.lines, pad, sentenceTop, sentence.size, sentence.size * 1.3)}</g>
<g fill="${ink}">${drawLines(range.lines, pad, rangeY, range.size, 0)}</g>
<path d="M${pad} ${ruleY}.5H${CARD_W - pad}" stroke="${RULE}"/>
<g fill="${INK_2}">${drawLines(credit.lines, pad, footY, foot, 0)}${textPath(c.address, CARD_W - pad - addressW, footY, foot)}</g>
</svg>`;
}

/** An SVG as a PNG of the same size. */
export const png = (svg: string): Promise<Buffer> => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
