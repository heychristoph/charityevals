// `#model-id`: a formula reading another model's live result (docs/normalization.md 2.8), and INV-12,
// the one way to value money a meta charity moves.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse, refs } from "./expr";
import { formulaText } from "./derive";
import { assumptionValues, buildLibrary, compute, headline, modelResult, pickValue, refTargets, usedAssumptions } from "./model";
import { sensitivity } from "./sensitivity";
import { uncertainty } from "./uncertainty";
import { lookupFor, rootOf, childrenOf } from "./tree";
import { inv12, keyOf } from "./invariants";
import { CASH_BENCHMARK, GLOBAL_HEALTH_DESTINATIONS, MOVED_MONEY_ROWS, GLOBAL_HEALTH_ONLY, OWN_SPLIT, causeSplitShares, destinationSetRows, priorDollarValue, priorDollarValueMix } from "./moved-money";

const assumptions = {
  groups: [{ id: "g", title: "G" }],
  rows: [
    { id: "w", section: "g", label: "weight", value: { low: 1, best: 2, high: 4 }, kind: "judgment", explainer: "x" },
    { id: "uov_per_daly", section: "g", label: "healthy year", value: { low: 1, best: 2, high: 4 }, kind: "judgment", explainer: "x" },
  ],
  units: {
    u: { label: "u", short: "u", to_common: "1" },
    v: { label: "v", short: "v", to_common: "$w" },
  },
  common: { unit: "u", benchmark: "dest" },
};
const input = (id: string, value: number | object) => ({ id, label: id, value, kind: "judgment", explainer: "Test input." });
const model = (id: string, rows: object[], unit = "u", extra: object = {}) => ({
  id, name: id.toUpperCase(), kind: "charity", cause: "global-health", rows, output: { row: "out", unit, label: "per $" }, ...extra,
});
// A destination in unit v (worth $w each), and a meta model reading it live.
const dest = model("dest", [input("x", 3), { id: "out", label: "out", formula: "x" }], "v");
const meta = model("meta-org", [input("moved", { low: 5, best: 10, high: 20 }), { id: "out", label: "out", formula: "moved * #dest" }], "u", {
  evaluator: { name: "E", assumptions: { w: 4 } },
});

describe("model references (#id)", () => {
  it("parses hyphenated ids as model refs, round-trips to text", () => {
    const n = parse("2 * #against-malaria-foundation - x");
    expect([...refs(n).models]).toEqual(["against-malaria-foundation"]);
    expect([...refs(n).rows]).toEqual(["x"]);
    expect(formulaText(n)).toBe("2 * #against-malaria-foundation - x");
  });

  const lib = buildLibrary([dest, meta], assumptions);
  const av = assumptionValues(lib.assumptions);

  it("reads the referenced model's result in common units, live under the reader's values", () => {
    expect(lib.errors).toEqual([]);
    expect(modelResult(lib, "dest", av)).toBe(6);
    expect(headline(lib, lib.models.get("meta-org")!, av)).toBeCloseTo(60 / 2 * 1000);
    expect(headline(lib, lib.models.get("meta-org")!, { ...av, w: 3 })).toBeCloseTo(90 / 2 * 1000);
    // Stored beside the rows, so the tree and uncertainty read the same number.
    expect(compute(lib, lib.models.get("meta-org")!, av)["#dest"]).toBe(6);
  });

  it("uses our view of the referenced model even in the evaluator view of the reader", () => {
    // The evaluator pins $w = 4 for meta-org's own rows; dest is still read at the reader's $w = 2.
    expect(compute(lib, lib.models.get("meta-org")!, av, {}, "evaluator").out).toBe(60);
  });

  it("can be overridden like an input (#id), for leverage", () => {
    expect(compute(lib, lib.models.get("meta-org")!, av, { "#dest": 1 }).out).toBe(10);
  });

  it("counts the referenced model's assumptions as the reader's, so sensitivity swings them", () => {
    const m = lib.models.get("meta-org")!;
    expect(usedAssumptions(lib, m)).toContain("w");
    const s = sensitivity(lib, m, av);
    expect(s.swings.find((x) => x.id === "w")).toMatchObject({ atLow: 15000, atHigh: 60000 });
    // moved 5–20, $w 1–4, a healthy year's value 1–4.
    expect(s.jointLow).toBeCloseTo(5 * 3 * 1 / 4 * 1000);
    expect(s.jointHigh).toBeCloseTo(20 * 3 * 4 / 1 * 1000);
    // Uncertainty and the tree read the stored value without failing.
    const vals = compute(lib, m, av);
    expect(uncertainty(lib, m, vals, av, "charityevals").result).toBe(60);
    // Through the reference, $w moves dest's result one for one, so it is a driver of meta-org's.
    const w = uncertainty(lib, m, vals, av, "charityevals").drivers.find((d) => d.key === "assumption:w");
    expect(w?.elasticity).toBeCloseTo(1, 2);
    const look = lookupFor(lib, m, vals, av, "charityevals");
    const root = rootOf(m, look);
    const kids = childrenOf(m, root, look);
    expect(kids.find((k) => k.type === "model")).toMatchObject({ refId: "dest", value: 6 });
  });

  it("reports unknown models, models without a common result, and cycles", () => {
    const unknown = model("a", [{ id: "out", label: "out", formula: "#nope" }]);
    const noUnit = { ...model("b", [input("out", 1)]), output: undefined };
    const readsB = model("c", [{ id: "out", label: "out", formula: "#b" }]);
    const x = model("x", [{ id: "out", label: "out", formula: "#y" }]);
    const y = model("y", [{ id: "out", label: "out", formula: "2 * #x" }]);
    const l = buildLibrary([dest, unknown, noUnit, readsB, x, y], assumptions);
    expect(l.errors).toContain("a.out: unknown model #nope");
    expect(l.errors).toContain("c.out: model #b has no result in common units");
    expect(l.errors.some((e) => /model reference cycle (x → y → x|y → x → y)/.test(e))).toBe(true);
    // At run time a cycle gives NaN, never a stack overflow.
    expect(Number.isNaN(headline(l, l.models.get("x")!, assumptionValues(l.assumptions)))).toBe(true);
  });

  it("reads a charity's programme-weighted figure from one evaluator (#owner:charity), live", () => {
    const owners = [{ id: "ev", name: "Ev", short: "E", url: "https://example.org", kind: "evaluator" }];
    const prog = (id: string, x: number, unit = "u") => ({ ...model(id, [input("x", x), { id: "out", label: "out", formula: "x" }], unit), charity: "multi", owner: "ev" });
    const charity = {
      id: "multi", name: "Multi", cause: "global-health",
      lines: [{ id: "a", label: "A", models: "^prog-a", dollars: 3 }, { id: "b", label: "B", models: "^prog-b", dollars: 1 }],
    };
    const other = { id: "other", name: "Other", cause: "global-health" };
    const mine = (x: object) => ({ ...x, charity: "other", owner: "ev" });
    const reader = mine(model("reader", [{ id: "out", label: "out", formula: "10 * #ev:multi" }]));
    const l = buildLibrary([mine(dest), prog("prog-a", 2), prog("prog-b", 4, "v"), reader], assumptions, [], [charity, other], owners);
    expect(l.errors).toEqual([]);
    const r = l.models.get("reader")!;
    // (3 × 2 + 1 × 4 × $w) / 4 units of value per dollar: 3.5 at $w = 2, 4.5 at $w = 3.
    expect(compute(l, r, av).out).toBeCloseTo(35);
    expect(compute(l, r, { ...av, w: 3 }).out).toBeCloseTo(45);
    expect(usedAssumptions(l, r)).toContain("w");
    const bad = mine(model("bad", [{ id: "out", label: "out", formula: "#ev:nobody + #ev:multi" }]));
    expect(buildLibrary([mine(dest), prog("prog-a", 2), bad], assumptions, [], [charity, other], owners).errors).toContain("bad.out: unknown evaluator or charity #ev:nobody");
  });

  describe("a cause's portfolio (#cause:x)", () => {
    const owners = [{ id: "ev", name: "Ev", short: "E", url: "https://example.org", kind: "evaluator" }];
    const charity = (id: string, cause = "catastrophic-risk", area?: string) => ({ id, name: id, cause, ...(area ? { area } : {}) });
    const charities = [charity("a1"), charity("a2"), charity("a3"), charity("a4"), charity("mover"), charity("d1", "global-health", "democracy"), charity("other", "global-health")];
    // Named charities, weighted by a fund's grants: a1 $1, a2 $3, a3 $1 for catastrophic risk; d1 for democracy.
    const src = { title: "A fund's grants", url: "https://example.org" };
    const withPortfolios = { ...assumptions, portfolios: {
      "catastrophic-risk": { source: src, members: [{ charity: "a1", weight: 1 }, { charity: "a2", weight: 3 }, { charity: "a3", weight: 1 }] },
      democracy: { source: src, members: [{ charity: "d1", weight: 1 }] },
    } };
    const of = (c: string, m: object) => ({ ...m, charity: c, owner: "ev" });
    const ranked = (id: string, c: string, x: number) => of(c, model(id, [input("x", x), { id: "out", label: "out", formula: "x" }]));
    // A money mover in the cause, valuing its unnamed recipients at the cause's portfolio.
    const mover = of("mover", model("mover-m", [{ id: "out", label: "out", formula: "2 * #cause:catastrophic-risk" }], "u", { beneficiaries: "destinations" }));
    const reader = of("other", model("reader", [{ id: "out", label: "out", formula: "#cause:catastrophic-risk + #cause:democracy" }]));
    const base = [mine(dest), ranked("a1-m", "a1", 2), ranked("a2-m", "a2", 4), ranked("d1-m", "d1", 10), mover, reader];
    function mine(x: object) { return of("other", x); }

    it("is the mean of the portfolio's charities on the rankings, weighted by the fund's grants", () => {
      const l = buildLibrary(base, withPortfolios, [], charities, owners);
      expect(l.errors).toEqual([]);
      // a3 has no model: a1 and a2 at weights 1 and 3.
      expect(compute(l, l.models.get("reader")!, av).out).toBeCloseTo((2 * 1 + 4 * 3) / 4 + 10);
    });

    it("doesn't move when another charity of the cause joins the site", () => {
      const l = buildLibrary([...base, ranked("a4-m", "a4", 900)], withPortfolios, [], charities, owners);
      expect(compute(l, l.models.get("reader")!, av).out).toBeCloseTo((2 * 1 + 4 * 3) / 4 + 10);
    });

    it("leaves the reading model's own charity out, so a money mover never reads itself", () => {
      const l = buildLibrary(base, withPortfolios, [], charities, owners);
      expect(l.errors.filter((e) => e.includes("cycle"))).toEqual([]);
      expect(compute(l, l.models.get("mover-m")!, av).out).toBeCloseTo(2 * 3.5);
      // A member reading its own cause's portfolio gets the others'.
      const own = of("a1", model("a1-m", [{ id: "out", label: "out", formula: "#cause:catastrophic-risk" }]));
      const l2 = buildLibrary([mine(dest), own, ranked("a2-m", "a2", 4), ranked("a3-m", "a3", 8)], withPortfolios, [], charities, owners);
      expect(l2.errors).toEqual([]);
      expect(compute(l2, l2.models.get("a1-m")!, av).out).toBeCloseTo((4 * 3 + 8 * 1) / 4);
    });

    it("reports a cycle through two members' portfolios and a cause without a portfolio", () => {
      const reads = (id: string, c: string) => of(c, model(id, [{ id: "out", label: "out", formula: "#cause:catastrophic-risk" }]));
      const l = buildLibrary([mine(dest), reads("a1-m", "a1"), reads("a2-m", "a2")], withPortfolios, [], charities, owners);
      expect(l.errors.some((e) => /model reference cycle (a1-m → a2-m → a1-m|a2-m → a1-m → a2-m)/.test(e))).toBe(true);
      expect(Number.isNaN(headline(l, l.models.get("a1-m")!, av))).toBe(true);
      const bad = mine(model("bad", [{ id: "out", label: "out", formula: "#cause:climate" }]));
      const errors = buildLibrary([mine(dest), bad], withPortfolios, [], charities, owners).errors;
      expect(errors.some((e) => e.startsWith("bad.out: #cause:climate has no portfolio"))).toBe(true);
    });

    it("leaves out what the rankings leave out under $ignore_old_estimates, the next evaluator standing in", () => {
      const withOld = {
        ...withPortfolios,
        rows: [...assumptions.rows, { id: "ignore_old_estimates", section: "g", label: "old", format: "toggle", value: { low: 0, best: 1, high: 1 }, kind: "judgment", explainer: "x" }],
        common: { ...assumptions.common, old_estimate_years: 5, estimate_age_as_of: "2026-07-02" },
      };
      const two = [...owners, { id: "ev2", name: "Ev2", short: "E2", url: "https://example.org", kind: "evaluator" }];
      const dated = (id: string, c: string, x: number, published: string, owner = "ev") =>
        ({ ...ranked(id, c, x), owner, source: { title: id, publisher: owner, url: "https://example.org", retrieved: "2026-11-02", published } });
      const l = buildLibrary([
        mine(dest), reader,
        dated("a1-old", "a1", 9, "2016"), // only an old estimate: the member drops out
        dated("a2-new", "a2", 4, "2025"),
        dated("a3-old", "a3", 100, "2016"), dated("a3-ev2", "a3", 6, "2025", "ev2"), // ev's is old: ev2's stands in
        ranked("d1-m", "d1", 10),
      ], withOld, [], charities, two);
      expect(l.errors).toEqual([]);
      const r = l.models.get("reader")!;
      const on = assumptionValues(l.assumptions);
      expect(compute(l, r, on).out).toBeCloseTo((4 * 3 + 6 * 1) / 4 + 10);
      expect(compute(l, r, { ...on, ignore_old_estimates: 0 }).out).toBeCloseTo((9 * 1 + 4 * 3 + 100 * 1) / 5 + 10);
      // The toggle is one of the reader's sliders, and the stand-in is among the models it reads.
      expect(usedAssumptions(l, r)).toContain("ignore_old_estimates");
      expect(refTargets(l, "cause:catastrophic-risk").map((m) => m.id).sort()).toEqual(["a1-old", "a2-new", "a3-ev2", "a3-old"]);
      // A charity's own figure (`#owner:charity`) keeps its old estimate.
      expect(modelResult(l, "ev:a1", on)).toBe(9);
    });
  });

  it("resolves references against another library for a model rebuilt on its own (a bulk page)", () => {
    const alone = buildLibrary([meta], assumptions, [], [], [], { models: lib.models });
    expect(alone.errors.filter((e) => e.includes("#"))).toEqual([]);
    // Computed with the site's library, as the page does.
    expect(compute(lib, alone.models.get("meta-org")!, av).out).toBe(60);
  });
});

describe("INV-12: money moved is valued one way", () => {
  const root = join(import.meta.dirname, "../..");
  const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
  const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
  });
  const realAssumptions = read(join(root, "assumptions/default.json"));
  const facts = walk(join(root, "facts")).map(read);
  // The destinations are charities' figures on the rankings (`#owner:charity`): the real models and charities.
  const destinations = walk(join(root, "models")).map(read);
  const charities = walk(join(root, "charities")).map(read);
  const owners = read(join(root, "owners.json"));
  const shared = (ids: (keyof typeof MOVED_MONEY_ROWS | "moved_dollar_value")[], _ghOnly = true) =>
    ids.map((id) => (id === "moved_dollar_value" ? GLOBAL_HEALTH_ONLY : MOVED_MONEY_ROWS[id])).map(({ id, label, formula }) => ({ id, label, formula }));
  const meta = (id: string, rows: object[]) => ({
    id, name: id, kind: "charity", cause: "global-health", charity: "giving-what-we-can", owner: "charityevals", rows,
    output: { row: "out", unit: "uov", label: "UoV per $", native: { row: "raised", unit: "dollars raised per dollar (gross)" } },
  });
  const raised = { id: "raised", label: "Dollars raised for effective charities per dollar received", value: 10, kind: "estimate", explainer: "Test input." };
  const good = meta("good", [raised, ...shared(["value_global_health", "moved_dollar_value", "prior_dollar_value", "new_money_share", "mobiliser_share", "moved_dollar_net_value"], true), { id: "out", label: "out", formula: "raised * moved_dollar_net_value" }]);
  const own = meta("own", [raised, { id: "multiple", label: "Multiple of cash", value: 5, kind: "judgment", explainer: "Test input." }, { id: "out", label: "out", formula: "raised * 0.4 * multiple * @cash.uov_per_dollar" }]);
  const edited = meta("edited", [raised, ...shared(["value_global_health", "moved_dollar_value"], true).map((r) => (r.id === "value_global_health" ? { ...r, formula: "#against-malaria-foundation" } : r)), { id: "out", label: "out", formula: "raised * moved_dollar_value" }]);
  const success = meta("success", [raised, ...shared(["value_global_health", "moved_dollar_value"], true), { id: "p", label: "Probability of success", value: 0.6, kind: "judgment", explainer: "Test input." }, { id: "out", label: "out", formula: "raised * p * moved_dollar_value" }]);
  const career = { ...meta("career", [{ id: "careers", label: "Career changes per dollar", value: 0.001, kind: "estimate", explainer: "Test input." }, { id: "out", label: "out", formula: "careers * 50000 * #givedirectly" }]), output: { row: "out", unit: "uov", label: "UoV per $" } };
  // An animal mover: shifted money against an ordinary animal charity, or (wrongly) against GiveDirectly.
  const animal = (id: string, prior: { id: string; label: string; formula: string }, out = "raised * moved_dollar_net_value") =>
    ({ ...meta(id, [raised, ...shared(["value_global_health", "moved_dollar_value"]), prior, ...shared(["new_money_share", "mobiliser_share", "moved_dollar_net_value"]), { id: "out", label: "out", formula: out }]), cause: "animal-welfare", beneficiaries: "destinations" });
  const animalGood = animal("animal-good", priorDollarValue("animal-welfare"));
  const animalCash = animal("animal-cash", shared(["prior_dollar_value"])[0]);
  // A local counterfactual off the shared net row; and the gain of money all shifted, which is allowed.
  const local = meta("local", [raised, ...shared(["value_global_health", "moved_dollar_value", "prior_dollar_value", "new_money_share", "mobiliser_share", "moved_dollar_net_value"]), { id: "out", label: "out", formula: "raised * (moved_dollar_value - 0.2 * prior_dollar_value)" }]);
  const allShifted = meta("all-shifted", [raised, ...shared(["value_global_health", "moved_dollar_value", "prior_dollar_value", "new_money_share", "mobiliser_share", "moved_dollar_net_value", "shifted_dollar_value"]), { id: "out", label: "out", formula: "raised * moved_dollar_net_value + raised * shifted_dollar_value" }]);
  const inlineShifted = meta("inline-shifted", [raised, ...shared(["value_global_health", "moved_dollar_value", "prior_dollar_value", "new_money_share", "mobiliser_share", "moved_dollar_net_value"]), { id: "out", label: "out", formula: "raised * moved_dollar_net_value + raised * (moved_dollar_value - prior_dollar_value)" }]);
  // Spending research or advice changed, all shifted, with the evidence and missing-data steps (or without),
  // and (wrongly) counted as donors' new money in the credit by share of resources.
  const changed = { id: "informed_money", label: "Money moved: spending its research changed per dollar", value: 10, kind: "judgment", explainer: "Test input." };
  const evidence = { id: "evidence_adj", label: "Evidence adjustment", value: 0.6, kind: "judgment", explainer: "Test input." };
  const informedModel = (id: string, missing: string, out = "informed_money_value", more: { id: string; label: string; formula: string }[] = []) => ({
    ...meta(id, [changed, evidence, { id: "missing_data_adj", label: "Missing data", formula: missing }, ...shared(["value_global_health", "moved_dollar_value", "prior_dollar_value", "mobiliser_share", "shifted_dollar_value", "informed_money_value"]), ...more, { id: "out", label: "out", formula: out }]),
    output: { row: "out", unit: "uov", label: "UoV per $" },
  });
  const informedGood = informedModel("informed-good", "$missing_data_discount");
  const informedBare = informedModel("informed-bare", "1");
  const informedCost = informedModel("informed-cost", "$missing_data_discount", "informed_money_value * donor_cost_share", [{ id: "donor_cost_share", label: "Your dollar's share of the cost", formula: "1 / (1 + informed_money * 0.5)" }]);
  // A mover whose own split spans causes: shifted money against each cause's ordinary charity, in its shares.
  const shares: [string, string][] = [["rp_cross_cause_share_global_health", "global-health"], ["rp_cross_cause_share_animal_welfare", "animal-welfare"]];
  const crossCause = (id: string, prior: string) => ({ beneficiaries: "destinations", ...meta(id, [raised,
    { id: "value_destinations", label: "Value of a dollar to its causes", formula: `(${shares.map(([k, c]) => `@meta.${k} * #cause:${c}`).join(" + ")}) / (${shares.map(([k]) => `@meta.${k}`).join(" + ")})` },
    { id: "moved_dollar_value", label: OWN_SPLIT.label, formula: OWN_SPLIT.formula },
    { id: "prior_dollar_value", label: "prior", formula: prior },
    ...shared(["new_money_share", "mobiliser_share", "moved_dollar_net_value"]), { id: "out", label: "out", formula: "raised * moved_dollar_net_value" }]) });
  const splitGood = crossCause("split-good", priorDollarValueMix(shares).formula);
  const splitForeign = crossCause("split-foreign", priorDollarValueMix([...shares, ["rp_cross_cause_share_ai", "ai"]]).formula);
  // A second destination set (gh): the main set's rows with the prefix, a cost valued at its prior (allowed),
  // or (wrongly) its net value restated by hand over the destination row.
  const ghMoved = { id: "gh_money_moved", label: "Dollars its giving organisations move per dollar", value: 3, kind: "estimate", explainer: "Test input." };
  const setModel = (id: string, edit: (r: { id: string; label: string; formula: string }) => { id: string; label: string; formula: string }) =>
    meta(id, [raised, ghMoved, ...shared(["value_global_health", "moved_dollar_value", "prior_dollar_value", "new_money_share", "mobiliser_share", "moved_dollar_net_value"]),
      ...destinationSetRows("gh", "value_global_health").filter((r) => r.id !== "gh_informed_money_value").map(({ id, label, formula }) => edit({ id, label, formula })),
      { id: "out", label: "out", formula: "raised * moved_dollar_net_value + gh_money_moved * gh_moved_dollar_net_value - 0.1 * raised * running_cost_value" },
      { id: "running_cost_value", label: "Running costs valued where the money would have gone", formula: "2 * gh_prior_dollar_value * mobiliser_share" }]);
  const setGood = setModel("set-good", (r) => r);
  const setEdited = setModel("set-edited", (r) => (r.id === "gh_moved_dollar_net_value" ? { ...r, formula: "new_money_share * value_global_health + (1 - new_money_share) * (value_global_health - gh_prior_dollar_value)" } : r));
  const extra = [animalGood, animalCash, local, allShifted, inlineShifted, informedGood, informedBare, informedCost, splitGood, splitForeign, setGood, setEdited];
  const l = buildLibrary([...destinations, good, own, edited, success, career, ...extra], realAssumptions, facts, charities, owners);

  it("flags a meta model with its own multiple, an edited shared row, its own success chance, no net value and a career change outside the method", () => {
    expect(l.errors).toEqual([]);
    expect(inv12(l).violations.filter((x) => ["good", "own", "edited", "success", "career"].includes(x.model)).map(keyOf).sort()).toEqual(["career career_change_value", "edited moved_dollar_net_value", "edited value_global_health formula", "own moved_dollar_value", "success moved_dollar_net_value", "success p success"]);
  });

  it("compares shifted money with an ordinary charity of the mover's own cause, and reads it only through the shared rows", () => {
    expect(inv12(l).violations.filter((x) => extra.some((m) => m.id === x.model)).map(keyOf).sort()).toEqual(["animal-cash prior_dollar_value formula", "informed-bare informed_money_value steps", "informed-cost donor_cost_share informed_money", "inline-shifted out prior_dollar_value", "local moved_dollar_net_value", "local out prior_dollar_value", "set-edited gh_moved_dollar_net_value formula", "split-foreign prior_dollar_value formula"]);
    const av = assumptionValues(l.assumptions);
    const v = compute(l, l.models.get("animal-good")!, av);
    // An ordinary animal charity stands to the animal charities on the rankings as GiveDirectly to global health's.
    const ratio = pickValue(l.facts.get("meta.prior_vs_cash")!.value) * modelResult(l, CASH_BENCHMARK, av) / modelResult(l, "cause:global-health", av, "giving-what-we-can");
    expect(v.prior_dollar_value).toBeCloseTo(ratio * modelResult(l, "cause:animal-welfare", av, "giving-what-we-can"), 12);
    expect(v.prior_dollar_value).toBeLessThan(0.01 * v[`#${CASH_BENCHMARK}`]);
    // In global health the rule is the shared row itself.
    expect(priorDollarValue("global-health")).toBe(MOVED_MONEY_ROWS.prior_dollar_value);
  });

  it("values spending research changed as all shifted, with the evidence and missing-data steps", () => {
    const av = assumptionValues(l.assumptions);
    const v = compute(l, l.models.get("informed-good")!, av);
    expect(v.shifted_dollar_value).toBeCloseTo(av.mobiliser_share * (v.moved_dollar_value - v.prior_dollar_value), 12);
    expect(v.out).toBeCloseTo(10 * v.shifted_dollar_value * 0.6 * av.missing_data_discount, 12);
    // No new money: the same spending counted as moved gross would be worth more.
    expect(v.out).toBeLessThan(10 * (0.5 * av.mobiliser_share * v.moved_dollar_value + 0.5 * v.shifted_dollar_value) * 0.6 * av.missing_data_discount);
  });

  it("compares a cross-cause mover's shifted money with each cause's ordinary charity, in its own shares", () => {
    const av = assumptionValues(l.assumptions);
    const v = compute(l, l.models.get("split-good")!, av);
    const w = shares.map(([k]) => pickValue(l.facts.get(`meta.${k}`)!.value));
    const each = shares.map(([, c]) => pickValue(l.facts.get("meta.prior_vs_cash")!.value) * modelResult(l, CASH_BENCHMARK, av) / modelResult(l, "cause:global-health", av, "giving-what-we-can") * modelResult(l, `cause:${c}`, av, "giving-what-we-can"));
    expect(v.prior_dollar_value).toBeCloseTo((w[0] * each[0] + w[1] * each[1]) / (w[0] + w[1]), 12);
    // In global health the cause's ordinary charity is the shared row's GiveDirectly.
    expect(each[0]).toBeCloseTo(pickValue(l.facts.get("meta.prior_vs_cash")!.value) * modelResult(l, CASH_BENCHMARK, av), 12);
    // The helper's formula parses back to its shares, areas averaged; anything else isn't a split.
    const areas: [string, string | string[]][] = [["a", "ai"], ["b", ["biosecurity", "nuclear"]]];
    expect(causeSplitShares(priorDollarValueMix(areas).formula)).toEqual(areas);
    expect(causeSplitShares(priorDollarValue("animal-welfare").formula)).toBeUndefined();
    expect(causeSplitShares(`${priorDollarValueMix(areas).formula} * 2`)).toBeUndefined();
  });

  it("values a dollar moved from the destinations' live results", () => {
    const m = l.models.get("good")!;
    const av = assumptionValues(l.assumptions);
    const v = compute(l, m, av);
    expect(v.moved_dollar_value).toBeGreaterThan(v[`#${CASH_BENCHMARK}`]);
    expect(v.moved_dollar_net_value).toBeCloseTo(av.mobiliser_share * (0.5 * v.moved_dollar_value + 0.5 * (v.moved_dollar_value - v[`#${CASH_BENCHMARK}`])), 12);
    // Each destination at its charity's figure on the rankings, never one of its location models alone.
    expect(GLOBAL_HEALTH_DESTINATIONS.every((d) => d.includes(":"))).toBe(true);
    const weights = ["gw_weight_amf", "gw_weight_smc", "gw_weight_vas", "gw_weight_ni"].map((k) => pickValue(l.facts.get(`meta.${k}`)!.value));
    const destinations = GLOBAL_HEALTH_DESTINATIONS.reduce((s, d, i) => s + weights[i] * modelResult(l, d, av), 0);
    expect(Math.abs(v.value_global_health / destinations - 1)).toBeLessThan(0.02);
    expect(modelResult(l, "givewell:helen-keller-intl", av)).toBeGreaterThan(modelResult(l, "helen-keller-vas", av));
    // Moving a slider the destinations read moves the meta model.
    expect(headline(l, m, { ...av, daly_per_child_death: av.daly_per_child_death * 2 })).toBeGreaterThan(headline(l, m, av));
  });
});
