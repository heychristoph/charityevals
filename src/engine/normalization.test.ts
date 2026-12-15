// The normalization invariants (docs/normalization.md section 3) over the built library, as an
// allowlist that only shrinks: a violation not in src/engine/normalization-allowlist.json fails, and
// so does an allowlisted one that no longer occurs (delete it from the list). The full report:
// npx tsx scripts/normalization-audit.ts (--write-allowlist rewrites the list after a fix).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { assumptionValues, buildLibrary, compute, headline, toCommon } from "./model";
import { applyWaivers, checkAll, costsOutsideShare, inv10, inv11, inv13, inv14, inv16, inv17, inv18, inv22, inv2b, inv2c, inv2d, inv3, inv5, inv5b, inv6, inv7, inv9b, inv9c, inv24, inv29, keyOf, type Allowlist, type Waivers } from "./invariants";

const root = join(import.meta.dirname, "../..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
});
const assumptions = read(join(root, "assumptions/default.json"));
const lib = buildLibrary(walk(join(root, "models")).map(read), assumptions,
  walk(join(root, "facts")).map(read), walk(join(root, "charities")).map(read), read(join(root, "owners.json")));
const allowlist: Allowlist = read(join(import.meta.dirname, "normalization-allowlist.json"));
const waivers: Waivers = read(join(import.meta.dirname, "normalization-waivers.json"));
const { reports, stale: allStale } = applyWaivers(checkAll(lib), waivers);
// An unpublished evaluator's models (owners.json `published: false`) leave the library; their waivers
// stay for when they are published.
const raws: { id: string; owner?: string; extends?: string }[] = walk(join(root, "models")).map(read);
const unpublished = new Set((read(join(root, "owners.json")) as { id: string; published?: boolean }[]).filter((o) => o.published === false).map((o) => o.id));
const ownerOf = new Map(raws.map((m) => [m.id, m.owner]));
const hiddenModels = new Set(raws.filter((m) => unpublished.has(m.owner ?? ownerOf.get(m.extends ?? "") ?? "")).map((m) => m.id));
const stale = allStale.filter((s) => !hiddenModels.has(s.split(" ")[1]));


describe("normalization invariants", () => {
  it("builds the library without errors", () => expect(lib.errors).toEqual([]));

  it("every waiver still matches a flag (stale ones must go)", () => expect(stale).toEqual([]));

  it("allowlists only invariants that exist", () => {
    const ids = new Set(reports.map((r) => r.id));
    expect(Object.keys(allowlist).filter((k) => !ids.has(k))).toEqual([]);
  });

  for (const r of reports) {
    if (r.status === "not checked") continue;
    const allowed = new Set(allowlist[r.id] ?? []);
    const found = new Set(r.violations.map(keyOf));

    it(`${r.id}: no new violations (${r.title})`, () => {
      const fresh = r.violations.filter((v) => !allowed.has(keyOf(v))).map((v) => `${keyOf(v)}: ${v.detail}`);
      expect(fresh, `new ${r.id} violations; fix them (see npx tsx scripts/normalization-audit.ts)`).toEqual([]);
    });

    it(`${r.id}: every allowlisted violation still occurs (the list only shrinks)`, () => {
      const gone = [...allowed].filter((k) => !found.has(k));
      expect(gone, `fixed: remove these from src/engine/normalization-allowlist.json`).toEqual([]);
    });
  }
});

// The checks themselves, on tiny models, so a check that silently stops finding anything is caught.
describe("invariant checks", () => {
  const base = {
    id: "base", name: "Base", kind: "charity", cause: "global-health",
    rows: [{ id: "x", label: "x", value: 2, kind: "observed", explainer: "Test input." }, { id: "out", label: "out", formula: "x" }],
    output: { row: "out", unit: "uov", label: "UoV per $" },
  };
  const animal = {
    id: "hens", name: "Hens", kind: "charity", cause: "animal-welfare",
    rows: [{ id: "x", label: "SADs", value: 3, kind: "observed", explainer: "Test input." }, { id: "out", label: "out", formula: "x" }],
    output: { row: "out", unit: "sad", label: "SADs per $" },
  };

  it("INV-2c flags an evaluator's own conversion that moves our headline, not one that cancels or reads the shared fact", () => {
    const facts = [read(join(root, "facts/cash.json")), read(join(root, "facts/moral_weights.json"))];
    const rows = (benchmark: object, back: string) => [
      { id: "uov", label: "Units of value per dollar", value: 0.03, kind: "observed", explainer: "Test input." },
      { id: "gd", label: "Units of value per dollar given to GiveDirectly", ...benchmark },
      { id: "multiple", label: "Multiple of cash", formula: "uov / gd" },
      { id: "deaths", label: "Deaths averted per dollar", value: 0.0001, kind: "observed", explainer: "Test input." },
      { id: "death_value", label: "Value of averting an under-5 death (units of value)", value: 120, kind: "judgment", explainer: "Test input." },
      { id: "out", label: "out", formula: `multiple * ${back} + deaths * ${back === "gd" ? "death_value" : "@moral_weights.uov_per_death_under5"}` },
    ];
    const literal = { value: 0.0034, kind: "observed", explainer: "Test input." };
    const own = { ...base, id: "own", rows: rows(literal, "0.00335") };
    const cancels = { ...base, id: "cancels", rows: rows(literal, "gd") };
    const shared = { ...base, id: "shared", rows: rows({ formula: "@cash.uov_per_dollar", published: 0.0034, explainer: "Changed for consistency." }, "@cash.uov_per_dollar") };
    const l = buildLibrary([base, own, cancels, shared], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, facts);
    expect(l.errors).toEqual([]);
    expect(inv2c(l).violations.map(keyOf).sort()).toEqual(["cancels death_value", "own gd"]);
  });

  it("INV-2d flags a constant next to a shared assumption, not a shared fact or a constant inside its own function", () => {
    const facts = [read(join(root, "facts/moral_weights.json"))];
    const m = (id: string, formula: string) => ({ ...base, id, rows: [base.rows[0], { id: "out", label: "out", formula }] });
    const l = buildLibrary([base, m("staff", "x * 8 * $life_value_multiplier"), m("scaled", "x * 0.005 * $discount_rate / 0.04"), m("years", "x * pv_annuity_due(1, $discount_rate, 5)"),
      m("shared", "x * @moral_weights.uov_per_death_under5 * $life_value_multiplier"), m("ln", "x * ln(2) * $uov_per_ln_consumption")], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, facts);
    expect(l.errors).toEqual([]);
    expect(inv2d(l).violations.map(keyOf).sort()).toEqual(["scaled out 0.005 $discount_rate", "scaled out 0.04 $discount_rate", "staff out 8 $life_value_multiplier", "years out 5 $discount_rate"]);
  });

  it("INV-13 flags a concept stated as its own literal, copied or different, not one read from the shared fact", () => {
    const facts = [read(join(root, "facts/givewell_shared.json"))];
    const m = (id: string, share: object) => ({ ...base, id, rows: [{ id: "share", label: "Multiplier for resource sharing within households", ...share }, { id: "out", label: "out", formula: "share" }] });
    const lit = (value: number) => ({ value, kind: "estimate", explainer: "Test input." });
    const l = buildLibrary([base, m("other", lit(3)), m("copy", lit(2)), m("shared", { formula: "@givewell_shared.resource_sharing_multiplier" })], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, facts);
    expect(l.errors).toEqual([]);
    expect(inv13(l).violations.map(keyOf).sort()).toEqual(["copy resource-sharing share", "other resource-sharing share"]);
  });

  it("INV-14 flags the same literal under the same label in five models, not four, a round number, or a scenario's own value", () => {
    const m = (id: string, label: string, value: number) => ({ ...base, id, owner: "givewell", rows: [{ id: "a", label, value, kind: "estimate", explainer: "Test input." }, { id: "out", label: "out", formula: "a" }] });
    const many = (prefix: string, n: number, label: string, value: number) => Array.from({ length: n }, (_, i) => m(`${prefix}${i}`, label, value));
    const l = buildLibrary([base, ...many("five", 5, "House adjustment for widgets (Kenya)", 0.137), ...many("four", 4, "Another house figure", 0.211),
      ...many("round", 5, "Some halving", 0.5), ...many("bar", 5, "Value of the 8x bar", 8)], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, [], [], read(join(root, "owners.json")));
    expect(l.errors).toEqual([]);
    expect(inv14(l).violations.map(keyOf).sort()).toEqual(["five0 a = 0.137", "five1 a = 0.137", "five2 a = 0.137", "five3 a = 0.137", "five4 a = 0.137"]);
  });

  it("INV-16 flags a ranked value-of-information sheet found by its rows, and a bottom line from another country's column", () => {
    const owners = read(join(root, "owners.json"));
    const rows = (labels: string[], native = "Final estimate") => [...labels.map((label, i) => ({ id: `r${i}`, label, value: 1, kind: "estimate", explainer: "Test input." })),
      { id: "nat", label: native, formula: labels.map((_, i) => `r${i}`).join(" + ") || "1" }, { id: "out", label: "out", formula: "nat" }];
    const m = (id: string, name: string, r: object[]) => ({ ...base, id, name, charity: id, owner: "givewell", rows: r, output: { ...base.output, native: { row: "nat", unit: "x cash" } } });
    const models = [m("prog", "Nets in Chad", rows(["Nets"], "Final cost-effectiveness estimate (Chad)")),
      m("pilot", "Pilot follow-up", rows(["Weight on future funding bar scenario", "Probability that the decision changes"])),
      m("column", "Nets grant for Nigeria", rows(["Nets"], "Final cost-effectiveness estimate (Chad)"))];
    const l = buildLibrary(models, { ...assumptions, common: { ...assumptions.common, benchmark: "prog" } }, [], models.map((x) => ({ id: x.id, name: x.id, cause: "global-health" })), owners);
    expect(l.errors).toEqual([]);
    expect(inv16(l).violations.map(keyOf).sort()).toEqual(["column location", "pilot side sheet"]);
  });

  it("INV-17 passes deaths valued outside the WELLBYs, and flags deaths valued inside them", () => {
    const facts = [read(join(root, "facts/moral_weights.json"))];
    const w = (id: string, rows: object[]) => ({ ...base, id, sections: [{ id: "ours", title: "Ours", kind: "ours" }], rows, output: { row: "out", unit: "wellby", label: "WELLBYs per $" } });
    const wellbys = { id: "w", label: "WELLBYs", value: 0.01, kind: "estimate", explainer: "Test input." };
    const deaths = { id: "deaths", label: "Deaths averted per dollar", value: 0.0001, kind: "estimate", explainer: "Test input." };
    const good = w("good", [wellbys, deaths,
      { id: "uov_valued_outside_wellbys", section: "ours", label: "Deaths' value", formula: "deaths * @moral_weights.uov_per_death_under5 * $life_value_multiplier" },
      { id: "wellbys_from_uov", section: "ours", label: "WELLBYs from deaths", formula: "uov_valued_outside_wellbys / ($daly_per_wellby * $uov_per_daly)" },
      { id: "out", label: "out", section: "ours", formula: "w + wellbys_from_uov" }]);
    const inside = w("inside", [wellbys, deaths, { id: "out", label: "out", formula: "w + deaths * @moral_weights.uov_per_death_under5 * $life_value_multiplier / 0.13" }]);
    const l = buildLibrary([base, good, inside], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, facts);
    expect(l.errors).toEqual([]);
    expect(inv17(l).violations.map(keyOf)).toEqual(["inside deaths"]);
    expect(inv2b(l).violations.map(keyOf)).toEqual([]);
    // The deaths count their shared value whatever the WELLBY rate: the unit's conversion cancels it.
    const av = assumptionValues(assumptions);
    const m = l.models.get("good")!;
    const deathsPart = (a: Record<string, number>) => headline(l, m, a) - headline(l, m, a, { uov_valued_outside_wellbys: 0 });
    expect(deathsPart({ ...av, daly_per_wellby: av.daly_per_wellby * 3 })).toBeCloseTo(deathsPart(av), 9);
    // A young child's death in healthy years ($daly_per_child_death), whatever a healthy year is worth.
    expect(deathsPart(av)).toBeCloseTo((0.0001 * 116.25262 * (av.daly_per_child_death / 116.25262)) * 1000, 6);
  });

  it("INV-18 wants every past average, and nothing else, to read its next-dollar figure", () => {
    const x = { id: "x", label: "Pledges won per dollar of past spending", value: 2, kind: "observed", explainer: "Test input." };
    const slider = { id: "marginal_vs_past_average", label: "Next dollar vs average", formula: "@next_dollar.no_evidence", published: 1, explainer: "Changed for consistency: the evaluator publishes the average." };
    const m = (id: string, estimate_basis: string | undefined, rows: object[]) => ({ ...base, id, ...(estimate_basis ? { estimate_basis } : {}), rows });
    const good = m("good", "past_average", [x, slider, { id: "out", label: "out", formula: "x * marginal_vs_past_average" }]);
    const missed = m("missed", "past_average", [x, { id: "out", label: "out", formula: "x" }]);
    const twice = m("twice", "marginal", [x, slider, { id: "out", label: "out", formula: "x * marginal_vs_past_average" }]);
    const both = m("both", "past_average", [x, { ...slider, published: undefined }, { id: "out", label: "out", formula: "x * marginal_vs_past_average" }]);
    const unstated = m("unstated", undefined, [x, { id: "out", label: "out", formula: "x" }]);
    const l = buildLibrary([{ ...base, estimate_basis: "unit_cost" }, good, missed, twice, both, unstated], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, [read(join(root, "facts/next_dollar.json"))]);
    expect(l.errors).toEqual([]);
    expect(inv18(l).violations.map(keyOf).sort()).toEqual([
      "both marginal_vs_past_average evaluator view", "missed next_dollar", "twice marginal_vs_past_average next_dollar", "unstated estimate_basis",
    ]);
    // On the site: every charity model says what its dollar is, and the next-dollar readers are exactly the past averages.
    const charities = [...lib.models.values()].filter((t) => t.kind === "charity");
    expect(charities.filter((t) => !t.estimate_basis).map((t) => t.id)).toEqual([]);
    const readers = charities.filter((t) => t.rows.some((r) => r.factDeps.some((f) => f.startsWith("next_dollar.")))).map((t) => t.id).sort();
    expect(readers).toEqual(charities.filter((t) => t.estimate_basis === "past_average").map((t) => t.id).sort());
  });

  it("INV-9b flags years of benefit summed at face value, not discounted ones or cost years", () => {
    const rows = (years: string) => [
      { id: "annual", label: "Benefit a year", value: 0.01, kind: "observed", explainer: "Test input." },
      { id: "years", label: "Number of years of benefit", value: 5, kind: "judgment", explainer: "Test input." },
      { id: "out", label: "out", formula: `annual * ${years}` },
    ];
    const flat = { ...base, id: "flat", rows: rows("years") };
    const discounted = { ...base, id: "discounted", rows: rows("pv_annuity_due(1, $discount_rate, years)") };
    const cost = { ...base, id: "cost", rows: rows("1 / years") };
    const l = buildLibrary([base, flat, discounted, cost], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv9b(l).violations.map(keyOf)).toEqual(["flat years"]);
  });

  it("INV-5b flags an evaluator pin that no row reads", () => {
    const pinned = (id: string, formula: string) => ({ ...base, id, rows: [base.rows[0], { id: "out", label: "out", formula }], evaluator: { name: "HLI", assumptions: { daly_per_child_death: 58.12631 } } });
    const l = buildLibrary([base, pinned("unread", "x"), pinned("read", "x * $life_value_multiplier")], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv5b(l).violations.map(keyOf)).toEqual(["unread evaluator.assumptions.daly_per_child_death"]);
    // The multiplier is worked out from the sliders: an evaluator view pins those, never it.
    const derived = buildLibrary([base, { ...pinned("bad", "x"), evaluator: { name: "HLI", assumptions: { life_value_multiplier: 1 } } }], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(derived.errors).toEqual(["bad: evaluator pins $life_value_multiplier, which is worked out from other assumptions: pin those instead"]);
  });

  it("INV-2b flags a row reading a cross-cause rate", () => {
    const bad = { ...base, id: "bad", rows: [...base.rows.slice(0, 1), { id: "out", label: "out", formula: "x * $daly_per_wellby" }] };
    const l = buildLibrary([base, bad], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv2b(l).violations.map(keyOf)).toEqual(["bad out $daly_per_wellby"]);
  });

  it("INV-3 flags a species step that isn't the shared template", () => {
    const facts = [read(join(root, "facts/welfare_ranges.json")), read(join(root, "facts/aim_sads.json"))];
    const rows = (ced: string) => [
      { id: "sads_shrimp", label: "SADs", value: 3, kind: "observed", explainer: "Test input." },
      { id: "ced_shrimp", label: "ced", formula: ced },
      { id: "out", label: "out", formula: "ced_shrimp" },
    ];
    const good = { ...animal, id: "good", rows: rows("sads_shrimp / @aim_sads.shrimp_2025 * if($rp_species_weights, @welfare_ranges.shrimp_vs_chicken, @aim_sads.shrimp_2025 / @aim_sads.chicken_2024)"), output: { row: "out", unit: "ced", label: "x", species: ["shrimp"] } };
    const bad = { ...good, id: "bad", rows: rows("sads_shrimp * @welfare_ranges.shrimp_vs_chicken * 2") };
    // A second SAD version must divide by its own version's weight (chickens have a 2024 and a 2025 weight).
    const v2024 = (w: string) => [
      ...good.rows.slice(0, 2),
      { id: "sads_chicken", label: "SADs (2025)", value: 2, kind: "observed", explainer: "Test input." },
      { id: "ced_chicken", label: "ced (2025)", formula: "sads_chicken / @aim_sads.chicken_2025 * if($rp_species_weights, @welfare_ranges.chicken_vs_chicken, @aim_sads.chicken_2025 / @aim_sads.chicken_2024)" },
      { id: "sads_chicken_2024", label: "SADs (2024)", value: 1, kind: "observed", explainer: "Test input." },
      { id: "ced_chicken_2024", label: "ced (2024)", formula: `sads_chicken_2024 / @aim_sads.chicken_${w} * if($rp_species_weights, @welfare_ranges.chicken_vs_chicken, @aim_sads.chicken_${w} / @aim_sads.chicken_2024)` },
      { id: "out", label: "out", formula: "ced_shrimp + ced_chicken + ced_chicken_2024" },
    ];
    const output2 = { ...good.output, species: ["shrimp", "chicken"] };
    const mixed = { ...good, id: "mixed", rows: v2024("2024"), output: output2 };
    const mismatched = { ...good, id: "mismatched", rows: v2024("2025"), output: output2 };
    // A money mover reads its destinations live in units of value; each destination takes the step.
    const mover = { ...animal, id: "mover", beneficiaries: "destinations", rows: [{ id: "out", label: "out", formula: "2 * #good" }], output: { row: "out", unit: "uov", label: "x" } };
    const moverAnimals = { ...mover, id: "not-a-mover", beneficiaries: undefined };
    const l = buildLibrary([base, good, bad, mixed, mismatched, mover, moverAnimals], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, facts);
    expect(l.errors).toEqual([]);
    expect(inv3(l).violations.map(keyOf)).toEqual(["bad ced_shrimp", "bad ced_shrimp rp switch", "mismatched ced_chicken_2024", "not-a-mover model"]);
  });

  it("INV-3 flags Rethink Priorities' range put on days built from SADs without the switch, not on days of pain counted directly", () => {
    const facts = [read(join(root, "facts/welfare_ranges.json")), read(join(root, "facts/aim_sads.json"))];
    const m = (id: string, label: string, ced: string) => ({ ...animal, id, rows: [
      { id: "src", label, value: 3, kind: "observed", explainer: "Test input." },
      { id: "pain_days_shrimp", label: "Pain days averted: shrimp", formula: "src * 0.5" },
      { id: "sads_shrimp", label: "SADs averted: shrimp", formula: "src * 0.5" },
      { id: "ced_shrimp", label: "ced", formula: ced },
      { id: "out", label: "out", formula: "ced_shrimp" },
    ], output: { row: "out", unit: "ced", label: "x", species: ["shrimp"] } });
    const fromSads = m("from-sads", "SADs averted per dollar", "pain_days_shrimp * @welfare_ranges.shrimp_vs_chicken");
    const counted = m("counted", "Days of disabling pain spared per dollar", "pain_days_shrimp * @welfare_ranges.shrimp_vs_chicken");
    const v2026 = m("v2026", "SADs averted per dollar", "sads_shrimp / @aim_sads.shrimp_2026 * if($rp_species_weights, @welfare_ranges.shrimp_vs_chicken, @aim_sads.shrimp_2026 / @aim_sads.chicken_2024)");
    const l = buildLibrary([base, fromSads, counted, v2026], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, facts);
    expect(l.errors).toEqual([]);
    expect(inv3(l).violations.map(keyOf)).toEqual(["from-sads ced_shrimp rp switch"]);
  });

  it("INV-9c flags a later benefit typed in at the evaluator's rate, not one rescaled to $discount_rate or one computed at it", () => {
    const m = (id: string, dev: object) => ({ ...base, id, rows: [
      { id: "deaths", label: "Value of deaths averted per dollar", value: 1, kind: "observed", explainer: "Test input." },
      { id: "dev", label: "Units of value from development effects per treatment-year of SMC", ...dev },
      { id: "dev_at_shared_values", label: "scaled", formula: id === "typed" ? "dev" : "dev * (1 + $discount_rate) ^ -10 / 1.04 ^ -10" },
      { id: "out", label: "out", formula: "deaths + dev_at_shared_values * 2" },
    ] });
    const lit = { value: 0.1, kind: "estimate", explainer: "Test input." };
    const l = buildLibrary([base, m("typed", lit), m("rescaled", lit), m("computed", { formula: "0.1 * (1 + $discount_rate) ^ -10" })], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv9c(l).violations.map(keyOf)).toEqual(["typed dev"]);
  });

  it("INV-24 flags an untagged excluded effect or spillover, not a tagged one, its components, a total of tagged ones or a total of benefit streams with development effects", () => {
    const input = (id: string, label: string, extra: object = {}) => ({ id, label, value: 0.1, kind: "estimate", explainer: "Test input.", ...extra });
    const m = (id: string, rows: object[], sum: string) => ({ ...base, id, rows: [input("main", "Value per dollar"), ...rows, { id: "out", label: "out", formula: `main * (1 + ${sum})` }] });
    const l = buildLibrary([base,
      m("untagged", [input("excl", "Adjustment for excluded effects")], "excl"),
      m("tagged", [input("excl", "Adjustment for excluded effects", { side_effect: "added" })], "excl"),
      m("component", [input("ratio", "Household spillover ratio"), { id: "spill", label: "Benefit to the household", formula: "ratio * 4", side_effect: "added" }], "spill"),
      m("total", [input("morb", "Morbidity", { side_effect: "added" }), { id: "tot", label: "Total adjustment for excluded effects", formula: "morb + 0" }], "tot"),
      m("streams", [input("dev", "Units of value from development benefits"), { id: "add", label: "Units of value from additional benefits", formula: "dev * 2" }], "add"),
      m("leverage", [input("lev", "Additional benefit (loss) from leverage/funging")], "lev"),
    ], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv24(l).violations.map(keyOf)).toEqual(["untagged excl"]);
  });

  // An evaluator's model: native row `x_cash` (with `expected`), our staff-pay step after it.
  const sheet = (id: string, opts: { pins?: Record<string, number>; nativeExpected?: boolean; outSection?: string; discount?: boolean } = {}) => ({
    id, name: id, kind: "charity", cause: "global-health",
    sections: [{ id: "cea", title: "CEA" }, { id: "staff_pay", title: "Staff pay", kind: "ours" }],
    rows: [
      { id: "x", label: "x", value: 2, kind: "observed", explainer: "Test input.", section: "cea" },
      { id: "x_cash", label: "x cash", section: "cea", formula: opts.discount ? "x / (1 + $discount_rate)" : "if($resource_shares, x, x)", ...(opts.nativeExpected === false ? {} : { expected: opts.discount ? 2 / 1.04 : 2 }) },
      { id: "share", label: "share", value: 0.9, kind: "judgment", explainer: "Test input.", section: "staff_pay" },
      { id: "out", label: "out", section: opts.outSection ?? "staff_pay", formula: "x_cash * share" },
    ],
    output: { row: "out", unit: "uov", label: "UoV per $", native: { row: "x_cash", unit: "multiples of cash transfers" } },
    evaluator: { name: "GiveWell", assumptions: { resource_shares: 0, ...(opts.pins ?? {}) } },
  });

  it("INV-5 flags an unpinned rate or toggle inside the evaluator's rows", () => {
    const models = [base, sheet("good", { discount: true, pins: { discount_rate: 0.04 } }), sheet("unpinned", { discount: true })];
    const toggle = { ...sheet("toggle"), evaluator: { name: "GiveWell", assumptions: {} } };
    const l = buildLibrary([...models, toggle], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv5(l).violations.map(keyOf)).toEqual(["unpinned $discount_rate", "toggle $resource_shares"]);
  });

  it("INV-6 flags a native row with no `expected` on it or its direct inputs", () => {
    const l = buildLibrary([base, sheet("good"), sheet("bad", { nativeExpected: false })], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv6(l).violations.map(keyOf)).toEqual(["bad model"]);
  });

  it("INV-7 flags one of our steps in an evaluator section, and a missing native row", () => {
    const { native: _n, ...noNative } = sheet("none").output;
    const l = buildLibrary([base, sheet("good"), sheet("bad", { outSection: "cea" }), { ...sheet("none"), output: noNative }], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv7(l).violations.map(keyOf)).toEqual(["bad out", "none output.native"]);
  });

  it("INV-10 flags a non-animal model that moves with the animal weight", () => {
    const bad = { ...base, id: "bad", rows: [...base.rows.slice(0, 1), { id: "out", label: "out", formula: "x * $chicken_vs_person" }] };
    const l = buildLibrary([base, bad, animal], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
    expect(l.errors).toEqual([]);
    expect(inv10(l).violations.map(keyOf)).toEqual(["bad $chicken_vs_person independent"]);
  });

  // INV-22 (docs/normalization.md 2.24): a win's used share reads the mobiliser's share, its cost with it, once.
  describe("INV-22", () => {
    const num = (id: string, value: number, label = id) => ({ id, label, value, kind: "judgment", explainer: "Test input." });
    const SHARE = { id: "mobiliser_share", label: "Mobiliser's share", formula: "$mobiliser_share" };
    // One of our builds with a win: benefit and compliance cost, each through the branch's used share.
    const chance = (o: { chance?: boolean }) => (o.chance === false ? "" : " * p_success");
    const win = (id: string, o: { used?: string; credit?: string; cost?: string; out?: string; chance?: boolean; share?: boolean } = {}) => ({
      ...base, id, owner: "charityevals",
      rows: [num("benefit", 10), num("harm", 2), ...(o.chance === false ? [] : [num("p_success", 0.5, "Probability the law passes")]), num("attribution_share_shared", 0.5),
        ...(o.share === false ? [] : [SHARE]),
        { id: "attribution_share", label: "Share used", formula: o.used ?? "attribution_share_shared * mobiliser_share", ...(o.credit === "" ? {} : { credit: o.credit ?? "win" }) },
        { id: "compliance_uov", label: "Compliance cost", formula: o.cost ?? `-harm${chance(o)} * attribution_share` },
        { id: "out", label: "out", formula: o.out ?? `benefit${chance(o)} * attribution_share + compliance_uov` }],
    });
    // An evaluator's model: our row after its bottom line, the evaluator view pinned to 1.
    const imported = (id: string, o: { mobilised?: boolean; pin?: boolean; reads?: boolean; section?: string } = {}) => ({
      ...base, id, owner: "givewell", ...(o.mobilised === undefined ? {} : { mobilised: o.mobilised }),
      sections: [{ id: "cea", title: "CEA" }, { id: "credit", title: "Credit", kind: "ours" }],
      rows: [{ ...num("x", 2), section: "cea" }, { id: "x_cash", label: "x cash", section: "cea", formula: "x", expected: 2 },
        ...(o.reads === false ? [] : [{ ...SHARE, section: o.section ?? "credit" }]),
        { id: "out", label: "out", section: "credit", formula: o.reads === false ? "x_cash" : "x_cash * mobiliser_share" }],
      output: { ...base.output, native: { row: "x_cash", unit: "multiples of cash transfers" } },
      evaluator: { name: "GiveWell", assumptions: o.pin === false ? {} : { mobiliser_share: 1 } },
    });
    const run = (...models: object[]) => {
      const l = buildLibrary([base, ...models], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } });
      expect(l.errors).toEqual([]);
      return { l, keys: inv22(l).violations.map(keyOf).filter((k) => !k.startsWith("base ")).sort() };
    };

    it("passes a win, a delivery branch and a mobilised import wired the one way", () => {
      const { keys } = run(win("good"), win("served", { used: "attribution_share_shared", credit: "delivery", share: false }), imported("moved", { mobilised: true }), imported("delivered", { mobilised: false, reads: false, pin: false }));
      expect(keys).toEqual([]);
    });

    it("reach: flags a win's share that reads no mobiliser's share, and an import that isn't classified or reads none", () => {
      const { keys } = run(win("unreached", { used: "attribution_share_shared", credit: "", share: false }), win("classed", { used: "attribution_share_shared", share: false }),
        imported("unclassified", { reads: false, pin: false }), imported("unread", { mobilised: true, reads: false, pin: false }));
      expect(keys).toEqual(["classed reach win attribution_share", "unclassified mobilised", "unreached reach win attribution_share", "unread reach import"]);
    });

    it("once: flags a cost row left outside the share, and a share applied twice", () => {
      const left = win("cost-left", { cost: "-harm * p_success * attribution_share_shared" });
      const twice = win("twice", { out: "benefit * p_success * attribution_share * mobiliser_share + compliance_uov" });
      const { l, keys } = run(left, twice);
      expect(keys).toEqual(["cost-left once compliance_uov", "twice once", "twice once attribution_share"]);
      expect(costsOutsideShare(l, l.models.get("cost-left")!).map((x) => x.row)).toEqual(["compliance_uov"]);
      expect(costsOutsideShare(l, l.models.get("twice")!)).toEqual([]);
    });

    it("pins: flags an import that reads the share unpinned, or inside the evaluator's rows", () => {
      const { keys } = run(imported("unpinned", { mobilised: true, pin: false }), imported("inside", { mobilised: true, section: "cea" }));
      expect(keys).toEqual(["inside mobiliser_share section", "unpinned evaluator view", "unpinned evaluator.assumptions.mobiliser_share"]);
    });

    it("delivery: flags a model with nothing mobilised that moves with the share, a delivery share that reads it, and a second reader", () => {
      const moves = win("moves", { chance: false, credit: "", used: "attribution_share_shared", cost: "-harm * attribution_share * mobiliser_share", out: "benefit * attribution_share * mobiliser_share + compliance_uov" });
      const delivery = win("delivery", { credit: "delivery" });
      const second = win("second", { used: "attribution_share_shared * $mobiliser_share", share: false });
      const { keys } = run(moves, delivery, second, imported("own", { mobilised: false }));
      expect(keys).toEqual(["delivery delivery attribution_share", "moves delivery $mobiliser_share", "own delivery $mobiliser_share", "second attribution_share $mobiliser_share"]);
    });

    it("low end: flags a result that isn't a number at the slider's floor", () => {
      const { keys } = run(win("floor", { out: "benefit * p_success * attribution_share / (mobiliser_share - 0.05) + compliance_uov" }));
      expect(keys).toContain("floor at 0.05");
    });
  });

  it("INV-10 expects no shape of a money mover in the sliders its destinations read", () => {
    // An animal mover whose shifted money's alternative is valued on human outcomes (#base).
    const mover = { ...base, id: "mover", cause: "animal-welfare", beneficiaries: "destinations", rows: [{ id: "out", label: "out", formula: "#hens - 0.1 * #base" }] };
    const notMover = { ...mover, id: "not-mover", beneficiaries: undefined };
    const l = buildLibrary([base, animal, mover, notMover], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, [read(join(root, "facts/aim_sads.json"))]);
    expect(l.errors).toEqual([]);
    expect(inv10(l).violations.map(keyOf).filter((k) => k.startsWith("mover") || k.startsWith("not-mover"))).toEqual(["not-mover $chicken_vs_person linear", "not-mover $daly_per_sad linear"]);
  });
});

// Climate (docs/normalization.md 2.5): a tonne of CO₂e reaches the scale through the deaths it causes,
// each valued as GiveWell's adult death. The unit's conversion reads assumptions plus one fixed row of
// the model (air_pollution_weight), so the shared figures it stands on are checked here against the
// facts they come from.
describe("climate conversion", () => {
  const fact = (k: string) => lib.facts.get(k)?.value;
  const row = (id: string) => assumptions.rows.find((r: { id: string }) => r.id === id);
  const W: Record<string, string> = { under5: "uov_per_death_under5", "5_14": "uov_per_death_age_5_14", "15_49": "uov_per_death_age_15_49", "50plus": "uov_per_death_age_50_74" };
  const mix = (k: string) => Object.entries(W).reduce((s, [b, w]) => s + (fact(`death_ages.${k}_share_${b}`) as number) * (fact(`moral_weights.${w}`) as number), 0);
  const heatDeathValue = () => mix("heat") * (1 + ((fact("climate.nondeath_damages_vs_deaths") as { best: number }).best));
  const airPollutionDeathValue = () => mix("air_pollution");

  it("damage beyond deaths is a side effect: read through the side-effects weight, once, in the unit's conversion (docs/normalization.md 2.5, 2.16)", () => {
    const to = assumptions.units.tco2e.to_common;
    expect(to).toContain("(1 + $side_effect_weight * @climate.nondeath_damages_vs_deaths)");
    expect(to.split("nondeath_damages_vs_deaths").length).toBe(2);
  });

  it("outside climate the tonnes are a side effect, weighted once: every tonnes bridge is 0 at side effects 0% and a quarter of itself at 25% (docs/normalization.md 2.16)", () => {
    const av = assumptionValues(assumptions);
    const missed: string[] = [];
    for (const m of lib.models.values()) {
      if (m.cause === "climate") continue;
      if (m.output?.unit === "tco2e") missed.push(`${m.id}: output in tonnes outside climate: count them through a tco2e bridge`);
      const bridges = m.rows.filter((r) => (r.formula ?? "").includes("@climate.nondeath_damages_vs_deaths"));
      if (!bridges.length) continue;
      const full = compute(lib, m, av), none = compute(lib, m, { ...av, side_effect_weight: 0 }), quarter = compute(lib, m, { ...av, side_effect_weight: 0.25 });
      for (const r of bridges) {
        if (none[r.id] !== 0) missed.push(`${m.id}.${r.id}: ${none[r.id]} at 0%: tag tco2e_total (side_effect added), or add climate_side_effect = 1 (tagged) to tco2e_bridged`);
        else if (quarter[r.id] / full[r.id] > 0.25 + 1e-9) missed.push(`${m.id}.${r.id}: ${quarter[r.id] / full[r.id]} of itself at 25%: weighted more than once`);
      }
    }
    expect(missed).toEqual([]);
  });

  it("damage beyond deaths is its parts: level output loss × persistence + the deaths and harm the models leave out (facts/climate.json)", () => {
    const v = (k: string) => fact(`climate.${k}`) as { low: number; best: number; high: number };
    const total = v("nondeath_damages_vs_deaths"), market = v("market_damages_vs_deaths"), growth = v("growth_persistence_multiplier"), other = v("other_damages_vs_deaths");
    expect(total.best).toBeCloseTo(market.best * growth.best + other.best, 6);
    expect(total.low).toBeCloseTo(market.low * growth.low + other.low, 6);
    expect(total.high).toBeCloseTo(market.best * growth.high + other.high, 6);
  });

  it("the deaths-per-tonne assumption is Rethink Priorities' figure, range and all", () => {
    expect(row("deaths_per_tco2e").value).toEqual(fact("climate.deaths_per_tco2e"));
  });

  it("the climate unit values each death by age (GiveWell's moral weights by age over the ages of heat and air-pollution deaths), times the value-of-life slider", () => {
    expect(assumptions.units.tco2e_no_smoke).toBeUndefined();
    const to = assumptions.units.tco2e.to_common;
    // Deaths times the value-of-life slider, plus the species a tonne's warming costs at the reader's value of a
    // species (docs/normalization.md 2.28): the species term is outside the life multiplier.
    expect(to).toMatch(/\* \$life_value_multiplier \+ @climate\.tcre_c_per_tco2 \* @nature\.extinction_share_per_c \* @nature\.species_total \* .* \* \$species_existence_value \* \$uov_per_daly$/);
    expect(to).not.toMatch(/uov_per_death_over5/);
    for (const band of ["under5", "5_14", "15_49", "50plus"]) {
      expect(to).toContain(`@death_ages.heat_share_${band}`);
      expect(to).toContain(`@death_ages.air_pollution_share_${band}`);
    }
    // Each age mix is a whole: its shares add to 1.
    for (const k of ["heat", "air_pollution"])
      expect(["under5", "5_14", "15_49", "50plus"].reduce((s, b) => s + (fact(`death_ages.${k}_share_${b}`) as number), 0)).toBeCloseTo(1, 4);
  });

  it("the heat share is Rethink Priorities' heat deaths over heat and air-pollution deaths", () => {
    const heat = (fact("climate.deaths_per_tco2e_heat") as { best: number }).best;
    const air = (fact("climate.deaths_per_tco2e_air_pollution") as { best: number }).best;
    expect(row("climate_heat_share").value).toBeCloseTo(heat / (heat + air), 4);
  });

  it("heat deaths are discounted over the delay; air-pollution deaths scale with the model's air_pollution_weight row", () => {
    const l = { ...buildLibrary([], assumptions), facts: lib.facts };
    // The deaths' part alone: the species a tonne costs are set to 0 here and checked in the next test.
    const av: Record<string, number> = { ...assumptionValues(assumptions), species_existence_value: 0 };
    const H = heatDeathValue(), AP = airPollutionDeathValue();
    // The value of a life: the life slider in healthy years, over GiveWell's value of a death under five, in units of value.
    const life = (a: Record<string, number>) => (a.daly_per_child_death * a.uov_per_daly) / (fact("moral_weights.uov_per_death_under5") as number);
    const one = (w: number, a = av, extra = 0, methane = 0) => toCommon(l, "tco2e", a, { air_pollution_weight: w, extra_deaths_per_tco2e: extra, methane_share: methane }) / (a.deaths_per_tco2e * life(a));
    const best = (k: string) => (fact(`climate.${k}`) as { best: number }).best;
    // Heat deaths carry the tipping-point feedbacks they leave out (docs/normalization.md 2.5, 2.28): share is the
    // heat share times that factor; air-pollution deaths keep the plain remainder (heatShare).
    const heatShare = av.climate_heat_share, share = heatShare * (1 + best("tipping_feedback_vs_heat_deaths")), df = (1 + av.discount_rate) ** -av.climate_heat_death_delay;
    expect(assumptions.units.tco2e.to_common).toContain("$climate_heat_share * (1 + @climate.tipping_feedback_vs_heat_deaths)");
    expect(best("tipping_tail_deaths_vs_heat_deaths")).toBeLessThan(best("tipping_feedback_vs_heat_deaths"));
    // Methane's tonnes: their own, earlier and shorter warming, and the ozone they make, discounted over methane's lifetime.
    const dfm = (a: Record<string, number>) => best("methane_heat_deaths_vs_co2") * (1 + a.discount_rate) ** -best("methane_heat_death_delay");
    const ozone = (a: Record<string, number>) => best("ozone_deaths_per_tco2e_methane") / (1 + Math.log(1 + a.discount_rate) * best("methane_lifetime_years"));
    expect(one(0, av, 0, 1)).toBeCloseTo(share * dfm(av) * H + (ozone(av) * AP) / av.deaths_per_tco2e, 9);
    expect(one(0, av, 0, 0.5)).toBeCloseTo((one(0) + one(0, av, 0, 1)) / 2, 9);
    expect(one(0, { ...av, discount_rate: 0 }, 0, 1)).toBeCloseTo(share * best("methane_heat_deaths_vs_co2") * H + (best("ozone_deaths_per_tco2e_methane") * AP) / av.deaths_per_tco2e, 9);
    expect(one(1)).toBeCloseTo((1 - heatShare) * AP + share * df * H, 9);
    expect(one(0)).toBeCloseTo(share * df * H, 9);
    expect(one(0, { ...av, discount_rate: 0 })).toBeCloseTo(share * H, 9);
    expect(one(0.25)).toBeCloseTo(share * df * H + 0.25 * (1 - heatShare) * AP, 9);
    // Deaths an evaluator counts itself are added per tonne at the air-pollution value, not scaled by the climate rate.
    expect(one(0, av, 1e-4) - one(0)).toBeCloseTo((1e-4 * AP) / av.deaths_per_tco2e, 9);
    expect(toCommon(l, "tco2e", av)).toBeNaN();
    // A tonne's deaths count the same healthy years whatever a healthy year is worth.
    const years = (a: Record<string, number>) => toCommon(l, "tco2e", a, { air_pollution_weight: 1, extra_deaths_per_tco2e: 0, methane_share: 0.3 }) / a.uov_per_daly;
    expect(years({ ...av, uov_per_daly: 3 })).toBeCloseTo(years(av), 12);
    expect(years({ ...av, daly_per_child_death: av.daly_per_child_death * 1.5 })).toBeCloseTo(1.5 * years(av), 12);
  });

  it("a tonne's climate-driven species: warming per tonne x share of species per degree x all species, at the reader's value, discounted like the heat deaths", () => {
    const l = { ...buildLibrary([], assumptions), facts: lib.facts };
    const av = assumptionValues(assumptions);
    const best = (k: string) => { const v = fact(k) as number | { best: number }; return typeof v === "number" ? v : v.best; };
    const rows = (methane: number) => ({ air_pollution_weight: 0, extra_deaths_per_tco2e: 0, methane_share: methane });
    const species = (a: Record<string, number>, methane = 0) => (toCommon(l, "tco2e", a, rows(methane)) - toCommon(l, "tco2e", { ...a, species_existence_value: 0 }, rows(methane))) / a.uov_per_daly;
    const perTonne = best("climate.tcre_c_per_tco2") * best("nature.extinction_share_per_c") * best("nature.species_total");
    expect(perTonne).toBeGreaterThan(1e-7); expect(perTonne).toBeLessThan(1.3e-7);
    expect(species(av)).toBeCloseTo(perTonne * (1 + av.discount_rate) ** -av.climate_heat_death_delay * av.species_existence_value, 12);
    expect(species({ ...av, discount_rate: 0 })).toBeCloseTo(perTonne * av.species_existence_value, 12);
    expect(species(av, 1)).toBeCloseTo(perTonne * best("climate.methane_heat_deaths_vs_co2") * (1 + av.discount_rate) ** -best("climate.methane_heat_death_delay") * av.species_existence_value, 12);
    // It moves with the species slider only: not with the value of a life, and not at all at 0.
    expect(species({ ...av, daly_per_child_death: av.daly_per_child_death * 2 })).toBeCloseTo(species(av), 12);
    expect(species({ ...av, species_existence_value: 0 })).toBe(0);
  });

  it("the value of a species: two money anchors stay facts, and the default, set where the approaches that don't go through money meet, lies above them (docs/normalization.md 2.28)", () => {
    const av = assumptionValues(assumptions);
    const n = (k: string) => { const v = fact(`nature.${k}`) as number | { best: number }; return typeof v === "number" ? v : v.best; };
    const perIncomeYear = av.uov_per_ln_consumption / av.uov_per_daly;
    const income = n("wtp_gdp_per_person_usd_2016");
    const stated = (wtp: number) => (wtp * n("wtp_households")) / income * perIncomeYear / n("wtp_adding_up_divisor");
    // Cost: moving every threatened species one category down, per species, paid every year for good.
    const cost = n("downlisting_cost_usd_per_year") / n("threatened_species_2012") / income * perIncomeYear * (1 + av.discount_rate) / av.discount_rate;
    const high = stated(n("wtp_usd_per_household_non_charismatic"));
    expect(Number(cost.toPrecision(1))).toBe(4);
    expect(Number(high.toPrecision(1))).toBe(4000);
    // The default is the owner's choice (10 December 2026: 20,000), one edit: the constant SPECIES_DEFAULT of
    // scripts/_species-intrinsic-value.py. It lies above both money anchors, inside a range from 480 (all other life
    // worth 1% of humanity's extinction) to 1.2 million; the slider reaches a healthy year per year of evolution.
    const r = row("species_existence_value") as unknown as { value: { low: number; best: number; high: number }; slider: { high: number } };
    expect(av.species_existence_value).toBe(r.value.best);
    expect(r.value.best).toBe(20000);
    expect(r.value.low).toBe(480); expect(r.value.high).toBe(1200000);
    expect(r.value.best).toBeGreaterThan(stated(n("wtp_usd_per_household_mean")));
    expect(r.slider.high).toBeGreaterThanOrEqual(6.36e6);
    // Adding up: at the stated anchor the species listed as threatened are worth more than a year of the payers'
    // whole income (it fails the test the note states).
    expect(n("threatened_species_2012") * high).toBeGreaterThan(n("wtp_households") * 2.7 * perIncomeYear);
    // The removed slider stays removed: nature counts for its own sake, not as an existential risk.
    expect(assumptions.rows.some((x: { id: string }) => x.id === "eco_catastrophe_chance")).toBe(false);
  });

  it("land a diet change frees is one stock: the species term takes the share that returns to nature, a later food-price effect its own share, at most 1 together", () => {
    const n = (k: string) => { const v = fact(`nature.${k}`) as number | { low: number; best: number; high: number }; return typeof v === "number" ? { low: v, best: v, high: v } : v; };
    // Half of the freed land returns to nature (audit of 8 December 2026: LIFE's figures assume it all does, at once).
    expect(n("freed_land_to_nature_share").best).toBeLessThanOrEqual(1);
    expect(n("freed_land_to_nature_share").high).toBeLessThanOrEqual(1);
    expect(n("freed_land_to_cheaper_food_share").best).toBe(0);
    for (const end of ["low", "best", "high"] as const) expect(n("freed_land_to_nature_share")[end] + n("freed_land_to_cheaper_food_share")[end]).toBeLessThanOrEqual(1);
    expect(n("restoration_lag_years").best).toBeGreaterThan(0);
    // Every model with the habitat term writes it the same way, from the shared facts, so the slot is shared too.
    const diet = [...lib.models.values()].filter((m) => m.rows.some((r) => r.id === "existence_dalys_total"));
    expect(diet.length).toBeGreaterThanOrEqual(12);
    for (const m of diet) {
      const f = (id: string) => m.rows.find((r) => r.id === id)?.formula;
      expect(f("existence_dalys_total"), m.id).toBe("freed_land_to_nature_share * freed_land_ha * habitat_species_per_freed_ha * restoration_discount * $species_existence_value");
      expect(f("restoration_discount"), m.id).toBe("(1 + $discount_rate) ^ -@nature.restoration_lag_years");
      // The model's own meat mix, from the shared country (or world) fact its emissions per kilogram cite.
      expect(f("ruminant_share"), m.id).toMatch(/^@(diet_effects\.[a-z_]+_ruminant_share_of_meat|nature\.ruminant_share_of_meat)$/);
      // A year's kilogram as a share of land spared for good: ÷ the perpetuity (1 + r) / r, as a kept hectare counts.
      expect(f("habitat_species_per_kg_meat"), m.id).toBe("@nature.life_extinctions_per_kg_grain * (ruminant_share * @nature.life_ruminant_meat_vs_grain + (1 - ruminant_share) * @nature.life_other_meat_vs_grain - @nature.life_plant_protein_vs_grain) / @nature.life_species_covered * @nature.species_total * $discount_rate / (1 + $discount_rate)");
      expect(f("freed_land_to_nature_share"), m.id).toBe("min(@nature.freed_land_to_nature_share, 1 - @nature.freed_land_to_cheaper_food_share)");
      expect(f("habitat_species_per_freed_ha"), m.id).toBe("habitat_species_per_kg_meat / freed_land_ha_per_kg_meat");
      expect(f("freed_land_ha"), m.id).toMatch(/ \* freed_land_ha_per_kg_meat$/);
      expect(f("freed_land_ha_per_kg_meat"), m.id).toBe("ruminant_share * @nature.land_ha_per_kg_ruminant_meat + (1 - ruminant_share) * @nature.land_ha_per_kg_other_meat - @nature.land_ha_per_kg_legumes");
    }
  });

  it("a tco2e model must define air_pollution_weight in an ours section, reading no shared assumption", () => {
    const base = {
      id: "base", name: "Base", kind: "charity", cause: "climate",
      sections: [{ id: "conv", title: "Conversion", kind: "ours" }, { id: "eval", title: "Evaluator" }],
      rows: [{ id: "x", label: "x", value: 2, kind: "observed", explainer: "Test input." }, { id: "out", label: "out", formula: "x" },
        { id: "air_pollution_weight", section: "conv", label: "w", value: 0.5, kind: "judgment", explainer: "Test input." },
        { id: "extra_deaths_per_tco2e", section: "conv", label: "d", value: 0, kind: "judgment", explainer: "Test input." },
        { id: "methane_share", section: "conv", label: "m", value: 0, kind: "judgment", explainer: "Test input." }],
      output: { row: "out", unit: "tco2e", label: "t CO₂e per $" },
    };
    const missing = { ...base, id: "missing", rows: [...base.rows.slice(0, 2), ...base.rows.slice(3)] };
    const outside = { ...base, id: "outside", rows: [...base.rows.slice(0, 2), { ...base.rows[2], section: "eval" }, ...base.rows.slice(3)] };
    const reads = { ...base, id: "reads", rows: [...base.rows.slice(0, 2), { id: "air_pollution_weight", section: "conv", label: "w", formula: "$discount_rate" }, ...base.rows.slice(3)] };
    const l = buildLibrary([base, missing, outside, reads], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, walk(join(root, "facts")).map(read));
    expect(l.errors).toEqual(["missing: unit tco2e reads row air_pollution_weight, which the model doesn't define (docs/normalization.md 2.5)"]);
    expect(inv2b(l).violations.map(keyOf).sort()).toEqual(["outside air_pollution_weight section", "reads air_pollution_weight $discount_rate"]);
    const av: Record<string, number> = { ...assumptionValues(assumptions), lives_added: 0, species_existence_value: 0 };
    const df = (1 + av.discount_rate) ** -av.climate_heat_death_delay, h = av.climate_heat_share, tip = 1 + (fact("climate.tipping_feedback_vs_heat_deaths") as { best: number }).best;
    expect(headline(l, l.models.get("base")!, av)).toBeCloseTo(2 * av.deaths_per_tco2e * (h * tip * df * heatDeathValue() + (1 - h) * 0.5 * airPollutionDeathValue()) * av.daly_per_child_death / (fact("moral_weights.uov_per_death_under5") as number) * 1000, 9);
  });

  it("INV-10 flags a non-climate model that moves with the climate rate, and passes a climate model", () => {
    const base = {
      id: "base", name: "Base", kind: "charity", cause: "global-health",
      rows: [{ id: "x", label: "x", value: 2, kind: "observed", explainer: "Test input." }, { id: "out", label: "out", formula: "x" }],
      output: { row: "out", unit: "uov", label: "UoV per $" },
    };
    const bad = { ...base, id: "bad", rows: [...base.rows.slice(0, 1), { id: "out", label: "out", formula: "x * $deaths_per_tco2e" }] };
    const tonnes = { ...base, id: "tonnes", cause: "climate", rows: [...base.rows, { id: "air_pollution_weight", label: "w", value: 0.3, kind: "judgment", explainer: "Test input." }, { id: "extra_deaths_per_tco2e", label: "d", value: 0, kind: "judgment", explainer: "Test input." }, { id: "methane_share", label: "m", value: 0.5, kind: "judgment", explainer: "Test input." }], output: { row: "out", unit: "tco2e", label: "t CO₂e per $" } };
    const l = buildLibrary([base, bad, tonnes], { ...assumptions, common: { ...assumptions.common, benchmark: "base" } }, walk(join(root, "facts")).map(read));
    expect(l.errors).toEqual([]);
    // Methane's ozone deaths don't scale with the climate rate: proportionality is checked with the methane share at 0.
    expect(inv10(l).violations.map(keyOf)).toEqual(["bad $deaths_per_tco2e independent"]);
  });
});

describe("INV-11: evaluator-internal exchange rates", () => {
  const facts = walk(join(root, "facts")).map(read);
  const aim = (id: string, conv: Record<string, unknown>, death: Record<string, unknown>) => ({
    id, name: id, kind: "charity", cause: "global-health", owner: "ambitious-impact",
    rows: [
      { id: "doublings", label: "Years of doubled consumption", value: 10, kind: "estimate", explainer: "Test input." },
      { id: "to_dalys", label: "One year of doubled consumption to DALYs", ...conv },
      { id: "deaths", label: "Deaths averted", value: 0.1, kind: "estimate", explainer: "Test input." },
      { id: "per_death", label: "DALYs per death averted at age 0", ...death },
      { id: "out", label: "DALYs per $", formula: "doublings * to_dalys + deaths * per_death" },
    ],
    output: { row: "out", unit: "daly", label: "DALYs per $" },
    evaluator: { name: "Ambitious Impact", assumptions: { uov_per_daly: 2.3, uov_per_ln_consumption: 1 / Math.LN2, daly_per_child_death: 116.25262 / 2.3 } },
  });
  const ours = aim("ours", { formula: "ln(2) * $uov_per_ln_consumption / $uov_per_daly" },
    { formula: "@moral_weights.uov_per_death_under5 * $life_value_multiplier / $uov_per_daly", published: 33.07, explainer: "Changed for consistency: AIM's own figure is 33.07." });
  const theirs = aim("theirs", { formula: "1 / $uov_per_daly" }, { value: 33.07, kind: "estimate", explainer: "AIM's figure." });
  const l = buildLibrary([ours, theirs], { ...assumptions, common: { ...assumptions.common, benchmark: "ours" } }, facts);

  it("flags AIM's own income-to-DALY rate and DALYs per death, and passes the shared ones", () => {
    expect(l.errors).toEqual([]);
    expect(inv11(l).violations.map(keyOf).sort()).toEqual(["theirs per_death death-value", "theirs to_dalys income-to-daly"]);
  });

  it("the shared versions move with the sliders; the evaluator view keeps AIM's numbers", () => {
    const av = assumptionValues(assumptions);
    const m = l.models.get("ours")!;
    const h = headline(l, m, av);
    expect(headline(l, m, { ...av, uov_per_ln_consumption: av.uov_per_ln_consumption * 1.5 })).toBeGreaterThan(h);
    expect(headline(l, m, { ...av, daly_per_child_death: av.daly_per_child_death * 1.5 })).toBeGreaterThan(h);
    // Evaluator view: 10 / 2.3 + 0.1 * 33.07 DALYs per dollar.
    expect(headline(l, m, av, {}, "evaluator")).toBeCloseTo((10 / 2.3 + 0.1 * 33.07) * 1000, 6);
  });
});

// INV-29 on the real library: a probe of one of our own models reading a non-lead evaluator's figure is
// flagged; the model of that evaluator itself, reading its own figure, is not.
describe("INV-29: a charity's figure is read at its lead evaluator", () => {
  const fk = raws.find((m) => m.id === "farmkind-charityevals") as unknown as { rows: { id: string; formula?: string }[] } & Record<string, unknown>;
  const probe = JSON.parse(JSON.stringify({ ...fk, id: "farmkind-inv29-probe" }));
  const row = probe.rows.find((r: { id: string }) => r.id === "value_destinations");
  row.formula = row.formula.replace("#charityevals:the-humane-league", "#ace:the-humane-league");
  const l = buildLibrary([...raws, probe] as never[], assumptions, walk(join(root, "facts")).map(read), walk(join(root, "charities")).map(read), read(join(root, "owners.json")));
  const flagged = inv29(l).violations;
  it("flags an own model reading ACE's figure where our own leads", () =>
    expect(flagged.some((v) => v.model === "farmkind-inv29-probe" && v.where === "#ace:the-humane-league")).toBe(true));
  it("lets an evaluator's model read its own figures", () =>
    expect(flagged.filter((v) => v.model === "animal-charity-evaluators-charityevals" || v.model === "givewell-charityevals")).toEqual([]));
});
