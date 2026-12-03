// Checks the built site for what search engines trip over, so a pull request that breaks it fails in CI
// instead of in a later audit (docs/seo-audit.md). Reads dist/ only; no network.
//   Fails on: an internal link to a page the build doesn't make (and _redirects doesn't send on), a sitemap
//   URL that doesn't exist or is noindex, an indexable page without a title, description, canonical or
//   exactly one <h1>, and two indexable pages with the same title.
//   Warns on: shared descriptions, and a JavaScript chunk over 3 MB (every page that hydrates loads it).
// Usage: tsx scripts/seo-check.ts [dist]. With SKIP_HISTORY (CI) the history pages aren't built, so links
// to them aren't checked.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2] ?? "dist";
const SITE = "https://charityevals.org";
const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
const all = files(root);
const pages = all.filter((f) => f.endsWith(".html"));
const pathOf = (f: string) => {
  const p = `/${relative(root, f)}`.replace(/\.html$/, "").replace(/\/index$/, "/");
  return p.length > 1 ? p.replace(/\/$/, "") : "/";
};
const built = new Set(pages.map(pathOf));
const assets = new Set(all.map((f) => `/${relative(root, f)}`));
// _redirects sources (exact paths and "/prefix/*" splats).
const redirects = existsSync(join(root, "_redirects"))
  ? readFileSync(join(root, "_redirects"), "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => l.split(/\s+/)[0])
  : [];
const redirected = (p: string) => redirects.some((r) => (r.endsWith("/*") ? p.startsWith(r.slice(0, -1)) : r === p));
// Paths served by the Worker, not the build (wrangler.jsonc run_worker_first).
const worker = (p: string) => /^\/(api\/|mcp\/?$|data\/library\.json$)/.test(p);
const skipHistory = !!process.env.SKIP_HISTORY;

const errors: string[] = [];
const warnings: string[] = [];
const titles = new Map<string, string[]>();
const descriptions = new Map<string, string[]>();
const noindex = new Set<string>();
const broken = new Map<string, Set<string>>();

const attr = (html: string, re: RegExp) => html.match(re)?.[1];
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

for (const f of pages) {
  const html = readFileSync(f, "utf8");
  const path = pathOf(f);
  const robots = attr(html, /<meta name="robots" content="([^"]*)"/) ?? "";
  const refresh = /<meta http-equiv="refresh"/.test(html);
  if (/noindex/.test(robots)) noindex.add(path);

  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    let h = decode(href);
    if (h.startsWith(SITE)) h = h.slice(SITE.length) || "/";
    if (!h.startsWith("/") || h.startsWith("//")) continue;
    const p = (h.replace(/[?#].*$/, "").replace(/\/+$/, "") || "/");
    if (worker(p) || assets.has(p) || built.has(p) || redirected(p)) continue;
    if (skipHistory && p.endsWith("/history")) continue;
    if (!broken.has(p)) broken.set(p, new Set());
    broken.get(p)!.add(path);
  }

  if (/noindex/.test(robots) || refresh || path === "/404") continue;
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const description = attr(html, /<meta name="description" content="([^"]*)"/);
  const h1s = html.match(/<h1\b/g)?.length ?? 0;
  if (!title) errors.push(`${path}: no <title>`);
  else titles.set(decode(title), [...(titles.get(decode(title)) ?? []), path]);
  if (!description) errors.push(`${path}: no meta description`);
  else descriptions.set(description, [...(descriptions.get(description) ?? []), path]);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${path}: no canonical link`);
  if (h1s !== 1) errors.push(`${path}: ${h1s} <h1> elements (one per page)`);
}

for (const [p, from] of broken) {
  const list = [...from];
  errors.push(`link to ${p}, which the build doesn't make, from ${list.slice(0, 3).join(", ")}${list.length > 3 ? ` and ${list.length - 3} more` : ""}`);
}
for (const [t, ps] of titles) if (ps.length > 1) errors.push(`${ps.length} pages share the title "${t}": ${ps.slice(0, 4).join(", ")}`);
for (const [d, ps] of descriptions) if (ps.length > 1) warnings.push(`${ps.length} pages share a description ("${d.slice(0, 60)}…"): ${ps.slice(0, 4).join(", ")}`);

for (const sm of all.filter((f) => /sitemap-\d+\.xml$/.test(f))) {
  for (const [, loc] of readFileSync(sm, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const p = loc.replace(SITE, "").replace(/\/+$/, "") || "/";
    if (!built.has(p)) errors.push(`sitemap lists ${p}, which the build doesn't make`);
    else if (noindex.has(p)) errors.push(`sitemap lists ${p}, which is noindex: leave it out of the sitemap (astro.config.mjs) or index it`);
  }
}

for (const f of all.filter((f) => f.endsWith(".js") && f.includes("_astro"))) {
  const size = statSync(f).size;
  if (size > 3 * 1024 * 1024) warnings.push(`${relative(root, f)} is ${(size / 1024 / 1024).toFixed(1)} MB of JavaScript; pages that load it are slow to respond on phones`);
}

for (const w of warnings) console.log(`::warning::${w}`);
if (errors.length) {
  for (const e of errors) console.log(`::error::${e}`);
  console.error(`\nseo-check: ${errors.length} problem(s) in ${pages.length} pages`);
  process.exit(1);
}
console.log(`seo-check: ${pages.length} pages, no broken internal links, sitemap clean, every indexable page titled and described`);
