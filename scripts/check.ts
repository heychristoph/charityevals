// Validates every model and prints each bottom line in years of healthy life per $1,000. Fails on schema errors, broken formulas,
// or a row that no longer reproduces the value its source reports (`expected`).
//   npm run check            all models
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { buildLibrary, assumptionValues, compute, comparable, isIdeaCharity } from "../src/engine/model";
import { checkModel } from "../src/engine/check-model";
import { attributionErrors } from "../src/engine/attribution";
import { checkCharityStory, checkStory, storyValueSets } from "../src/engine/story";
import { coverageProblems, primaryModel, rankingPlan } from "../src/engine/ranking";
import { sensitivity } from "../src/engine/sensitivity";
import { judgmentShare, modelFlags, modelRange } from "../src/engine/figures";
import { comparisonFindings, namesFor } from "../src/engine/lint";
import { checkProseNumbers } from "../src/engine/prose-numbers";
import { brokenSiteLinks, sitePaths } from "../src/engine/site-links";
import { ageInDays, loadGiving, RECHECK_DAYS } from "../src/lib/giving";

const root = join(import.meta.dirname, "..");

function jsonFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? jsonFiles(p) : f.endsWith(".json") ? [p] : [];
  });
}

const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const lib = buildLibrary(
  jsonFiles(join(root, "models")).map(read),
  read(join(root, "assumptions/default.json")),
  jsonFiles(join(root, "facts")).map(read),
  jsonFiles(join(root, "charities")).map(read),
  read(join(root, "owners.json")),
);
const errors = [...lib.errors];
const av = assumptionValues(lib.assumptions);
const only = process.argv[2];

const fmt = (x: number) => (Math.abs(x) >= 1000 || Math.abs(x) < 0.01 ? x.toExponential(3) : x.toFixed(3));
const years = (x: number) => (Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 1 ? x.toFixed(1) : x.toPrecision(2));

// Every ranked figure's coverage can be checked and every ranked import says what of its line it models
// (docs/normalization.md 2.17).
errors.push(...coverageProblems(lib));

const storyAt = storyValueSets(lib);
// A charity's own sentence (docs/story.md) reads live numbers from its programmes' models.
for (const c of lib.charities.values()) {
  if (c.story) errors.push(...new Set(storyAt.flatMap((set) => checkCharityStory(lib, c.id, set)).map((e) => `story: ${e}`)));
  else if (rankingPlan(lib, c.id).some((e) => e.parts.length > 1 && e.parts.every((p) => p.weight! > 0)))
    errors.push(`${c.id}: several programmes split its money, so its page needs a sentence (docs/story.md; npx tsx scripts/story.ts --charity ${c.id})`);
}
for (const m of lib.models.values()) {
  if (only && m.id !== only) continue;
  const vals = compute(lib, m, av);
  const { errors: own, matched } = checkModel(lib, m, (id) => existsSync(join(root, "writeups", `${id}.md`)), av);
  errors.push(...own);
  // Credit only where it is due (an evaluator's label only on an import of its own estimate), and every idea a
  // short name on the Ideas page (src/engine/attribution.ts).
  errors.push(...attributionErrors(lib, m));
  // A story's steps chain to the model's own result, at the defaults and at other values (src/engine/story.ts).
  // Every model leads its page with a story (docs/story.md); variants inherit their parent's.
  if (!m.story && m.output) errors.push(`${m.id}: no story (docs/story.md; npx tsx scripts/story.ts ${m.id})`);
  else for (const set of storyAt) errors.push(...checkStory(lib, m, set).map((e) => `story: ${e}`));
  if (!m.output) { console.log(`${m.id}: template, ${matched} expected values reproduced`); continue; }
  const s = sensitivity(lib, m, av);
  const se = sensitivity(lib, m, av, "evaluator");
  if (!comparable(lib, m)) {
    console.log(`${m.id.padEnd(22)} ${fmt(vals[m.output.row])} ${m.output.unit}/$  [${fmt(s.jointLow)} – ${fmt(s.jointHigh)}]  not ranked (no exchange rate)  ${matched} expected values reproduced`);
    continue;
  }
  console.log(
    `${m.id.padEnd(22)} ${fmt(vals[m.output.row])} ${m.output.unit}/$  ` +
      `evaluator ${years(se.central)}  ` +
      `${years(s.central)} years/$1k ` +
      `[${years(s.jointLow)} – ${years(s.jointHigh)}]  ` +
      `${matched} expected values reproduced`,
  );
  if (only) {
    for (const sw of s.swings)
      console.log(`  ${sw.label.slice(0, 60).padEnd(60)} ${years(sw.atLow).padStart(8)} – ${years(sw.atHigh)}`);
    for (const f of modelFlags(lib, m, modelRange(lib, m, s.central, av), { judgment: judgmentShare(lib, m, av), points: s.pointInputs.length })) console.log(`  [${f.level}] ${f.text}`);
  }
}

// Site text never compares with other charities, a cause's median or average, or peers (src/engine/lint.ts):
// every model's summary (charityevals' own are linted above), every write-up and every charity's summary.
if (!only) {
  const say = (where: string, text: string, charity?: string) => {
    for (const f of comparisonFindings(where, text, namesFor(lib, charity))) errors.push(`${f.message}: ${f.fix}`);
  };
  for (const m of lib.models.values()) if (m.owner !== "charityevals" || m.kind === "template") say(`${m.id} summary`, m.summary ?? "", m.charity);
  for (const f of readdirSync(join(root, "writeups")).filter((f) => f.endsWith(".md"))) {
    const id = f.replace(/\.md$/, "");
    // A write-up is filed under a model id; a hidden model's charity is the longest charity id it starts with.
    const charity = lib.models.get(id)?.charity ?? [...lib.charities.keys()].filter((c) => id === c || id.startsWith(`${c}-`)).sort((a, b) => b.length - a.length)[0];
    say(`writeups/${f}`, readFileSync(join(root, "writeups", f), "utf8"), charity);
  }
  for (const c of lib.charities.values()) say(`charities/${c.id}.json summary`, c.summary ?? "", c.id);
}

// Hand-written links to the site's own pages must reach a page the build makes (src/engine/site-links.ts):
// a charity's main model is at /<charity>, every other model at /<charity>/<model>.
if (!only) {
  const pages = (dir: string, base = ""): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) return f.startsWith("[") ? [] : pages(p, `${base}/${f}`);
      if (!f.endsWith(".astro") || f.startsWith("[") || f === "404.astro") return [];
      return [f === "index.astro" ? base || "/" : `${base}/${f.replace(/\.astro$/, "")}`];
    });
  const paths = sitePaths(lib, pages(join(root, "src/pages")));
  const say = (where: string, text: string) => {
    for (const href of brokenSiteLinks(text, paths)) errors.push(`${where}: link to ${href}, which is not a page on the site (a charity's main model is at /<charity>)`);
  };
  for (const f of readdirSync(join(root, "writeups")).filter((f) => f.endsWith(".md"))) say(`writeups/${f}`, readFileSync(join(root, "writeups", f), "utf8"));
  for (const f of [...jsonFiles(join(root, "models")), ...jsonFiles(join(root, "charities")), join(root, "owners.json")])
    say(f.slice(root.length + 1), readFileSync(f, "utf8"));
  // Every model page has words of its own (or its parent's): without them it repeats the charity's heading
  // over an empty write-up (docs/seo-audit-2026-12.md).
  const missing = [...lib.models.values()].filter((m) => m.kind !== "template" && m.output && primaryModel(lib, m.charity)?.id !== m.id
    && !m.chain.some((id) => existsSync(join(root, "writeups", `${id}.md`))));
  if (missing.length) errors.push(`${missing.length} model page(s) without a write-up (${missing.slice(0, 3).map((m) => m.id).join(", ")}${missing.length > 3 ? ", …" : ""}): npx tsx scripts/subpage-writeups.ts`);
}

// Numbers in prose come from the model (docs/prose-numbers.md): a placeholder must name something, and a
// write-up never types the headline, which would go stale the next time the model changes.
for (const m of lib.models.values()) {
  if (only && m.id !== only) continue;
  for (const f of checkProseNumbers(m.id)) if (f.severity === "high") errors.push(`${m.id} ${f.field}: ${f.message}`);
}

// Where gifts are tax-deductible (giving/, docs/giving.md): every route names a known charity and
// intermediary, real country codes and a source; every charity that isn't an idea has its own file (its
// registered entities checked), and files not re-checked within a year are listed (scripts/giving-links.ts).
{
  const dir = (d: string) => (existsSync(join(root, d)) ? jsonFiles(join(root, d)).map(read) : []);
  const giving = loadGiving(
    read(join(root, "giving/intermediaries.json")),
    dir("giving/charities"),
    new Set(lib.charities.keys()),
    new Map([...lib.charities.values()].map((c) => [c.id, c.name])),
    dir("giving/lists"),
  );
  errors.push(...giving.errors);
  for (const c of lib.charities.values()) {
    if (isIdeaCharity(lib, c.id)) continue;
    if (!giving.files.has(c.id))
      errors.push(`${c.id}: no giving/charities/${c.id}.json: check where a gift to it is tax-deductible (docs/giving.md, .claude/skills/giving-routes)`);
    else {
      const g = giving.byCharity.get(c.id)!;
      if (!g.ways.length && !g.none) errors.push(`giving/charities/${c.id}.json: no route and no \`none\` saying why`);
    }
  }
  const today = new Date().toISOString().slice(0, 10);
  const stale = [
    ...dir("giving/charities").map((f) => ({ file: `giving/charities/${f.charity}.json`, checked: f.checked as string })),
    ...dir("giving/lists").map((f) => ({ file: `giving/lists/${f.intermediary}.json`, checked: f.checked as string })),
  ].filter((f) => ageInDays(f.checked, today) > RECHECK_DAYS);
  if (stale.length) console.warn(`\n${stale.length} giving file(s) not checked for over ${RECHECK_DAYS} days (npx tsx scripts/giving-links.ts --stale):\n` + stale.map((f) => `  ! ${f.file} (${f.checked})`).join("\n"));
}

// Logos (scripts/fetch-logos.ts, generated/logos.json): every charity that isn't an idea, and every
// evaluator with a website, shows its own logo. Without one its rankings row and page fall back to
// initials, which is how 35 charities added between 2026-11-18 and 2026-12-03 went out (docs/logos.md).
{
  const logos = read(join(root, "generated/logos.json")) as Record<string, { file: string }>;
  const hint = (id: string) => `npx tsx scripts/fetch-logos.ts --only ${id}, or --source ${id}=<logo url> when its site blocks the fetch`;
  const missing = (id: string) => !logos[id] || !existsSync(join(root, "public", logos[id].file));
  for (const c of lib.charities.values()) {
    if (isIdeaCharity(lib, c.id)) continue;
    if (missing(c.id)) errors.push(`${c.id}: no logo in generated/logos.json (${hint(c.id)})`);
  }
  for (const o of read(join(root, "owners.json")) as { id: string; url?: string }[])
    if (o.url && missing(`owner-${o.id}`)) errors.push(`owners.json ${o.id}: no logo (${hint(`owner-${o.id}`)})`);
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.map((e) => `  ✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log("\n✓ all models valid");
