// The share image (public/og.png, 1200×630): the logo and the tagline on white. Built by `npm run build` (npm run og on its own).
// Drawn by src/lib/card-image.ts, which also draws each charity's card and social preview (/card/<id>.png).
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { INK_2, logo, png, textPath } from "../src/lib/card-image";

const TAGLINE = "Adjustable charity cost-effectiveness models, by AI";

const W = 1200;
const H = 630;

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

writeFileSync(join(import.meta.dirname, "../public/og.png"), await png(svg));
console.log(`public/og.png: "${TAGLINE}"`);
