// Links between the site's own pages, written by hand in write-ups, summaries and explainers
// ("[relief](/doctors-without-borders/...)"), must reach a page the build makes. A charity's main model
// lives at /<charity>, not /<charity>/<model>, and a renamed model leaves its old address behind, so a
// hand-written link breaks silently: the page 404s and search engines see a broken internal link.
// `npm run check` fails on any such link (scripts/check.ts).
import type { Library } from "./model";
import { primaryModel, rankingPlan } from "./ranking";

/** The causes that have at least one idea (a purely theoretical model) with a result: each has an Ideas
 * subpage, /ideas/<cause> (src/pages/ideas/[cause].astro). */
export function ideaCauses(lib: Library): string[] {
  const out = new Set<string>();
  for (const m of lib.models.values()) {
    if (!m.theoretical || m.kind === "template" || !m.output) continue;
    const cause = lib.charities.get(m.charity)?.cause;
    if (cause) out.add(cause);
  }
  return [...out];
}

/** Every path the build makes from the library: charity and model pages with their history pages, and
 * the cause and evaluator hubs and the Ideas subpages (mirrors the getStaticPaths of src/pages). Static pages are passed in. */
export function sitePaths(lib: Library, staticPages: string[]): Set<string> {
  const paths = new Set<string>(["/", ...staticPages]);
  const primary = new Map<string, string | undefined>();
  const primaryId = (charity: string) => {
    if (!primary.has(charity)) primary.set(charity, primaryModel(lib, charity)?.id);
    return primary.get(charity);
  };
  for (const c of lib.charities.values()) {
    if (!primaryId(c.id)) continue;
    paths.add(`/${c.id}`).add(`/${c.id}/history`);
    if (rankingPlan(lib, c.id).length) paths.add(`/causes/${c.cause}`);
  }
  for (const m of lib.models.values()) {
    if (m.kind === "template" || !m.output) continue;
    paths.add(`/evaluators/${m.owner}`);
    if (primaryId(m.charity) === m.id) continue;
    paths.add(`/${m.charity}/${m.id}`).add(`/${m.charity}/${m.id}/history`);
  }
  for (const cause of ideaCauses(lib)) paths.add(`/ideas/${cause}`);
  return paths;
}

/** Site-relative Markdown or HTML links in `text` whose path the build doesn't make. */
export function brokenSiteLinks(text: string, paths: Set<string>): string[] {
  const out: string[] = [];
  for (const m of text.matchAll(/\]\((\/[^)\s]*)\)|href="(\/[^"]*)"/g)) {
    const href = m[1] ?? m[2];
    // Files (/llms.txt, /data/library.json, /models/<id>.json) aren't pages; only page links are checked.
    const path = href.replace(/[?#].*$/, "").replace(/\/+$/, "") || "/";
    if (/\.[a-z0-9]+$/i.test(path) || path.startsWith("/data/") || path.startsWith("/api/")) continue;
    if (!paths.has(path)) out.push(href);
  }
  return out;
}
