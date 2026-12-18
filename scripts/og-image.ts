// The share image (public/og.png, 1200×630): the logo and the tagline on white; and the values quiz's
// result cards (public/quiz/<set>.png, one per value set, src/lib/quiz.ts), shown when a quiz result is
// shared (src/pages/quiz/[set].astro). Built by `npm run build` (npm run og on its own): drawn here, at
// build time, not by the Worker. Drawn with src/lib/card-image.ts, which also draws each charity's card and
// social preview (/card/<id>.png): everything as paths, so the result never depends on the fonts installed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { INK, INK_2, RULE, logo, measure, png, textPath } from "../src/lib/card-image";
import { QUIZ_SETS } from "../src/lib/quiz";

const TAGLINE = "Adjustable charity cost-effectiveness models, by AI";

const root = join(import.meta.dirname, "..");
const W = 1200;
const H = 630;
const BLUE = "#2f5fb3";

/** Text broken into lines no wider than `width`, at word breaks. */
function lines(text: string, width: number, size: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(next, size) > width) {
      out.push(line);
      line = word;
    } else line = next;
  }
  if (line) out.push(line);
  return out;
}

// The logo at 720px wide.
const l = logo();
const logoW = 720;
const scale = logoW / l.width;
const x = 110;
const logoY = 170;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#fff"/>
  <g transform="translate(${x} ${logoY}) scale(${scale})">${l.inner}</g>
  <g fill="${INK_2}">${textPath(TAGLINE, x + 2, logoY + l.height * scale + 110, 40, 400)}</g>
</svg>`;

writeFileSync(join(root, "public/og.png"), await png(svg));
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
  let about = lines(set.about, width, 30);
  if (about.length > 4) about = [...about.slice(0, 3), `${about[3].replace(/[\s,.;:]*\S*$/, "")}…`];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#fff"/>
  <g transform="translate(${left} 56) scale(${smallW / l.width})">${l.inner}</g>
  <g fill="${INK_2}">${textPath("My values sit closest to", left, 190, 36, 400)}</g>
  <g fill="${INK}">${textPath(name, left - 3, 268, 68, 600)}</g>
  <g fill="${INK_2}">${about.map((t, i) => textPath(t, left, 334 + i * 42, 30, 400)).join("")}</g>
  <rect x="${left}" y="520" width="${width}" height="1" fill="${RULE}"/>
  <g fill="${BLUE}">${textPath("Five questions, then the charities that do most on your values", left, 572, 30, 600)}</g>
</svg>`;
  writeFileSync(join(root, `public/quiz/${set.id}.png`), await png(svg));
  console.log(`public/quiz/${set.id}.png: ${name}`);
}
