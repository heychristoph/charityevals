// Checks that every link in giving/ still loads: each route's page to give on and its source, each
// intermediary's page and source, each list's source (docs/giving.md). Run weekly by
// .github/workflows/giving-links.yml, which opens an issue when a link breaks.
//   npx tsx scripts/giving-links.ts               every link
//   npx tsx scripts/giving-links.ts --stale       only files not checked within RECHECK_DAYS
//   npx tsx scripts/giving-links.ts --charity amf only one charity's file (and the lists naming it)
//   npx tsx scripts/giving-links.ts --report out.md   also write a Markdown report
// Exits 1 when a link is broken (404, 410, 5xx, no such host, timeout). A site that turns automated
// requests away (401, 403, 429) is listed as blocked, not broken: check those by hand.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ageInDays, RECHECK_DAYS } from "../src/lib/giving";

const root = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const value = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const dir = (d: string) => (existsSync(join(root, d)) ? readdirSync(join(root, d)).filter((f) => f.endsWith(".json")).map((f) => ({ file: `${d}/${f}`, data: read(join(root, d, f)) })) : []);

const today = new Date().toISOString().slice(0, 10);
const onlyCharity = value("--charity");
const stale = flag("--stale");

/** Every link, with the files that use it. */
const links = new Map<string, Set<string>>();
const use = (url: string | undefined, where: string) => {
  if (!url) return;
  if (!links.has(url)) links.set(url, new Set());
  links.get(url)!.add(where);
};
const due = (checked: string) => !stale || ageInDays(checked, today) > RECHECK_DAYS;

for (const { file, data } of dir("giving/charities")) {
  if (onlyCharity && data.charity !== onlyCharity) continue;
  if (!due(data.checked)) continue;
  for (const r of data.routes) {
    use(r.url, file);
    use(r.source, file);
  }
}
for (const { file, data } of dir("giving/lists")) {
  if (!due(data.checked)) continue;
  const entries = Object.entries(data.charities as Record<string, unknown>).filter(([c]) => !onlyCharity || c === onlyCharity);
  if (onlyCharity && !entries.length) continue;
  use(data.source, file);
  for (const [c, e] of entries)
    for (const x of [e].flat() as { url: string; source?: string }[]) {
      use(x.url, `${file} ${c}`);
      use(x.source, `${file} ${c}`);
    }
}
if (!onlyCharity && !stale)
  for (const [id, i] of Object.entries(read(join(root, "giving/intermediaries.json")) as Record<string, { url: string; source: string }>)) {
    use(i.url, `giving/intermediaries.json ${id}`);
    use(i.source, `giving/intermediaries.json ${id}`);
  }

type Result = { url: string; status: number | string; kind: "ok" | "blocked" | "broken" };
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";

async function check(url: string, tries = 2): Promise<Result> {
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*" }, signal: AbortSignal.timeout(30_000) });
    await res.body?.cancel();
    const s = res.status;
    if (s < 400) return { url, status: s, kind: "ok" };
    if (s === 401 || s === 403 || s === 429 || s === 999) return { url, status: s, kind: "blocked" };
    if (s >= 500 && tries > 1) return check(url, tries - 1);
    return { url, status: s, kind: "broken" };
  } catch (e) {
    if (tries > 1) return check(url, tries - 1);
    return { url, status: (e as Error).cause ? String((e as { cause: { code?: string } }).cause.code ?? (e as Error).message) : (e as Error).message, kind: "broken" };
  }
}

const urls = [...links.keys()];
const results: Result[] = [];
let next = 0;
await Promise.all(
  Array.from({ length: 12 }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      results.push(await check(url));
    }
  }),
);

const of = (kind: Result["kind"]) => results.filter((r) => r.kind === kind).sort((a, b) => a.url.localeCompare(b.url));
const line = (r: Result) => `- ${r.status} ${r.url}\n  used in: ${[...links.get(r.url)!].join(", ")}`;
const broken = of("broken");
const blocked = of("blocked");
const report = [
  `# Giving links, ${today}`,
  ``,
  `${results.length} links checked: ${of("ok").length} load, ${broken.length} broken, ${blocked.length} turn automated requests away.`,
  ...(broken.length ? [``, `## Broken`, ``, ...broken.map(line)] : []),
  ...(blocked.length ? [``, `## Blocked (check by hand)`, ``, ...blocked.map(line)] : []),
].join("\n");
console.log(report);
const out = value("--report");
if (out) writeFileSync(out, report + "\n");
process.exit(broken.length ? 1 : 0);
