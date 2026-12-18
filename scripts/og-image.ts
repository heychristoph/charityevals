// The share image (public/og.png, 1200×630): the logo and the tagline on white; and the values quiz's
// result cards (public/quiz/<set>.png, one per value set, src/lib/quiz.ts), shown when a quiz result is
// shared (src/pages/quiz/[set].astro). Built by `npm run build` (npm run og on its own): drawn here, at
// build time, not by the Worker.
//
// Everything is drawn as paths, so the result never depends on the fonts installed: the logo from
// public/logo.svg, the tagline from Source Sans 3 at its regular weight. The font is the static
// @fontsource/source-sans-3 (dev dependency): the site's variable .woff2 can't be set to a weight by the
// font reader, fontkitten (installed with Astro; add it as a dev dependency if Astro stops bringing it).
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { create, type Font } from "fontkitten";
import { QUIZ_SETS } from "../src/lib/quiz";

const TAGLINE = "Adjustable charity cost-effectiveness models, by AI";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;
const INK = "#1d2433";
const INK_2 = "#4a5468";
const BLUE = "#2f5fb3";

const fonts = new Map<number, Font>();
function fontAt(weight: number): Font {
  if (!fonts.has(weight)) fonts.set(weight, create(readFileSync(join(root, `node_modules/@fontsource/source-sans-3/files/source-sans-3-latin-${weight}-normal.woff`))) as Font);
  return fonts.get(weight)!;
}

/** How wide a line of text is set, in pixels. */
function textWidth(text: string, size: number, weight: number): number {
  const font = fontAt(weight);
  return (font.glyphsForString(text).reduce((w, g) => w + g.advanceWidth, 0) * size) / font.unitsPerEm;
}

/** Text broken into lines no wider than `width`, at word breaks. */
function wrap(text: string, width: number, size: number, weight: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, size, weight) > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** A line of text as SVG paths, its baseline at (x, y), in Source Sans 3 at the given weight. */
function textPath(text: string, x: number, y: number, size: number, weight: number): string {
  const font = fontAt(weight);
  const k = size / font.unitsPerEm;
  let pen = 0;
  const parts = font.glyphsForString(text).map((g) => {
    const d = g.path.toSVG();
    const part = d ? `<path transform="translate(${x + pen * k} ${y}) scale(${k} ${-k})" d="${d}"/>` : "";
    pen += g.advanceWidth;
    return part;
  });
  return parts.join("");
}

// The logo at 720px wide, its inner markup reused as a group.
const logo = readFileSync(join(root, "public/logo.svg"), "utf8");
const [, vw, vh] = logo.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!.map(Number);
const inner = logo.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title[^>]*>[\s\S]*?<\/title>/, "");
const logoW = 720;
const scale = logoW / vw;
const x = 110;
const logoY = 170;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#fff"/>
  <g transform="translate(${x} ${logoY}) scale(${scale})">${inner}</g>
  <g fill="${INK_2}">${textPath(TAGLINE, x + 2, logoY + vh * scale + 110, 40, 400)}</g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(join(root, "public/og.png"));
console.log(`public/og.png: "${TAGLINE}"`);

// The quiz cards: the logo small at the top, "My values sit closest to", the set's name, what the set
// means, and the invitation. The set only: the charities on a sharer's own values are on the page the card
// links to, worked out there.
mkdirSync(join(root, "public/quiz"), { recursive: true });
for (const set of QUIZ_SETS) {
  const left = 80;
  const width = W - 2 * left;
  const smallW = 260;
  const name = set.label[0].toUpperCase() + set.label.slice(1);
  // The description fills what's left above the footer: four lines at most, the last cut with an ellipsis.
  let about = wrap(set.about, width, 30, 400);
  if (about.length > 4) about = [...about.slice(0, 3), `${about[3].replace(/[\s,.;:]*\S*$/, "")}…`];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#fff"/>
  <g transform="translate(${left} 56) scale(${smallW / vw})">${inner}</g>
  <g fill="${INK_2}">${textPath("My values sit closest to", left, 190, 36, 400)}</g>
  <g fill="${INK}">${textPath(name, left - 3, 268, 68, 600)}</g>
  <g fill="${INK_2}">${about.map((l, i) => textPath(l, left, 334 + i * 42, 30, 400)).join("")}</g>
  <rect x="${left}" y="520" width="${width}" height="1" fill="#dfe3ea"/>
  <g fill="${BLUE}">${textPath("Five questions, then the charities that do most on your values", left, 572, 30, 600)}</g>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(join(root, `public/quiz/${set.id}.png`));
  console.log(`public/quiz/${set.id}.png: ${name}`);
}
