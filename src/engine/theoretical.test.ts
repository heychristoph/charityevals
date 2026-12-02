// Purely theoretical models: Ambitious Impact's estimates of an idea, written before the charity existed, are
// all shown on the Ideas page (owner, 2026-12-01; until then only while the charity ran the modelled programme
// and no model of its actual work existed), never ranked, never a charity's main model while a model of its
// actual work exists, and the site flags them wherever they appear.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { assumptionValues, buildLibrary, headline, isIdeaCharity, modelsOf, ranks } from "./model";
import { THEORETICAL_TEXT } from "./sensitivity";
import { modelFlags, modelRange } from "./figures";
import { primaryModel } from "./ranking";

const root = join(import.meta.dirname, "../..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
});
const lib = buildLibrary(walk(join(root, "models")).map(read), read(join(root, "assumptions/default.json")),
  walk(join(root, "facts")).map(read), walk(join(root, "charities")).map(read), read(join(root, "owners.json")));
const aim = [...lib.models.values()].filter((m) => m.owner === "ambitious-impact");

describe("purely theoretical models", () => {
  it("every Ambitious Impact model is marked theoretical, with the evidence that the charity runs the programme, or is an idea of its own", () => {
    expect(aim.length).toBeGreaterThan(0);
    for (const m of aim) {
      expect(m.theoretical, m.id).toBeDefined();
      expect(m.theoretical!.url, m.id).toMatch(/^https:\/\//);
      // An idea no charity took up has a charity record of its own and no `runs` (docs/normalization.md,
      // "Decided 2026-10-31", item 1); one a charity took up says what that charity does today.
      if (m.theoretical!.runs === undefined) expect(isIdeaCharity(lib, m.charity), m.id).toBe(true);
      else expect(m.theoretical!.runs.length, m.id).toBeGreaterThan(20);
    }
  });

  it("a theoretical model is never its charity's main model while a model of its actual work exists", () => {
    let both = 0;
    for (const m of [...lib.models.values()].filter((x) => x.theoretical)) {
      if (!modelsOf(lib, m.charity).some((x) => !x.theoretical)) continue;
      both++;
      expect(primaryModel(lib, m.charity)?.theoretical, m.id).toBeUndefined();
    }
    expect(both).toBeGreaterThan(0);
  });

  it("its first caveat says it is purely theoretical; other models don't carry it", () => {
    const av = assumptionValues(lib.assumptions);
    const m = aim[0];
    const f = modelFlags(lib, m, modelRange(lib, m, headline(lib, m, av), av));
    expect(f[0]).toEqual({ level: "warn", short: "purely theoretical", text: THEORETICAL_TEXT });
    const other = lib.models.get(lib.assumptions.common.benchmark)!;
    expect(modelFlags(lib, other, modelRange(lib, other, headline(lib, other, av), av)).some((x) => x.short === "purely theoretical")).toBe(false);
  });

  it("the inventory lists every Ambitious Impact entry as imported (and theoretical) or not shown or imported, with a reason", () => {
    const inv = read(join(root, "inventory/ambitious-impact-models.json")) as { status: string; model_id?: string; theoretical?: string }[];
    for (const e of inv.filter((x) => x.model_id)) {
      if (lib.models.has(e.model_id!)) expect(e.status.startsWith("imported") && !!e.theoretical, e.model_id).toBe(true);
      else expect(e.status, e.model_id).toMatch(/^not (shown|imported): .{20,}/);
    }
  });
});

describe("charityevals' idea models (build-idea-cea)", () => {
  const ideas = [...lib.models.values()].filter((m) => m.owner === "charityevals" && m.theoretical);
  const av = assumptionValues(lib.assumptions);

  it("are ideas no charity runs yet: no `runs`, the idea's own write-up linked, never ranked, flagged first", () => {
    expect(ideas.length).toBeGreaterThan(0);
    for (const m of ideas) {
      expect(m.theoretical!.runs, m.id).toBeUndefined();
      expect(m.theoretical!.url, m.id).toMatch(/^https:\/\//);
      expect(m.estimate_basis, m.id).toBe("marginal");
      expect(ranks(lib, m, av), m.id).toBe(false);
      const f = modelFlags(lib, m, modelRange(lib, m, headline(lib, m, av), av));
      expect(f[0]?.short, m.id).toBe("purely theoretical");
    }
  });

  it("each has a charity record of its own that no other owner models, but for the incubator's own estimate of the idea", () => {
    for (const m of ideas) {
      expect(lib.charities.has(m.charity), m.id).toBe(true);
      // Ambitious Impact's idea report (theoretical, no `runs`) shares the idea's record: the Ideas page shows both.
      const others = modelsOf(lib, m.charity).filter((x) => x.id !== m.id);
      expect(others.filter((x) => !(x.owner === "ambitious-impact" && x.theoretical && !x.theoretical.runs)).map((x) => x.id), m.id).toEqual([]);
      expect(modelsOf(lib, m.charity).filter((x) => x.owner === "charityevals").map((x) => x.id), m.id).toEqual([m.id]);
      expect(isIdeaCharity(lib, m.charity), m.id).toBe(true);
    }
    // A charity that runs an idea (an Ambitious Impact estimate with `runs`) is no idea: it stays in the lists.
    for (const m of aim.filter((x) => x.theoretical?.runs)) expect(isIdeaCharity(lib, m.charity), m.id).toBe(false);
  });
});
