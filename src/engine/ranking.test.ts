// Which models rank a charity (C1, C1b, C2 in docs/review-backlog.md): one figure per evaluator, from
// each program's newest real estimate, never a skeleton, VOI or breakeven sheet.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { assumptionValues, buildLibrary, headline, modelsOf } from "./model";
import { charityFigure, unanalysedMedian } from "./figures";
import { combine, combineLocations, coverage, coverageChip, coverageFlag, coverageProblems, declaredLocations, isSideSheet, locationsOf, locationWeights, newestFirst, primaryModel, programOf, rankingPlan } from "./ranking";
import type { ResolvedModel } from "./model";

const root = join(import.meta.dirname, "../..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
});
const lib = buildLibrary(walk(join(root, "models")).map(read), read(join(root, "assumptions/default.json")),
  walk(join(root, "facts")).map(read), walk(join(root, "charities")).map(read), read(join(root, "owners.json")));
const ids = (charity: string) => rankingPlan(lib, charity).flatMap((e) => e.parts.map((p) => p.model.id));

describe("ranking plan", () => {
  it("never ranks a skeleton, VOI, breakeven, threshold, optionality or upper-bound sheet", () => {
    for (const id of ["centre-for-pesticide-suicide-prevention-cpsp-skeleton", "vital-strategies-botec-breakeven",
      "clinton-health-access-initiative-chai-msupply-voi-2025", "dimagi-optionality-mother-baby-wellness",
      "path-threshold-accelerator-malaria-vaccines", "fika-bridges-to-prosperity-value-information",
      "versus-arthritis-sogive-upper-bound", "motor-neurone-disease-association-sogive-upper-bound"])
      expect(isSideSheet(lib.models.get(id)!)).toBe(true);
    for (const id of ["against-malaria-foundation", "vital-strategies-model", "evidence-action-deworm-world-2024-renewal",
      "rice-institute-kmc-with-r-i-c-e-in-uttar-pradesh-2023"])
      expect(isSideSheet(lib.models.get(id)!)).toBe(false);
    // Value-of-information sheets whose title doesn't say so are found by their rows.
    for (const id of ["raising-the-village-2024", "idinsight-model"]) expect(isSideSheet(lib.models.get(id)!)).toBe(true);
    expect(ids("vital-strategies")).toEqual(["vital-strategies-model"]);
    expect(rankingPlan(lib, "centre-for-pesticide-suicide-prevention")).toEqual([]);
    expect(rankingPlan(lib, "versus-arthritis")).toEqual([]);
  });

  it("gives each evaluator one entry, and each program its newest model", () => {
    expect(rankingPlan(lib, "against-malaria-foundation").map((e) => e.owner)).toEqual(["givewell", "hli", "the-life-you-can-save"]);
    // GiveWell's four programs, SoGive's deworming model as SoGive's own entry, and The Life You Can Save's three.
    expect(ids("evidence-action").sort()).toEqual([
      "evidence-action-deworm-the-world-sogive-2022",
      "evidence-action-deworm-world-2024-renewal",
      "evidence-action-ifa-in-bihar-uttar-pradesh-july-2024",
      "evidence-action-in-line-chlorination-india-2023",
      "evidence-action-syphilis-screening-treatment-in",
      "evidence-action-tlycs-dispensers-for-safe-water",
      "evidence-action-tlycs-iron-folic-acid-india",
      "evidence-action-tlycs-syphilis-free-start-liberia",
      "evidence-action-water-quality-nov-2022",
    ]);
    expect(ids("new-incentives")).toEqual(["new-incentives", "new-incentives-tlycs"]);
  });

  it("counts each program's newest model, hand-built or bulk import (C5)", () => {
    // GiveWell's Jan 2025 Cash for Poverty Relief sheet is newer than the hand-built Nov 2024 model; the
    // Nov 2025 pilot sheets (>6x BOTECs, optionality) cover pilot variations, not the program.
    expect(ids("givedirectly")).toEqual(["givedirectly-cash-poverty-relief-2024", "givedirectly-hli"]);
    expect(newestFirst(modelsOf(lib, "givedirectly"))[0].id).toBe("givedirectly-pilots-optionality-2025");
    expect(modelsOf(lib, "givedirectly")[0].id).toBe("givedirectly");
    // The hand-built Sep 2026 SMC model is newer than every bulk SMC sheet.
    expect(ids("malaria-consortium")[0]).toBe("malaria-consortium-smc");
  });

  it("files programs as the money went (C6, C7)", () => {
    const plan = (charity: string) => rankingPlan(lib, charity).flatMap((e) => e.parts.map((p) => `${p.program}:${p.model.id}`));
    // CHAI's PPM grant is organisational (program performance management): weight 0, off the ranking.
    expect(plan("clinton-health-access-initiative").some((x) => x.includes("chai-ppm"))).toBe(false);
    expect(plan("malaria-consortium")).toContain("vas:malaria-consortium-smc-vas-co-delivery-by-october-2023");
    expect(plan("alima").sort()).toEqual([
      "malnutrition-chad:alima-malnutrition-treatment-chad-2024-renewal",
      "malnutrition-niger-nigeria:alima-malnutrition-treatment-combined",
      "primary-care-cameroon:alima-primary-healthcare-malnutrition",
    ]);
    const ea = lib.charities.get("evidence-action")!;
    expect(programOf(ea, lib.models.get("evidence-action-quick-nls-calcs")!)).toBe("no-lean-season");
    expect(programOf(ea, lib.models.get("evidence-action-india")!)).toBe("iron-folic-acid");
  });

  it("a model of one project inside a line (covers) counts only its share of the line's money", () => {
    const m = lib.models.get("global-alliance-for-improved-nutrition-givewell")!;
    const c = coverage(lib, m.charity, m.owner)!;
    expect(c.share).toBeCloseTo(m.covers!.share!, 6);
    expect(c.unmodelled[0].label).toMatch(/^the rest of /);
    expect(coverage(lib, m.charity, "charityevals")!.share).toBe(1);
  });

  it("every ranked import says what of its line it models, every ranked charity's coverage can be checked, no spending from a model's own sheet", () => {
    expect(coverageProblems(lib)).toEqual([]);
  });

  it("an own model's gaps left out of spending lower its coverage, a line left out counted once", () => {
    expect(coverage(lib, "birdlife-international", "charityevals")!.share).toBeCloseTo(0.7, 2);
    // Casa Pueblo's gap names its unmodelled line: not subtracted again.
    const casa = coverage(lib, "casa-pueblo", "charityevals")!;
    expect(casa.share).toBeCloseTo(359125 / 552500, 3);
  });

  it("a model of an unpublished part of its line always carries the caveat, with no share", () => {
    const m = lib.models.get("pallium-india-hli")!;
    expect(m.covers?.share).toBeUndefined();
    expect(coverage(lib, m.charity, m.owner)!.unknown.length).toBe(1);
    expect(coverageFlag(lib, m)?.text).toMatch(/only part of .*by an amount the accounts don't show/);
  });

  it("a charity without accounts carries the caveat; a company selling the modelled output doesn't", () => {
    const ansh = lib.models.get("ansh-kangaroo-care-2024")!;
    expect(coverageFlag(lib, ansh)?.text).toMatch(/can't be checked/);
    // No ranked model now sells its output (Giving Green's Climeworks model is held until Giving Green
    // publishes its new round: inventory/held/giving-green/), so the held model stands in.
    const held = buildLibrary([read(join(root, "inventory/held/giving-green/climeworks-giving-green.json"))], read(join(root, "assumptions/default.json")),
      walk(join(root, "facts")).map(read), walk(join(root, "charities")).map(read), read(join(root, "owners.json")));
    expect(coverageFlag(held, held.models.get("climeworks-giving-green")!)).toBeUndefined();
  });

  it("a chip says how much of the spending a partial figure analyses", () => {
    expect(coverageChip(lib, "jhpiego", "givewell")).toBe("2% of spending analysed");
    expect(coverageChip(lib, "birdlife-international", "charityevals")).toBe("70% of spending analysed");
    expect(coverageChip(lib, "against-malaria-foundation", "givewell")).toBeUndefined();
    // Pallium India's model covers an unpublished part of its line: the share is a ceiling.
    expect(coverageChip(lib, "pallium-india", "hli")).toMatch(/^At most \d+% of spending analysed$/);
  });

  it("spending no model covers counts between the modelled programmes and the cause's median, by the reader's setting", () => {
    const at = (g: number) => {
      const av = assumptionValues(lib.assumptions, { unanalysed_like_modelled: g });
      const point = (m: ResolvedModel) => { const v = headline(lib, m, av); return { central: v, low: v, high: v }; };
      return { av, point, fig: (id: string) => charityFigure(lib, id, av, point)! };
    };
    const full = at(1), half = at(0.5), none = at(0);
    const m = unanalysedMedian(lib, "global-health", half.av);
    expect(m).toBeGreaterThan(0);
    const s = coverage(lib, "birdlife-international", "charityevals")!.share;
    const mc = unanalysedMedian(lib, "climate", half.av);
    const x = full.fig("birdlife-international").central;
    expect(half.fig("birdlife-international").central).toBeCloseTo(x + (1 - s) * 0.5 * (mc - x), 10);
    expect(none.fig("birdlife-international").central).toBeCloseTo(s * x + (1 - s) * mc, 10);
    // Jhpiego's GiveWell grant is 1% of its spending: at 0% its figure keeps only a few percent of the grant's.
    expect(none.fig("jhpiego").central / full.fig("jhpiego").central).toBeLessThan(0.05);
    // Full coverage and unknown coverage are left alone.
    expect(half.fig("against-malaria-foundation").central).toBe(full.fig("against-malaria-foundation").central);
    expect(half.fig("ansh").central).toBe(full.fig("ansh").central);
    // The default is halfway; Evidence-based counts the rest mostly like the median.
    expect(assumptionValues(lib.assumptions).unanalysed_like_modelled).toBe(0.5);
    expect(lib.assumptions.presets?.find((p) => p.id === "evidence-first")?.values.unanalysed_like_modelled).toBe(0.25);
  });

  it("the charity's figure leads with an evaluator whose models cover it over one whose don't", () => {
    // GiveWell's Kenya seedlings model covers a sliver of One Acre Fund; The Life You Can Save's the whole.
    expect(primaryModel(lib, "one-acre-fund")?.owner).toBe("the-life-you-can-save");
    // Owner order where the first evaluator covers the charity.
    expect(primaryModel(lib, "against-malaria-foundation")?.owner).toBe("givewell");
  });

  it("every model of a charity with lines matches a line, or it wouldn't rank", () => {
    for (const m of lib.models.values()) {
      const c = lib.charities.get(m.charity);
      if (m.kind !== "charity" || !c?.lines?.length || isSideSheet(m)) continue;
      expect(programOf(c, m), m.id).toBeDefined();
    }
  });

  it("every line with models matches at least one model", () => {
    for (const c of lib.charities.values())
      // A charity whose only models are unpublished (owners.json `published: false`) has none here.
      if ([...lib.models.values()].some((m) => m.charity === c.id))
      for (const p of (c.lines ?? []).filter((l) => l.models !== undefined))
        expect([...lib.models.values()].some((m) => m.charity === c.id && m.kind === "charity" && programOf(c, m) === p.id), `${c.id}: ${p.id}`).toBe(true);
  });

  it("weights locations only by real, differing grant sizes", () => {
    // GiveWell's multi-location sheets size every location at one hypothetical $1M grant.
    for (const id of ["against-malaria-foundation", "helen-keller-vas", "new-incentives", "malaria-consortium-smc"])
      expect(locationWeights(lib, locationsOf(lib, lib.models.get(id)!))).toBeUndefined();
  });
});

describe("funding weights (C2, C4)", () => {
  it("gives every line of a charity its money, each with a source, or none", () => {
    for (const c of lib.charities.values()) {
      const ps = c.lines ?? [];
      const weighted = ps.filter((p) => p.dollars !== undefined);
      if (!weighted.length) continue;
      expect(weighted.length, c.id).toBe(ps.length);
      for (const p of ps) expect(p.source, `${c.id}: ${p.id}`).toMatch(/https:\/\//);
    }
  });

  it("lists every location of a declared family exactly once, from a source", () => {
    for (const c of lib.charities.values()) {
      for (const familyId of new Set((c.locations ?? []).map((l) => l.family))) {
        const parent = lib.models.get(familyId);
        expect(parent?.charity, `${c.id}: ${familyId}`).toBe(c.id);
        const family = locationsOf(lib, parent!);
        const parts = declaredLocations(c, family);
        expect(parts, `${c.id}: ${familyId}`).toBeDefined();
        for (const l of c.locations!.filter((x) => x.family === familyId)) expect(l.weight_source, l.label).toMatch(/https:\/\//);
        // A location in a funded entry and in the zero entry would be double-booked.
        const zero = new Set(parts!.filter((p) => p.weight === 0).flatMap((p) => p.models));
        const funded = new Set(parts!.filter((p) => p.weight > 0).flatMap((p) => p.models));
        for (const m of family) expect(zero.has(m) !== funded.has(m), `${familyId}: ${m.id} listed ${zero.has(m) ? "twice" : "nowhere"}`).toBe(true);
      }
    }
  });

  it("ranks GiveWell's multi-location families by where the money went", () => {
    for (const [charity, family] of [["against-malaria-foundation", "against-malaria-foundation"], ["malaria-consortium", "malaria-consortium-smc"],
      ["helen-keller-intl", "helen-keller-vas"], ["new-incentives", "new-incentives"]])
      expect(declaredLocations(lib.charities.get(charity), locationsOf(lib, lib.models.get(family)!)), family).toBeDefined();
  });
});

describe("combineLocations", () => {
  const m = (id: string) => ({ id }) as ResolvedModel;
  const figures: Record<string, number> = { a: 10, b: 20, c: 40, d: 1000 };
  const figure = (x: ResolvedModel) => ({ central: figures[x.id], low: figures[x.id] / 2, high: figures[x.id] * 2 });

  it("takes the dollar-weighted mean of value per dollar, a shared entry counting as its locations' median", () => {
    const c = combineLocations([
      { label: "one", weight: 3, models: [m("a")] },
      { label: "group", weight: 1, models: [m("b"), m("c"), m("a")] },
      { label: "unfunded", weight: 0, models: [m("d")] },
    ], figure);
    // (3 * 10 + 1 * median(20, 40, 10)) / 4
    expect(c.central).toBe(12.5);
    expect(c.low).toBe(6.25);
    expect(c.basis).toBe("weighted");
  });

  it("is undefined without declared funding, so the family keeps the median", () => {
    const amf = locationsOf(lib, lib.models.get("against-malaria-foundation")!);
    expect(declaredLocations(undefined, amf)).toBeUndefined();
    expect(declaredLocations({ ...lib.charities.get("against-malaria-foundation")!, locations: [{ family: "against-malaria-foundation", label: "x", models: "chad", weight: 0, weight_source: "" }] }, amf)).toBeUndefined();
    expect(declaredLocations({ ...lib.charities.get("against-malaria-foundation")!, locations: [{ family: "against-malaria-foundation", label: "x", models: "nowhere", weight: 1, weight_source: "" }] }, amf)).toBeUndefined();
  });
});

describe("combine", () => {
  it("weights by funding when every figure has a weight", () => {
    const c = combine([{ central: 10, low: 5, high: 20, weight: 3 }, { central: 30, low: 10, high: 60, weight: 1 }]);
    expect(c).toEqual({ central: 15, low: 6.25, high: 30, basis: "weighted" });
  });

  it("takes the median otherwise, and orders reversed ranges", () => {
    const c = combine([{ central: 10, low: 5, high: 20 }, { central: 40, low: 60, high: 10, weight: 2 }, { central: 20, low: 9, high: 30 }]);
    expect(c).toEqual({ central: 20, low: 9, high: 30, basis: "median" });
  });

  it("drops a weight-0 figure, and falls back to the median when no figure has money", () => {
    expect(combine([{ central: 10, low: 5, high: 20, weight: 2 }, { central: 99, low: 1, high: 200, weight: 0 }]))
      .toEqual({ central: 10, low: 5, high: 20, basis: "weighted" });
    expect(combine([{ central: 10, low: 5, high: 20, weight: 0 }, { central: 30, low: 15, high: 40, weight: 0 }]).basis).toBe("median");
  });
});
