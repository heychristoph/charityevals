import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { comparableNames, comparisons, lintModel } from "./lint";
import { filled, load as loadAll, root, templateFiles } from "./test-library";

const files = templateFiles();
const load = (raw: Record<string, unknown>) => {
  const { lib, models } = loadAll(raw);
  return { lib, m: models[0] };
};

describe("build-cea templates", () => {
  for (const [name, raw] of Object.entries(files)) {
    it(`${name}: skeleton loads and only its placeholders fail`, () => {
      const { lib, m } = load(raw);
      expect(lib.errors.filter((e) => e.startsWith(raw.id as string))).toEqual([]);
      const high = lintModel(lib, m).filter((f) => f.severity === "high");
      expect(high.length).toBeGreaterThan(0);
      expect(high.every((f) => f.code === "placeholder")).toBe(true);
    }, 60_000);
    it(`${name}: filled in, it passes`, () => {
      const { lib, m } = load(filled(raw));
      expect(lintModel(lib, m).filter((f) => f.severity === "high")).toEqual([]);
    }, 60_000);
  }
});

type Raw = Record<string, unknown>;
type Row = Record<string, unknown>;
const withRow = (raw: Raw, id: string, patch: Row) => ({ ...raw, rows: (raw.rows as Row[]).map((r) => (r.id === id ? { ...r, ...patch } : r)) });
const without = (raw: Raw, id: string) => ({ ...raw, rows: (raw.rows as Row[]).filter((r) => r.id !== id) });
const codes = (raw: Raw) => {
  const { lib, m } = load(raw);
  return lintModel(lib, m).filter((f) => f.severity !== "low").map((f) => `${f.code}:${f.row ?? ""}`);
};

describe("lint", () => {
  const base = () => filled(files["corporate-campaign"]);

  it("flags a sourced input without a URL", () => {
    expect(codes(withRow(base(), "animals_per_year", { source: { title: "somewhere" } }))).toContain("source:animals_per_year");
  });
  it("flags a model counting public-money tonnes without the money's cost to its payers (normalization.md 2.23)", () => {
    const raw = filled(files["policy-research-meta-climate"]);
    const won = withRow(raw, "tonnes_per_year_if_won", { formula: "@climate.ira_45q_capture_tco2_per_year", value: undefined, kind: undefined, source: undefined });
    expect(codes(won)).toContain("public-money:tonnes_per_year_if_won");
    const netted = withRow(won, "public_usd_per_year", { formula: "tonnes_per_year_if_won * @climate.q45_credit_usd_per_tco2" });
    expect(codes(netted)).not.toContain("public-money:tonnes_per_year_if_won");
    expect(codes(withRow(netted, "public_payer_uov_per_dollar", { formula: "1 / @united_states.ce_expenditure_per_person_2024" }))).toContain("public-money:public_cost_uov");
  });
  it("flags an unmodelled_benefits_adj row without the side-effect tag, and accepts one weighted through its components", () => {
    const raw = filled(files["direct-health"]);
    expect(codes(raw)).not.toContain("side-effect-tag:unmodelled_benefits_adj");
    const untagged = withRow(raw, "unmodelled_benefits_adj", { side_effect: undefined });
    expect(codes(untagged)).toContain("side-effect-tag:unmodelled_benefits_adj");
    const rows = [...(untagged.rows as Row[])];
    rows.splice(rows.findIndex((r) => r.id === "unmodelled_benefits_adj"), 0, { id: "ue_spill", section: "adjustments", label: "Spillover", format: "percent", value: { low: 0, best: 0.05, high: 0.1 }, kind: "judgment", side_effect: "added", explainer: "A side effect with a rationale long enough to pass the lint check." });
    const sum = rows.map((r) => (r.id === "unmodelled_benefits_adj" ? { ...r, formula: "ue_spill", value: undefined } : r));
    expect(codes({ ...untagged, rows: sum })).not.toContain("side-effect-tag:unmodelled_benefits_adj");
  });
  it("flags magic numbers in formulas", () => {
    expect(codes(withRow(base(), "outcome_total", { formula: "animals_affected_per_year * discounted_years * sads_per_animal_year * total_adj * 0.7" }))).toContain("magic-number:outcome_total");
  });
  it("flags an adjustment that never reaches the result", () => {
    expect(codes(withRow(base(), "total_adj", { formula: "counterfactual_adj * attribution_share * implementation_adj" }))).toContain("unapplied:evidence_adj");
  });
  it("accepts a canonical adjustment kept as a summary of branch adjustments", () => {
    const raw = withRow(base(), "total_adj", { formula: "a_evidence_adj * counterfactual_adj * attribution_share * implementation_adj" });
    const rows = [...(raw.rows as Row[])];
    rows.splice(rows.findIndex((r) => r.id === "total_adj"), 0, { id: "a_evidence_adj", section: "adjustments", label: "Evidence adjustment, branch A", value: { low: 0.5, best: 0.7, high: 0.9 }, kind: "judgment", explainer: "Branch A's own evidence adjustment, with a rationale long enough to pass the lint check." });
    expect(codes({ ...raw, rows })).not.toContain("unapplied:evidence_adj");
  });
  it("flags out-of-bounds canonical values", () => {
    expect(codes(withRow(base(), "counterfactual_adj", { value: 1.4 }))).toContain("bounds:counterfactual_adj");
  });
  it("flags a judgment without a range", () => {
    expect(codes(withRow(base(), "evidence_adj", { value: 0.7 }))).toContain("range:evidence_adj");
  });
  it("flags a missing canonical row", () => {
    expect(codes(without(base(), "attribution_share_shared"))).toContain("required-row:attribution_share_shared");
  });

  // The site's one way (docs/normalization.md 2.7-2.11).
  const typed = (id: string, value: unknown, kind = "judgment") => ({ formula: undefined, value, kind, explainer: "Typed in by the builder, with a rationale long enough to pass the rationale check." });
  it("flags a won reform's own years instead of a @reform_speedup fact", () => {
    expect(codes(withRow(base(), "years_of_impact", typed("years_of_impact", { low: 4, best: 15, high: 36 })))).toContain("shared:years_of_impact");
  });
  it("flags pledges kept not read from the shared fulfilment rate", () => {
    expect(codes(withRow(base(), "implementation_adj", typed("implementation_adj", { low: 0.6, best: 0.8, high: 0.95 })))).toContain("shared:implementation_adj");
  });
  it("accepts a ranged judgment for a chicken change that is no pledge, named positively, and only then", () => {
    const judged = withRow(base(), "implementation_adj", typed("implementation_adj", { low: 0.6, best: 0.8, high: 0.95 }));
    const ovo = withRow(judged, "sads_per_animal_year", { formula: "@sad_factors.sads_per_male_chick_cull_averted" });
    expect(codes(ovo)).not.toContain("shared:implementation_adj");
    const mixed = withRow(judged, "sads_per_animal_year", { formula: "@sad_factors.sads_per_male_chick_cull_averted + @sad_factors.sads_per_hen_year_cage_to_aviary" });
    expect(codes(mixed)).toContain("shared:implementation_adj");
    const typedSads = withRow(judged, "sads_per_animal_year", typed("sads_per_animal_year", { low: 10, best: 17, high: 29 }));
    expect(codes(typedSads)).toContain("shared:implementation_adj");
  });
  it("checks a branch-summary implementation_adj on its branches (explore-then-pick ideas, I11)", () => {
    const summary = withRow(base(), "implementation_adj", { formula: "b_implementation_adj", value: undefined, kind: undefined, label: "Share carried out as intended, the outcome-weighted average of the branches, for reading only", explainer: "The outcome-weighted average of the branches, for reading only." });
    const branch = (sads: string) => {
      const rows = [...(summary.rows as Row[])];
      const at = rows.findIndex((r) => r.id === "implementation_adj");
      rows.splice(at, 0,
        { id: "b_sads_per_animal_year", section: "effect", label: "Branch B: SADs per animal", formula: sads, explainer: "Branch B's shared figure." },
        { id: "b_implementation_adj", section: "adjustments", label: "Branch B: share carried out", value: { low: 0.5, best: 0.7, high: 0.9 }, kind: "judgment", explainer: "Branch B's own delivery share, with a rationale long enough to pass the lint check." });
      return { ...summary, rows };
    };
    expect(codes(branch("@sad_factors.sads_per_shrimp_stunned"))).not.toContain("shared:implementation_adj");
    expect(codes(branch("@sad_factors.sads_per_hen_year_cage_to_aviary"))).toContain("shared:implementation_adj");
  });
  it("keeps the shared-figure checks on other canonical rows of a branch model", () => {
    const summary = withRow(base(), "years_of_impact", { formula: "b_years_of_impact", label: "Years counted, the outcome-weighted average of the branches, for reading only", explainer: "The outcome-weighted average of the branches, for reading only." });
    const rows = [...(summary.rows as Row[])];
    rows.splice(rows.findIndex((r) => r.id === "years_of_impact"), 0, { id: "b_years_of_impact", section: "effect", label: "Branch B: years counted", value: { low: 4, best: 15, high: 36 }, kind: "judgment", explainer: "Typed in by the builder, with a rationale long enough to pass the rationale check." });
    expect(codes({ ...summary, rows })).toContain("shared:years_of_impact");
  });
  it("accepts implementation_adj = 1 for observed switches only, not a typed rate", () => {
    expect(codes(withRow(base(), "implementation_adj", { formula: "1" }))).not.toContain("shared:implementation_adj");
    expect(codes(withRow(base(), "implementation_adj", { formula: "0.9" }))).toContain("shared:implementation_adj");
  });
  it("flags a SADs figure typed in instead of the shared per-change figure", () => {
    expect(codes(withRow(base(), "sads_per_animal_year", typed("sads_per_animal_year", 12, "estimate")))).toContain("shared:sads_per_animal_year");
  });
  it("flags a ced row whose SAD version isn't the figure's", () => {
    expect(codes(withRow(base(), "sads_per_animal_year", { formula: "@sad_factors.sads_per_broiler_bcc" }))).toContain("sad-version:ced_chicken");
  });
  it("flags a missing estimate_basis, and a past average without the next-dollar slider", () => {
    expect(codes({ ...base(), estimate_basis: undefined })).toContain("estimate-basis:");
    // Neither branch reads the next-dollar slider (the compliance cost's donor steps mirror the animals').
    expect(codes(withRow(withRow(base(), "sads_per_donor_dollar", { formula: "sads_per_dollar * donor_cost_share" }), "compliance_uov_per_donor_dollar", { formula: "compliance_uov / cost_total * donor_cost_share" }))).toContain("estimate-basis:");
    expect(codes({ ...base(), estimate_basis: "unit_cost" })).toContain("estimate-basis:marginal_vs_past_average");
  });
  it("flags a model without the date it was built", () => {
    expect(codes({ ...base(), source: { publisher: "charityevals", title: "x", url: "https://charityevals.org/x", retrieved: "2026-01-01" } })).toContain("published:");
  });
  it("flags a typed currency rate", () => {
    const raw = base();
    const rows = [...(raw.rows as Row[]), { id: "fx_dkk_per_usd", section: "cost", label: "DKK per USD", value: 6.9, kind: "observed", source: { url: "https://example.org", retrieved: "2026-01-01", page: "1" }, explainer: "A typed rate." }];
    expect(codes({ ...raw, rows })).toContain("fx:fx_dkk_per_usd");
  });
  it("diet change: flags a meal figure rebuilt from a meat mix and a missing production response", () => {
    const d = filled(files["diet-change"]);
    expect(codes(withRow(d, "sads_per_meal", typed("sads_per_meal", 0.19, "estimate")))).toContain("shared:sads_per_meal");
    expect(codes(withRow(d, "production_response", typed("production_response", 1)))).toContain("shared:production_response");
  });
  it("wellbeing: flags a household size not read from the place's fact", () => {
    const w = filled(files.wellbeing);
    expect(codes(withRow(w, "household_size", typed("household_size", 5.3, "estimate")))).toContain("shared:household_size");
  });
  it("direct health: flags a death not valued at its age band", () => {
    const d = filled(files["direct-health"]);
    expect(codes(withRow(d, "value_per_death", { formula: "@moral_weights.uov_per_death_over5 * $life_value_multiplier" }))).toContain("age-band:value_per_death");
    expect(codes(withRow(d, "value_per_death", typed("value_per_death", 100)))).toContain("shared:uov_deaths");
  });

  // Missing data (docs/normalization.md 2.12): one marker per branch, the slider or 1 with a reason.
  const sev = (raw: Raw) => {
    const { lib, m } = load(raw);
    return lintModel(lib, m).filter((f) => f.severity !== "low").map((f) => `${f.severity} ${f.code}:${f.row ?? ""}`);
  };
  const measured = { formula: "1", explainer: "The charity's own count of doses delivered, monitored by an independent survey, meets the effect of trials of the same intervention delivered the same way." };
  it("missing data: a measured branch may be 1, with its reason", () => {
    const d = filled(files["direct-health"]);
    expect(codes(withRow(d, "missing_data_adj", measured)).filter((c) => c.startsWith("missing-data"))).toEqual([]);
    expect(codes(withRow(d, "missing_data_adj", { formula: "1", explainer: "Measured." }))).toContain("missing-data:missing_data_adj");
  });
  it("missing data: a branch whose reach or effect is all judgment reads the slider", () => {
    const d = withRow(filled(files["direct-health"]), "missing_data_adj", measured);
    const guessed = withRow(withRow(d, "people_reached", typed("people_reached", { low: 50000, best: 100000, high: 200000 })), "years_of_coverage", typed("years_of_coverage", { low: 1, best: 2, high: 3 }));
    expect(codes(guessed)).toContain("missing-data:missing_data_adj");
    const c = withRow(filled(files["corporate-campaign"]), "missing_data_adj", measured);
    expect(codes(c).filter((x) => x.startsWith("missing-data"))).toEqual([]);
  });
  it("missing data: the marker is the shared slider or 1, nothing else", () => {
    expect(codes(withRow(base(), "missing_data_adj", typed("missing_data_adj", { low: 0.3, best: 0.5, high: 0.8 })))).toContain("missing-data:missing_data_adj");
  });
  it("missing data: the proxy rows and borrowed medians are retired, medium only for models built before the rule", () => {
    const raw = base();
    const rows = [...(raw.rows as Row[]), { id: "proxy_peer_result", section: "adjustments", label: "Peers' result", formula: "#givedirectly", explainer: "The old proxy row." }];
    const borrowed = withRow(raw, "evidence_adj", { formula: "median(#givedirectly, #givedirectly)", value: undefined });
    expect(sev({ ...raw, rows })).toContain("high proxy:proxy_peer_result");
    expect(sev(borrowed)).toContain("high borrowed:evidence_adj");
    const old = { ...without(raw, "missing_data_adj"), source: { ...(raw.source as Row), published: "2026-11-01" } };
    expect(sev(withRow(old, "total_adj", { formula: "evidence_adj * counterfactual_adj * attribution_share * implementation_adj" }))).toContain("medium required-row:missing_data_adj");
    expect(sev(withRow(without(raw, "missing_data_adj"), "total_adj", { formula: "evidence_adj * counterfactual_adj * attribution_share * implementation_adj" }))).toContain("high required-row:missing_data_adj");
  });
  it("thinness counted once: an evidence adjustment whose only reason is that nothing measures the effect", () => {
    const raw = withRow(base(), "missing_data_adj", { formula: "$missing_data_discount", value: undefined });
    const ev = (explainer: string) => withRow(raw, "evidence_adj", { value: { low: 0.5, best: 0.7, high: 0.9 }, kind: "judgment", formula: undefined, explainer });
    expect(codes(ev("Our judgment, with no reference class: the pain spared per animal is a reasoned guess, not measured."))).toContain("evidence-twice:evidence_adj");
    expect(codes(ev("Our judgment: the trials are mostly short and self-reported, often students in one session; 0.7, from 0.5 to 0.9."))).not.toContain("evidence-twice:evidence_adj");
    expect(codes(ev("Our judgment about the counts only (that the outcome isn't measured is the missing-data step): the count is the charity's own and unaudited."))).not.toContain("evidence-twice:evidence_adj");
  });
  it("new charities valued at charities like them, not at a cause's portfolio of established ones", () => {
    const raw = JSON.parse(readFileSync(join(root, "models/animal-welfare/ai-first-animal-incubator-charityevals.json"), "utf8")) as Raw;
    expect(codes(raw)).not.toContain("founded-destination:value_destinations");
    expect(codes(withRow(raw, "value_destinations", { formula: "#cause:animal-welfare" }))).toContain("founded-destination:value_destinations");
  }, 120_000);
});

describe("site text never compares", () => {
  const names = comparableNames([
    { id: "save-the-children", name: "Save the Children (UK)" }, { id: "miri", name: "Machine Intelligence Research Institute" },
    { id: "nti", name: "Nuclear Threat Initiative" }, { id: "irap", name: "International Refugee Assistance Project (IRAP)" },
    { id: "givewell", name: "GiveWell" }, { id: "givedirectly", name: "GiveDirectly" },
  ], ["givewell"]);
  it("flags comparisons with peers, medians, averages and other charities", () => {
    for (const text of [
      "It is about eight times its peers because it moves sixteen dollars per dollar.",
      "That is 0.23× the global-health median.",
      "It comes to 0.003 years, far below the site's global-health median because the help goes to US households.",
      "far below the median animal charity because care for individual dogs reaches few animals",
      "It is higher than GiveWell's top charities.",
      "It is under a tenth of its cause's median, close to METR's.",
      "about twice charityevals' Save the Children model",
      "close to our Common Cause and FairVote models",
      "The result is about 320 times lower than the Nuclear Threat Initiative's.",
      "MIRI's own adjustments are close to NTI's.",
      "a little over twice the site's global-health median and about three times IRAP's legal services",
      "That is far below the site's other wellbeing and global-health models.",
      "It is far below the global-health charities on the site.",
      "it sits above the charities it funds, not among typical global-health programmes",
      "because the site's climate charities rank far below its global-health charities",
      "a dollar to animal welfare counts far less than a dollar to malaria nets",
      "about half the middle of the site's global-health charities",
      "The result is under a tenth of the median for this cause.",
      "with GovAI's model as the closest peer",
      "It is one of the most cost-effective charities.",
    ]) expect(comparisons(text, names), text).not.toEqual([]);
  });
  it("passes the model's own statements", () => {
    for (const text of [
      "Twice the dose halves the cases, at three times the cost of a net.",
      "The rest get the median learning gain of randomised education evaluations.",
      "The next dollar does less than the average did, since an organisation pursues its best opportunities first.",
      "The climate coverage, valued at the site's own average for a dollar of climate work, adds almost nothing.",
      "The model was built with a climate branch that reads the site's climate average.",
      "Compliance costs aren't counted, as in the site's other policy models.",
      "This page shows Bayelsa, the median location.",
      "Save the Children UK says it mobilised more than 200 civil-society organisations.",
      "Law firms gave $31 million of pro bono work, about as much as the organisation spent.",
      "Events and peer groups ease isolation; the hereditary peers were removed from the Lords.",
      "Versus Arthritis is credited with the UK's share of research times UK charities' share of UK research.",
      "Where shifted money would otherwise have gone (one times GiveDirectly, from 0 to 3 times).",
      "The payers consume two and a half times the UK average.",
      "Our figure is lower than GiveWell's because we discount for age.",
      "Newborns of low birth weight are among the most likely to die.",
      "The result is about 0.11 years of healthy life per $1,000, over nine tenths of it the cash.",
    ]) expect(comparisons(text, names), text).toEqual([]);
  });
});

// An idea no charity runs yet (build-idea-cea): the family's skeleton with the idea rows of
// .claude/skills/build-idea-cea/references/idea-rows.json, filled in the way a builder would.
describe("idea models (theoretical, no charity runs them)", () => {
  const ideaRows = JSON.parse(readFileSync(join(root, ".claude/skills/build-idea-cea/references/idea-rows.json"), "utf8")) as { rows: Row[]; remove: string[]; total_adj_factor: string; reach_factor: string; reach_factor_into: Record<string, string> };
  const asIdea = (raw: Raw): Raw => {
    const fill = (r: Row): Row => ({
      ...r,
      explainer: String(r.explainer ?? "").replace(/IDEA: ?/g, "") + " Filled in for the test with a rationale long enough to pass.",
      ...(r.source ? { source: { ...(r.source as Row), title: String((r.source as Row).title).replace(/IDEA: ?/g, ""), url: String((r.source as Row).url).replace("https://example.org/IDEA", "https://example.org/source"), quote: "a quote" } } : {}),
    });
    const reach = ideaRows.reach_factor_into[raw.template as string];
    let rows = (raw.rows as Row[]).filter((r) => !ideaRows.remove.includes(r.id as string));
    for (const r of ideaRows.rows.map(fill)) {
      const at = rows.findIndex((x) => x.id === r.id);
      if (at >= 0) rows[at] = r;
      else rows.splice(rows.findIndex((x) => x.id === (r.section === "cost" ? "total_expenses" : r.section === "reach" ? reach : "total_adj")), 0, r);
    }
    rows = rows.map((r) =>
      r.id === "total_adj" ? { ...r, formula: `${r.formula} * ${ideaRows.total_adj_factor}` }
      : r.id === reach ? { ...r, formula: `${r.formula} * ${ideaRows.reach_factor}` }
      : r.id === "sads_per_donor_dollar" ? { ...r, formula: "sads_per_dollar * donor_cost_share" }
      : r.id === "compliance_uov_per_donor_dollar" ? { ...r, formula: "compliance_uov / cost_total * donor_cost_share" } : r);
    return { ...raw, estimate_basis: "marginal", theoretical: { reason: "An idea for a new charity that no one runs yet.", url: "https://example.org/idea", checked: "2026-11-28" }, rows };
  };
  const idea = () => asIdea(filled(files["corporate-campaign"]));
  const ideaCodes = (raw: Raw) => codes(raw).filter((c) => c.startsWith("idea:") || c.startsWith("theoretical:") || c.startsWith("placeholder:"));

  it("an idea built from the skeleton and the idea rows passes", () => {
    expect(ideaCodes(idea())).toEqual([]);
    const { lib, m } = load(idea());
    expect(lintModel(lib, m).filter((f) => f.severity === "high")).toEqual([]);
  });
  it("a charityevals model of a running charity is never theoretical", () => {
    expect(ideaCodes({ ...idea(), theoretical: { reason: "r", runs: "It runs the programme in Kenya today.", url: "https://example.org/x", checked: "2026-11-28" } })).toContain("theoretical:");
  });
  it("an idea's dollar is a forecast", () => {
    expect(ideaCodes({ ...idea(), estimate_basis: "unit_cost" })).toContain("idea:");
  });
  it("the new charity's success is the one shared chance, its closing drawn as one event, once", () => {
    expect(ideaCodes(withRow(idea(), "organisation_success", { single_event: undefined }))).toContain("idea:");
    expect(ideaCodes(withRow(idea(), "scale_share_if_running", { formula: "0.7" }))).toContain("idea:");
    expect(ideaCodes(withRow(idea(), "scale_share_if_running", { formula: "@meta.success_chance_new_org / @new_charity.survival_chance", single_event: true }))).toContain("idea:");
    // The reach factor without the division by survival counts the closing twice.
    expect(ideaCodes(withRow(idea(), "scale_share_if_running", { formula: "@meta.success_chance_new_org" }))).toContain("idea:scale_share_if_running");
    // A second survival event.
    expect(ideaCodes(withRow(idea(), "implementation_adj", { formula: "@new_charity.survival_chance", value: undefined, kind: undefined, source: undefined, single_event: true }))).toContain("idea:");
    // Another success step than the shared one.
    expect(ideaCodes(withRow(idea(), "success_adj", { formula: "organisation_success" }))).toContain("idea:success_adj");
  });
  it("every branch of an idea is thin", () => {
    expect(ideaCodes(withRow(idea(), "missing_data_adj", { formula: "1", explainer: "Measured, says the builder, with a rationale long enough to pass the check." }))).toContain("idea:missing_data_adj");
  });
  it("counts the shared years and leaves no idea-row placeholder", () => {
    expect(ideaCodes(withRow(idea(), "years_counted", { formula: "5" }))).toContain("idea:");
    expect(ideaCodes(withRow(idea(), "variable_costs_later_years", { explainer: "IDEA: the costs that grow with the work, left as the skeleton has it." }))).toContain("placeholder:variable_costs_later_years");
  });
  it("reads the shared growth into the full budget", () => {
    const typed = { formula: undefined, domain: "share", value: { low: 0.6, best: 0.8, high: 1 }, kind: "judgment", source: { title: "A template", url: "https://example.org/source", retrieved: "2026-11-28" } };
    expect(ideaCodes(withRow(idea(), "later_years_scale_share", typed))).toContain("idea:later_years_scale_share");
    expect(ideaCodes(withRow(idea(), "later_years_scale_share", { ...typed, kind: "estimate" }))).not.toContain("idea:later_years_scale_share");
  });
});
