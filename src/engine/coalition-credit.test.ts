// Shared credit (docs/normalization.md 2.24, "Shared credit"): groups that claim the same outcome read one split
// of it (facts/coalition_credit.json), so the shares credited to one outcome add to at most 100%, and every
// model that credits a pool reads its own group's row, never another group's or a typed share.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "../..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
});

const POOLS = ["brazil_school_meals", "us_institutional_meals", "tesco_shrimp_stunning", "us_cage_free_pledges", "england_cage_ban", "us_advanced_nuclear_changes", "eu_nature_restoration_law"];
// The group each model's rows must read: model id -> pool -> the group's key. An import with no share row of its
// own reads it in our view only (`published` 1 keeps the evaluator's view as published).
const READERS: Record<string, Record<string, string>> = {
  "sociedade-vegetariana-brasileira": { brazil_school_meals: "svb" },
  "sinergia-animal": { brazil_school_meals: "sinergia" },
  "mercy-for-animals-charityevals-plant-based": { brazil_school_meals: "mercy_for_animals" },
  "humane-society-of-the-united-states-charityevals-plant-based": { brazil_school_meals: "humane_world", us_institutional_meals: "humane_world" },
  "greener-by-default": { us_institutional_meals: "greener_by_default" },
  "mercy-for-animals-charityevals": { tesco_shrimp_stunning: "mercy_for_animals", us_cage_free_pledges: "mercy_for_animals" },
  "aquatic-life-institute": { tesco_shrimp_stunning: "aquatic_life_institute" },
  "shrimp-welfare-project": { tesco_shrimp_stunning: "shrimp_welfare_project" },
  "humane-society-of-the-united-states-charityevals-farm-animals": { us_cage_free_pledges: "humane_world" },
  "the-humane-league": { us_cage_free_pledges: "the_humane_league" },
  "the-humane-league-charityevals-corporate-campaigns": { us_cage_free_pledges: "the_humane_league" },
  "the-humane-league-charityevals-other-programmes": { us_cage_free_pledges: "the_humane_league" },
  "the-humane-league-charityevals-owa-grants": { england_cage_ban: "the_humane_league" },
  "compassion-in-world-farming-charityevals-policy": { england_cage_ban: "compassion_in_world_farming" },
  "animal-equality-charityevals": { us_cage_free_pledges: "animal_equality" },
  "animal-equality-charityevals-policy": { england_cage_ban: "animal_equality" },
  "clean-air-task-force-charityevals": { us_advanced_nuclear_changes: "clean_air_task_force" },
  "good-energy-collective-charityevals": { us_advanced_nuclear_changes: "good_energy_collective" },
  "birdlife-international-charityevals": { eu_nature_restoration_law: "birdlife_network" },
  "wetlands-international-charityevals": { eu_nature_restoration_law: "wetlands_international" },
};

const facts = read(join(root, "facts/coalition_credit.json")).rows as { id: string; value: { low: number; best: number; high: number } }[];
const pool = (p: string) => facts.filter((f) => f.id.startsWith(`${p}_`));

describe("shared credit among groups (facts/coalition_credit.json)", () => {
  it("every row belongs to one known pool", () => {
    for (const f of facts) expect(POOLS.filter((p) => f.id.startsWith(`${p}_`)), f.id).toHaveLength(1);
  });

  it("each pool's shares add to at most 100% (best, and low)", () => {
    for (const p of POOLS) {
      const rows = pool(p);
      expect(rows.length, p).toBeGreaterThan(1);
      expect(rows.reduce((s, f) => s + f.value.best, 0), `${p} best`).toBeLessThanOrEqual(1 + 1e-9);
      expect(rows.reduce((s, f) => s + f.value.low, 0), `${p} low`).toBeLessThanOrEqual(1 + 1e-9);
    }
  });

  it("every model that reads a pool reads its own group's row, and only that", () => {
    const seen = new Set<string>();
    for (const file of walk(join(root, "models"))) {
      const text = readFileSync(file, "utf8");
      const refs = [...text.matchAll(/@coalition_credit\.([a-z_]+)/g)].map((m) => m[1]);
      if (!refs.length) continue;
      const id = read(file).id as string;
      seen.add(id);
      const want = READERS[id];
      expect(want, `${id} reads @coalition_credit but isn't in READERS`).toBeDefined();
      const wantIds = Object.entries(want).map(([p, g]) => `${p}_${g}`).sort();
      expect([...new Set(refs)].sort(), id).toEqual(wantIds);
      for (const r of refs) expect(facts.map((f) => f.id), `${id} reads @coalition_credit.${r}`).toContain(r);
    }
    expect([...seen].sort()).toEqual(Object.keys(READERS).sort());
  });
});
