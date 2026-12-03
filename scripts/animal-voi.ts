// Which guessed animal numbers matter: a value-of-information pass over the site's animal models
// (docs/animal-assumptions-voi.md says what it found and how to read it). Never site text: the figures
// move whenever models or facts land.
//   npx tsx scripts/animal-voi.ts [--chicken 0.332] [--draws 150] [--json out.json]
// Prints, at the chosen chicken weight (default Rethink Priorities' 0.332, species by Rethink's ranges):
//   1. swings: each shared animal input's one-at-a-time swing (e-folds, ln(high/low) of the headline),
//      summed over the animal models it moves, and the number of models it moves;
//   2. choice value: for a funder picking the best 1, 3, 5 or 10 options, how much better the picks get if a
//      class of shared inputs were known exactly (joint draws, two-piece lognormal with each input's low
//      and high as its 5th and 95th percentiles), and the share of picks that change. Three option sets:
//      ranked animal models, our own ranked builds, and our builds and idea models together;
//   3. animals against global health: the cause portfolios' results as the pain-to-health conversion
//      (daly_per_sad) and the chicken weight move.
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { assumptionValues, buildLibrary, hasRange, headline, modelResult, pickValue, ranks, referencedModels, usedFacts, type ResolvedModel } from "../src/engine/model";
import { sensitivity } from "../src/engine/sensitivity";

const root = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
const flag = (name: string) => { const i = args.indexOf(name); return i === -1 ? undefined : args[i + 1]; };
const chicken = Number(flag("--chicken") ?? 0.332);
const draws = Number(flag("--draws") ?? 150);
const jsonOut = flag("--json");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
});
const lib = buildLibrary(walk(join(root, "models")).map(read), read(join(root, "assumptions/default.json")),
  walk(join(root, "facts")).map(read), walk(join(root, "charities")).map(read), read(join(root, "owners.json")));
const av = assumptionValues(lib.assumptions, { chicken_vs_person: chicken, rp_species_weights: 1 });
const animal = [...lib.models.values()].filter((m) => m.cause === "animal-welfare");
const ranked = animal.filter((m) => ranks(lib, m, av));
const ideas = animal.filter((m) => m.theoretical && m.owner === "charityevals");
const out: Record<string, unknown> = { chicken };

// 1. Swings
const swing = new Map<string, { label: string; kind?: string; sum: number; models: number }>();
for (const m of [...ranked, ...ideas]) {
  for (const s of sensitivity(lib, m, av).swings) {
    if (s.id === "chicken_vs_person") continue;
    const e = swing.get(s.id) ?? { label: s.label, kind: s.kind, sum: 0, models: 0 };
    e.sum += Math.min(Number.isFinite(s.logSwing) ? s.logSwing : 8, 8);
    e.models += 1;
    swing.set(s.id, e);
  }
}
const shared = [...swing.entries()].filter(([id]) => id.startsWith("@") || lib.assumptions.rows.some((a) => a.id === id))
  .sort((a, b) => b[1].sum - a[1].sum);
console.log(`1. Shared inputs by summed swing over ${ranked.length} ranked and ${ideas.length} idea animal models (chicken ${chicken})`);
for (const [id, e] of shared.slice(0, 25)) console.log(`   ${id.padEnd(52)} models ${String(e.models).padStart(2)}  e-folds ${e.sum.toFixed(1).padStart(5)}  ${e.label.slice(0, 60)}`);
out.swings = shared.map(([id, e]) => ({ id, ...e }));

// 2. Choice value of knowing each class of shared inputs
let seed = 7;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };
// Each draw keeps its input's domain: a signed input (a harm such as market leakage) may go negative, a
// share stays within 0 to 1, anything else stays at or above 0.
type Input = { lo: number; b: number; hi: number; domain?: string };
const draw = ({ lo, b, hi, domain }: Input) => {
  const z = Math.max(-2.5, Math.min(2.5, gauss()));
  const v = lo > 0 ? b * Math.exp((Math.log((z < 0 ? b / lo : hi / b)) / 1.645) * z) : b + (((z < 0 ? b - lo : hi - b)) / 1.645) * z;
  return domain === "signed" ? v : domain === "share" ? Math.min(1, Math.max(0, v)) : Math.max(0, v);
};
const classes: [string, (k: string) => boolean][] = [
  ["species welfare ranges", (k) => k.startsWith("@welfare_ranges.")],
  ["suffering per welfare change", (k) => k.startsWith("@sad_factors.sads_per_") && !k.includes("meal")],
  ["diet change: meals replaced, production response", (k) => k.includes("meal") || k.includes("production_response")],
  ["pledge fulfilment", (k) => k.includes("commitment_fulfilment")],
  ["how long a won reform counts", (k) => k === "win_years_counted"],
  ["all of the above", (k) => k.startsWith("@welfare_ranges.") || k.startsWith("@sad_factors.") || k === "win_years_counted"],
];
// Drawn facts are set on the library itself for each draw (and restored after), so models that read
// others live (`#id`, `#cause:x`: the research and meta models) move with the draws too; a fresh
// assumption-values object per draw keeps modelResult's cache from serving last draw's figures.
const animalFacts = new Map<string, Input>();
for (const m of [...animal, ...animal.flatMap((x) => referencedModels(lib, x).filter((t) => t.cause === "animal-welfare"))])
  for (const k of usedFacts(m, lib, "charityevals")) {
    const f = lib.facts.get(k);
    if (f && hasRange(f.value)) animalFacts.set(`@${k}`, { lo: pickValue(f.value, "low"), b: pickValue(f.value, "best"), hi: pickValue(f.value, "high"), domain: f.domain });
  }
const withFacts = <T>(drawn: Record<string, number>, run: () => T): T => {
  const saved = Object.keys(drawn).map((k) => [lib.facts.get(k.slice(1))!, lib.facts.get(k.slice(1))!.value] as const);
  for (const k of Object.keys(drawn)) (lib.facts.get(k.slice(1)) as { value: unknown }).value = drawn[k];
  try { return run(); } finally { for (const [f, v] of saved) (f as { value: unknown }).value = v; }
};
const choice = (label: string, models: ResolvedModel[]) => {
  const inputs = new Map(animalFacts);
  const w = lib.assumptions.rows.find((a) => a.id === "win_years_counted")!;
  inputs.set("win_years_counted", { lo: pickValue(w.value, "low"), b: av.win_years_counted, hi: pickValue(w.value, "high") });
  console.log(`\n2. Choice value, ${label} (${models.length} options): value gained by the best n picks if the class were known, share of picks changed`);
  const rows: unknown[] = [];
  for (const [name, sel] of classes) {
    const keys = [...inputs.keys()].filter(sel);
    seed = 7;
    const vals = Array.from({ length: draws }, () => {
      const ins: Record<string, number> = {};
      const a = { ...av };
      for (const k of keys) (k.startsWith("@") ? ins : a)[k] = draw(inputs.get(k)!);
      return withFacts(ins, () => models.map((m) => headline(lib, m, a)));
    });
    const mean = models.map((_, j) => vals.reduce((s, r) => s + r[j], 0) / draws);
    const top = (x: number[], n: number) => x.map((v, i) => [v, i]).sort((p, q) => q[0] - p[0]).slice(0, n).map((p) => p[1]);
    const res = [1, 3, 5, 10].map((n) => {
      const prior = top(mean, n);
      const before = prior.reduce((s, i) => s + mean[i], 0) / n;
      const after = vals.reduce((s, r) => s + top(r, n).reduce((t, i) => t + r[i], 0) / n, 0) / draws;
      const changed = vals.reduce((s, r) => s + top(r, n).filter((i) => !prior.includes(i)).length / n, 0) / draws;
      return { n, gain: (after - before) / before, changed };
    });
    console.log(`   ${name.padEnd(50)} ${String(keys.length).padStart(2)} inputs  ` + res.map((r) => `top ${r.n}: +${(100 * r.gain).toFixed(1)}%, ${(100 * r.changed).toFixed(0)}% changed`).join("   "));
    rows.push({ class: name, inputs: keys.length, res });
  }
  return rows;
};
out.choice = {
  ranked: choice("ranked animal models", ranked),
  ours: choice("our own ranked builds", ranked.filter((m) => m.owner === "charityevals")),
  buildsAndIdeas: choice("our builds and idea models", animal.filter((m) => m.owner === "charityevals")),
};

// 3. Animals against global health
console.log("\n3. Cause portfolios (years of healthy life per $1,000)");
const portfolios = (o: Record<string, number>) => {
  const a = assumptionValues(lib.assumptions, { chicken_vs_person: chicken, rp_species_weights: 1, ...o });
  const per = a.uov_per_daly / 1000;
  return { gh: modelResult(lib, "cause:global-health", a) / per, aw: modelResult(lib, "cause:animal-welfare", a) / per };
};
const cross: unknown[] = [];
for (const h of [10, 24, 40, 60, 107, 240]) {
  const p = portfolios({ daly_per_sad: h / 8766 });
  console.log(`   a day of disabling pain = ${String(h).padStart(3)} healthy hours: global health ${p.gh.toFixed(2)}, animal welfare ${p.aw.toFixed(2)}`);
  cross.push({ hours: h, ...p });
}
out.cross = cross;
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(out, null, 1));
