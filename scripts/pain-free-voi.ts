// Pain-free time: the value of knowing whether farmed lives are worth living (docs/animal-assumptions-voi.md,
// "Pain-free time"). For each chicken weight (1:1,000; Rethink Priorities' 0.332) and lives that never start at 0% and
// 100%, draws $pain_free_time_good from 0% to 40% good (best 10%) and prints how much better a funder's best 1, 3, 5
// and 10 ranked animal charities get if it were known, and a sweep of the diet-change models. Never site text.
//   npx tsx scripts/pain-free-voi.ts [draws=60]
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { assumptionValues, buildLibrary, headline, ranks, type ResolvedModel } from "../src/engine/model";
const root = join(import.meta.dirname, "..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : []; });
const lib = buildLibrary(walk(join(root, "models")).map(read), read(join(root, "assumptions/default.json")),
  walk(join(root, "facts")).map(read), walk(join(root, "charities")).map(read), read(join(root, "owners.json")));
const draws = Number(process.argv[2] ?? 60);
let seed = 7;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };
const draw = (lo: number, b: number, hi: number) => { const z = Math.max(-2.5, Math.min(2.5, gauss())); return Math.min(1, Math.max(0, b + ((z < 0 ? b - lo : hi - b) / 1.645) * z)); };
const animal = [...lib.models.values()].filter((m) => m.cause === "animal-welfare");
const top = (x: number[], n: number) => x.map((v, i) => [v, i]).sort((p, q) => q[0] - p[0]).slice(0, n).map((p) => p[1]);
for (const chicken of [0.001, 0.332]) for (const nsw of [0, 1]) {
  const base = assumptionValues(lib.assumptions, { chicken_vs_person: chicken, never_started_weight: nsw });
  const models = animal.filter((m) => ranks(lib, m, base));
  // sweep
  const sweep = [0, 0.05, 0.1, 0.2, 0.4].map((p) => { const a = { ...base, pain_free_time_good: p }; return models.map((m) => headline(lib, m, a)); });
  const diet = models.map((m, j) => [m, j] as const).filter(([m]) => m.template === "diet-change");
  if (nsw === 1) for (const [m, j] of diet.slice(0, 6)) console.log(`  sweep ${chicken} ${m.id}: ${sweep.map((r) => r[j].toFixed(4)).join("  ")}`);
  seed = 7;
  const vals = Array.from({ length: draws }, () => { const a = { ...base, pain_free_time_good: draw(0, 0.1, 0.4) }; return models.map((m) => headline(lib, m, a)); });
  const mean = models.map((_, j) => vals.reduce((s, r) => s + r[j], 0) / draws);
  const res = [1, 3, 5, 10].map((n) => {
    const prior = top(mean, n);
    const before = prior.reduce((s, i) => s + mean[i], 0) / n;
    const after = vals.reduce((s, r) => s + top(r, n).reduce((t, i) => t + r[i], 0) / n, 0) / draws;
    const changed = vals.reduce((s, r) => s + top(r, n).filter((i) => !prior.includes(i)).length / n, 0) / draws;
    return `top ${n}: +${(100 * (after - before) / before).toFixed(2)}% (${(100 * changed).toFixed(0)}% changed)`;
  });
  console.log(`chicken ${chicken} never_started ${nsw} (${models.length} ranked): ${res.join("  ")}`);
}
