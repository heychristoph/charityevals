// Mechanical checks for charityevals' own models (the build-cea / audit-cea skills). They enforce
// the house rules that can be checked without judgment: the model follows its template family,
// every number on the path to the result is a sourced fact, a shared assumption, or a labelled
// judgment with a range and a reason, formulas carry no unexplained constants, and the canonical
// rows sit inside plausible bounds. `npm run check` fails on any high-severity finding.
import { parse, type Node } from "./expr";
import { assumptionValues, compute, hasRange, isCharityRef, readsAsDestination, type Library, type ResolvedModel } from "./model";
import { MOVED_MONEY_SECTION, SUCCESS_ADJUSTMENT_FORMULA, SUCCESS_FACT, sameFormula } from "./moved-money";
import { rowsFeeding } from "./sensitivity";
import { bridgesOf } from "./bridges";
import { CLIMATE_REQUIRED, MOBILISER_ROW, SAD_FACT_VERSION, TEMPLATES, allowedUnits, perDollarIds, type Family } from "./templates";

/** Does a row read `ref` ($assumption, or @fact; a trailing `.` or `_` is a prefix), itself or
 * through the rows it is computed from? */
function readsRef(m: ResolvedModel, row: string, ref: string): boolean {
  const name = ref.slice(1);
  const prefix = /[._]$/.test(name);
  const hit = (xs: string[]) => xs.some((x) => (prefix ? x.startsWith(name) : x === name));
  return [...upstream(m, row)].some((id) => {
    const r = m.byId.get(id);
    return !!r && (ref.startsWith("$") ? hit(r.assumptionDeps) : hit(r.factDeps));
  });
}

/** Shared tonnes of a win that public money buys, and the shared facts for that money (any one of them read
 * counts: the household rebates are netted as money to households, docs/normalization.md 2.23). */
export const PUBLIC_MONEY_WINS: Record<string, string[]> = {
  "climate.ira_tco2e_per_year_2030": ["climate.ira_public_cost_usd_per_year", "climate.ira_home_electrification_rebates_usd"],
  "climate.ira_45q_capture_tco2_per_year": ["climate.q45_credit_usd_per_tco2"],
};

const MARGINAL = "marginal_vs_past_average";
const MISSING = "missing_data_discount";
/** Models built before the missing-data rule of docs/normalization.md 2.12 (published before this date)
 * keep their proxy rows until rebuilt: their missing-data findings are medium, not high. */
export const MISSING_DATA_RULE_DATE = "2026-11-04";
const squash = (f: string) => f.replace(/\s+/g, "");

export type Severity = "high" | "medium" | "low";
export type Finding = { severity: Severity; code: string; row?: string; message: string; fix: string };

/** Constants a formula may contain without a row of their own: identities, halves (triangle areas),
 * percent/thousand/hundred-thousand (rates per 100,000)/million scaling, and calendar conversions.
 * Everything else is a magic number. */
export const ALLOWED_LITERALS = new Set([0, 1, 0.5, 100, 1000, 1e5, 1e6, 12, 52, 365, 365.25, 1e-6]);

const MIN_EXPLAINER = 60;
/** An evidence adjustment's reason that is only "nothing measures this" (the missing-data step's question). */
export const NO_STUDY = /\b(no (study|trial|evaluation|outcome study|reference class)|not measured|unmeasured|reasoned guess|(is|are) (a |our )?judg(e)?ments?\b|judged (from|with)|no count|not a count|not counted)/i;
/** The explainer already says thinness is the missing-data step's question, and what this row is about instead. */
export const SAYS_MISSING_STEP = /missing[- ]data step|missing_data_discount/i;
/** A named study or bias whose validity an evidence adjustment can discount. */
export const STUDY_ANCHOR = /\b(anchored on|stud(y|ies) (of|find|found)|trials? (of|elsewhere|find|found)|from (the |psychosocial |focused )?trials|meta-analys|reviews? (of|find|found)|cochrane|cohorts?|case series|observational|self-report|publication bias|small (trials|studies)|ex-ante|projection|microsimulation|modell?ed|disease models|survey figures|extrapolat|internal validity|external validity|untested|independent trackers|selection|before-after)/i;
const STALE_MONTHS = 18;

/** Every numeric constant in a formula, in order (shared with src/engine/invariants.ts INV-4). */
export function literals(n: Node | undefined, out: number[] = []): number[] {
  if (!n) return out;
  if (n.type === "num") out.push(n.value);
  else if (n.type === "neg") literals(n.arg, out);
  else if (n.type === "bin") { literals(n.left, out); literals(n.right, out); }
  else if (n.type === "call") n.args.forEach((a) => literals(a, out));
  return out;
}

/** SAD facts for changes that are no pledge (a hatchery's switch, a silkworm rearer's practices, a slaughter plant fixing the
 * handling failures its records show; not a company's promise): no shared
 * record of pledges kept applies, so implementation_adj may be a ranged judgment. Each is named here on purpose. */
const NO_PLEDGE_RATE = ["sad_factors.sads_per_male_chick_cull_averted", "sad_factors.sads_per_layer_cockerel_reared", "sad_factors.sads_per_silkworm_disease_death",
  "sad_factors.sads_per_livestock_slaughter_gap_closed", "sad_factors.sads_per_poultry_slaughter_gap_closed", "sad_factors.sads_per_pangasius_stunned"];
/** SAD facts whose changes the shared fulfilment rates track (cage-free and broiler pledges). */
const PLEDGE_TRACKED = ["sad_factors.sads_per_hen_year_", "sad_factors.sads_per_broiler_"];

/** Every row the given row reads, directly or through other rows. */
function upstream(m: ResolvedModel, id: string): Set<string> {
  const seen = new Set<string>();
  const walk = (r: string) => {
    if (seen.has(r)) return;
    seen.add(r);
    m.byId.get(r)?.deps.forEach(walk);
  };
  walk(id);
  return seen;
}

function monthsSince(date: string, today: Date): number | undefined {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return undefined;
  return (today.getFullYear() - d.getFullYear()) * 12 + today.getMonth() - d.getMonth();
}

/** An input kept for the reader, not the result: its explainer says it is context (a cross-check, a figure
 * shown for reference), so the unused-row finding skips it. */
export const CONTEXT_ONLY = /\bcontext\b|\bfor reference\b|\bcross-?check\b|\bnot used in the (result|calculation|chain)\b|\bdoes(?: not|n['’]t) feed\b|\bnot on the (result['’]s )?path\b|\bfor (the )?reader\b/i;

/** `templateRows`: the row ids of the model's family skeleton (src/engine/template-files.ts). A row the
 * skeleton has stays in the model even where it doesn't feed the result (a branch at 0, a context figure
 * such as a household's size or the hectares protected), so it isn't flagged unused. */
export type LintOptions = { templateRows?: ReadonlySet<string> };

/** The shared figures every idea model reads (facts/new_charity.json, facts/meta.json; build-idea-cea). One
 * chance of success for every new organisation (SUCCESS_FACT); a direct idea draws only the closing as one
 * event (IDEA_SURVIVAL) and takes the rest of the chance as a share of its reach. */
export const IDEA_SURVIVAL = "new_charity.survival_chance";
export const IDEA_YEARS = "new_charity.years_counted";
/** The shared growth of a new charity into its full budget: later_years_scale_share reads it, or a sourced
 * estimate from the idea write-up's own plan replaces it. */
export const IDEA_SCALE_SHARE = "new_charity.later_years_scale_share";

type Add = (severity: Severity, code: string, message: string, fix: string, row?: string) => void;

/** An idea no charity runs yet (`theoretical` without `runs`; build-idea-cea): its dollar is a forecast
 * (`marginal`), it reads the one shared chance that a new organisation succeeds, with one success step drawn
 * as a single event (the meta step's, or a direct idea's survival), the shared years counted, every branch is
 * thin (no charity has data yet), and no running charity's model shares its charity record. */
function lintIdea(lib: Library, m: ResolvedModel, path: Set<string>, add: Add) {
  if (m.estimate_basis && m.estimate_basis !== "marginal")
    add("high", "idea", `an idea model's estimate_basis is ${m.estimate_basis}`, `Set "estimate_basis": "marginal": an idea's dollar is a forecast of the new charity's first years, never a past average or a price already paid.`);
  const onPath = m.rows.filter((r) => path.has(r.id));
  const reads = (f: string) => onPath.filter((r) => r.factDeps.includes(f));
  if (!reads(SUCCESS_FACT).length)
    add("high", "idea", `no row on the result's path reads @${SUCCESS_FACT}`, `Every new organisation takes the one shared chance of success: a direct idea through scale_share_if_running = @${SUCCESS_FACT} / @${IDEA_SURVIVAL} in its reach, a money-moved or careers idea through the shared success step (build-idea-cea references/idea-rows.md).`);
  const events = [...reads(SUCCESS_FACT), ...reads(IDEA_SURVIVAL)].filter((r) => r.single_event);
  const direct = reads(IDEA_SURVIVAL);
  if (!events.length)
    add("high", "idea", "the new charity's success isn't drawn as one event", `Mark the success step's chance (organisation_success) "single_event": true: the charity keeps going or it doesn't (docs/normalization.md 2.18).`);
  if (direct.length && reads(SUCCESS_FACT).some((r) => r.single_event))
    add("high", "idea", "two success steps: the shared success chance drawn as an event and the survival chance", `Keep one: a direct idea draws @${IDEA_SURVIVAL} and takes @${SUCCESS_FACT} only in scale_share_if_running; a meta idea the shared step alone.`);
  if (direct.length) {
    // The split's three rows, as idea-rows.json has them: the reach factor divides the shared chance by the
    // survival drawn, so the closing is counted once; one survival event; the shared success step.
    const factor = `@${SUCCESS_FACT} / @${IDEA_SURVIVAL}`;
    const meta = reads(SUCCESS_FACT);
    if (meta.length !== 1 || !sameFormula(meta[0].formula, factor) || meta[0].section !== "reach")
      add("high", "idea", `the shared chance of success enters other than as the reach factor ${factor}`, `Read @${SUCCESS_FACT} once, in scale_share_if_running = ${factor} (reach section), multiplying the family's reach total: without the division the closing counts twice.`, meta[0]?.id);
    const survivals = direct.filter((r) => r.single_event);
    if (survivals.length !== 1 || survivals[0].id !== "organisation_success" || direct.length !== survivals.length + direct.filter((r) => r.id === "scale_share_if_running").length)
      add("high", "idea", `the survival chance is read by ${direct.map((r) => r.id).join(", ")}`, `Draw it once: organisation_success = @${IDEA_SURVIVAL} (single_event), read elsewhere only by scale_share_if_running.`);
    const step = m.byId.get("success_adj");
    if (!step || !path.has(step.id) || !sameFormula(step.formula, SUCCESS_ADJUSTMENT_FORMULA))
      add("high", "idea", "success_adj isn't the shared success step", `Set success_adj = ${SUCCESS_ADJUSTMENT_FORMULA} (src/engine/moved-money.ts), in total_adj.`, "success_adj");
  }
  if (!onPath.some((r) => r.factDeps.includes(IDEA_YEARS)))
    add("high", "idea", `no row on the result's path reads @${IDEA_YEARS}`, `Count the new charity's budget and reach over years_counted = @${IDEA_YEARS} (build-idea-cea references/idea-rows.md).`);
  const ramp = m.byId.get("later_years_scale_share");
  if (ramp && !ramp.factDeps.includes(IDEA_SCALE_SHARE) && !(ramp.formula === undefined && ramp.kind === "estimate" && ramp.source?.url))
    add("medium", "idea", "later_years_scale_share is typed, not the shared growth", `Set later_years_scale_share = @${IDEA_SCALE_SHARE}; only the idea write-up's own plan for its growth replaces it, as a sourced estimate (build-idea-cea references/idea-rows.md I2).`, ramp.id);
  for (const mk of m.rows.filter((r) => /(^|_)missing_data_adj$/.test(r.id) && squash(r.formula ?? "") === "1"))
    add("high", "idea", `${mk.id} is 1 in an idea model`, `Set ${mk.id} = $${MISSING}: no charity has measured anything yet, so every branch is thin (Convention 12).`, mk.id);
  for (const r of m.rows)
    if (/\bIDEA:/.test(`${r.explainer ?? ""} ${r.source?.title ?? ""}`) || /example\.org\/IDEA/.test(r.source?.url ?? ""))
      add("high", "placeholder", "idea-row placeholder left in", "Replace it with what this number is for this idea, where it comes from and why it has this range (build-idea-cea references/idea-rows.md).", r.id);
  const others = [...lib.models.values()].filter((x) => x.id !== m.id && x.charity === m.charity && !x.theoretical);
  if (others.length)
    add("high", "idea", `the idea's charity record ${m.charity} also has ${others.map((x) => x.id).join(", ")}`, "An idea model has a charity record of its own (the hypothetical new charity): give it one; once a charity runs the idea, model its actual work (build-cea) and retire the idea model.");
}

export function lintModel(lib: Library, m: ResolvedModel, today = new Date(), opts: LintOptions = {}): Finding[] {
  const out: Finding[] = [];
  const add = (severity: Severity, code: string, message: string, fix: string, row?: string) => out.push({ severity, code, row, message, fix });

  if (m.owner !== "charityevals") {
    add("high", "owner", `owner is ${m.owner || "missing"}; build-cea models are owned by charityevals`, `Set "owner": "charityevals".`);
  }
  const family = m.template as Family | undefined;
  if (!family || !TEMPLATES[family]) {
    add("high", "template", "no template family", `Set "template" to one of ${Object.keys(TEMPLATES).join(", ")}.`);
    return out;
  }
  const spec = TEMPLATES[family];
  if (!m.summary || m.summary.length < 120)
    add("medium", "summary", "summary missing or shorter than two sentences", "Write a plain-language summary: what the charity does, the bottom line, the biggest uncertainty.");
  out.push(...comparisonFindings("summary", m.summary ?? "", namesFor(lib, m.charity)));
  if (m.evaluator) add("low", "evaluator", "charityevals models have no evaluator view", "Remove the evaluator block.");

  // Output and unit.
  const unit = m.output?.unit ?? "";
  const ids = perDollarIds(family, unit);
  if (!m.output) add("high", "output", "no output row", `Add "output": { "row": "${ids.output}", ... }.`);
  else {
    if (!allowedUnits(family).includes(unit))
      add("high", "unit", `output unit ${unit} is not allowed for ${family} (allowed: ${allowedUnits(family).join(", ")})`, "Report in the family's unit so the model is ranked on the common scale.");
    if (!lib.assumptions.units[unit]?.to_common)
      add("high", "unit", `unit ${unit} has no exchange rate to the common unit`, "Use a ranked unit (uov, daly, wellby, ced, tco2e).");
    if (m.output.row !== ids.output) add("high", "output", `output row is ${m.output.row}, template says ${ids.output}`, `Point output.row at ${ids.output}.`);
  }

  // Sections.
  const sectionIds = m.sections.map((s) => s.id);
  const missingSections = spec.sections.filter((s) => !sectionIds.includes(s));
  if (missingSections.length) add("medium", "sections", `missing sections: ${missingSections.join(", ")}`, `Use the template's sections in order: ${spec.sections.join(" → ")}.`);
  else {
    const order = sectionIds.filter((s) => spec.sections.includes(s));
    if (order.join() !== spec.sections.join()) add("low", "sections", `sections out of order: ${order.join(" → ")}`, `Order them ${spec.sections.join(" → ")}.`);
  }

  // Required canonical rows.
  const required = [...new Set([...spec.required.filter((r) => r !== spec.perDollar && r !== spec.donor && r !== spec.output), ids.perDollar, ids.donor, ids.output])];
  const legacy = (m.source?.published ?? "") < MISSING_DATA_RULE_DATE;
  for (const r of required) if (!m.byId.has(r)) add(r === "missing_data_adj" && legacy ? "medium" : "high", "required-row", `missing canonical row ${r}`, `Add ${r} as in the ${family} template, or (for an outcome branch that doesn't apply) a row with value 0 and an explainer saying why.`, r);

  const path = rowsFeeding(m);
  const output = m.output?.row;
  if (output && m.byId.has(output)) {
    // The adjustments and the cost must actually reach the bottom line.
    for (const r of ["cost_total", "evidence_adj", "counterfactual_adj", "attribution_share", "total_adj", "donor_cost_share", "missing_data_adj", ...(m.byId.has("implementation_adj") ? ["implementation_adj"] : []), ...(m.byId.has("leverage_funging_adj") ? ["leverage_funging_adj"] : []), ...(m.byId.has("unmodelled_benefits_adj") ? ["unmodelled_benefits_adj"] : [])])
      if (m.byId.has(r) && !path.has(r)) {
        // Multi-branch models (templates.md convention 4) apply branch-level adjustments
        // (`<branch>_counterfactual_adj`) and keep the canonical row as a weighted average for
        // reading only. That is fine as long as every branch's own adjustment reaches the result.
        const branches = m.rows.filter((x) => x.id.endsWith(`_${r}`) && x.id !== r);
        if (r !== "cost_total" && r !== "donor_cost_share" && branches.length && branches.every((b) => path.has(b.id))) {
          // Said in its explainer already: nothing to fix.
          if (!/\b(average|summary|weighted)\b[^.]*\bbranch/i.test(`${m.byId.get(r)?.label ?? ""}. ${m.byId.get(r)?.explainer ?? ""}`))
            add("low", "diagnostic", `${r} is a summary of the branch adjustments (${branches.map((b) => b.id).join(", ")}), not applied itself`, "Say in its explainer that it is the outcome-weighted average of the branches, for reading only.", r);
        }
        else add("high", "unapplied", `${r} is computed but never reaches the bottom line`, `Use ${r} in the chain that leads to ${output}, or (multi-branch models) apply a <branch>_${r} row in every branch.`, r);
      }
    const perDollar = m.byId.get(ids.perDollar);
    if (perDollar && !upstream(m, ids.perDollar).has("cost_total")) add("high", "per-dollar", `${ids.perDollar} doesn't divide by cost_total`, `${ids.perDollar} = outcome_total / cost_total.`, ids.perDollar);
    const donorRow = m.byId.get(ids.donor);
    if (donorRow && !(donorRow.deps.includes(ids.perDollar) && donorRow.deps.includes("donor_cost_share")))
      add("high", "donor", `${ids.donor} should be ${ids.perDollar} * donor_cost_share`, `Set ${ids.donor} = ${ids.perDollar} * donor_cost_share.`, ids.donor);
    // Animal models: the output sums the species step's ced_<species> rows, each from the donor row.
    if (donorRow && ids.donor !== output && !upstream(m, output).has(ids.donor))
      add("high", "species", `${output} doesn't build on ${ids.donor}`, `Split ${ids.donor} by species (sads_<species>), convert each with the ced_<species> template, and sum them into ${output}.`, output);
  }
  const attr = m.byId.get("attribution_share");
  const dcs = m.byId.get("donor_cost_share");
  if (dcs && !dcs.assumptionDeps.includes("resource_shares"))
    add("medium", "salary-sacrifice", "donor_cost_share ignores $resource_shares", "donor_cost_share = cost_total / (cost_total + if($resource_shares, salary_sacrifice, 0)).", "donor_cost_share");

  // The mobiliser's share (docs/normalization.md 2.24): one canonical row reads the slider; a branch's class
  // sits on its used share, a win or research share reading the row and a delivery share not. The class
  // is accepted on any used share and not yet required (INV-22 lists the models still to migrate).
  const shareRow = m.byId.get(MOBILISER_ROW.id);
  if (shareRow && squash(shareRow.formula ?? "") !== MOBILISER_ROW.formula)
    add("high", "mobiliser-share", `${MOBILISER_ROW.id} is ${shareRow.formula ?? "a typed number"}, not ${MOBILISER_ROW.formula}`, `Set ${MOBILISER_ROW.id} = ${MOBILISER_ROW.formula}: the share of the good done with mobilised resources is the reader's one setting, never a model's own number.`, MOBILISER_ROW.id);
  for (const r of m.rows) {
    if (r.id !== MOBILISER_ROW.id && r.assumptionDeps.includes(MOBILISER_ROW.id))
      add("high", "mobiliser-share", `${r.id} reads $${MOBILISER_ROW.id} itself`, `Add the row ${MOBILISER_ROW.id} = ${MOBILISER_ROW.formula} (adjustments) and multiply by that row.`, r.id);
    if (!r.credit) continue;
    if (!/(^|_)attribution_share$/.test(r.id))
      add("medium", "credit-class", `${r.id} carries a credit class, which belongs on a branch's used share`, "Move \"credit\" to the branch's attribution_share (or <branch>_attribution_share) row.", r.id);
    else if (r.credit === "delivery" && readsRef(m, r.id, `$${MOBILISER_ROW.id}`))
      add("high", "credit-class", `${r.id} is a delivery branch's share but reads ${MOBILISER_ROW.id}`, `Own services, grants and purchases take no mobiliser's share: drop ${MOBILISER_ROW.id} from the formula, or class the branch win or research.`, r.id);
    else if (r.credit !== "delivery" && !readsRef(m, r.id, `$${MOBILISER_ROW.id}`))
      add("high", "credit-class", `${r.id} is a ${r.credit} branch's share but doesn't read ${MOBILISER_ROW.id}`, `Set ${r.id} = ${r.id}_shared * ${MOBILISER_ROW.id}: the share among co-advocates times the mobiliser's share (docs/normalization.md 2.24).`, r.id);
  }

  // Bridges (docs/normalization.md 2.6): a row named as one is the exact bridge formula, so each outcome
  // reaches the headline through its own unit's shared conversion.
  const bridges = new Set(bridgesOf(lib, m).map((b) => b.row));
  for (const r of m.rows)
    if (/^(uov|dalys|wellbys|ced|tco2e)_from_(uov|daly|wellby|ced|tco2e)$/.test(r.id) && r.id !== "wellbys_from_uov" && !bridges.has(r.id))
      add("high", "bridge", `${r.id} is named as a bridge but isn't one`, "Write it as <input> * (<to_common of the input's unit>) / (<to_common of the output unit>), the template's row word for word, in an ours section.", r.id);

  // Missing data (2.12): no programme is valued at other models' result; every branch carries the
  // marker missing_data_adj / <branch>_missing_data_adj, the shared slider or 1 with its reason; a branch
  // whose reach or effect inputs are all judgments reads the slider.
  const ruleSev: Severity = legacy ? "medium" : "high";
  const literature = "Build the programme's chain from the research on its kind of work (meta-analyses and trials: effect per person or per dollar, persistence), with its own spending and reach, wide ranges, and <branch>_missing_data_adj = $missing_data_discount (templates.md Convention 12); other models only as a cross-check named in the explainer.";
  for (const r of m.rows) {
    if (/^proxy_/.test(r.id)) add(ruleSev, "proxy", `${r.id}: the proxy rows are retired (a programme is no longer valued at other models' result)`, literature, r.id);
    else if (r.formula && /median\([^)]*#/.test(r.formula) && path.has(r.id))
      add(ruleSev, "borrowed", `${r.id} takes its value from other models' results (median of #…)`, literature, r.id);
  }
  // Destinations (2.12): money this model grants or moves to a modelled charity is read at the charity's
  // figure on the rankings, its missing-data step included, never as a stand-in. A charity's figure
  // (`#owner:charity`) and every reference of the shared moved-money rows are such reads.
  if (m.beneficiaries !== "destinations")
    for (const r of m.rows) {
      if (!path.has(r.id)) continue;
      for (const d of r.modelDeps)
        if ((r.section === MOVED_MONEY_SECTION.id || isCharityRef(d)) && !readsAsDestination(m, d))
          add("high", "destination-read", `${r.id} reads #${d} as a stand-in (without its missing-data step), but ${r.section === MOVED_MONEY_SECTION.id ? "it is a destination of the moved money" : "a charity's figure on the rankings is money to that charity"}`, `Add "${d}" to the model's destination_reads (a grant, money moved, or that money's counterfactual), or, for a stand-in, value the work from the literature (Convention 12).`, r.id);
    }
  if (m.missing_data) add("high", "missing-data", "a charityevals model carries missing_data", "Remove the field: an own build's branches carry the step in their missing_data_adj rows (the field is for imported models, INV-21).");
  const down = new Map<string, string[]>();
  for (const r of m.rows) for (const d of r.deps) down.set(d, [...(down.get(d) ?? []), r.id]);
  // Side effects (docs/normalization.md 2.16): the unmodelled-benefits row is read through $side_effect_weight
  // only when it, or a row it reads or is read by, carries `side_effect`.
  for (const r of m.rows.filter((x) => /unmodelled_benefits_adj$/.test(x.id) && !x.side_effect)) {
    const near = new Set(upstream(m, r.id));
    const stack = [...(down.get(r.id) ?? [])];
    while (stack.length) {
      const d = stack.pop()!;
      if (near.has(d)) continue;
      near.add(d);
      stack.push(...(down.get(d) ?? []));
    }
    near.delete(r.id);
    if (![...near].some((d) => m.byId.get(d)?.side_effect))
      add("medium", "side-effect-tag", `${r.id} carries no side_effect tag, so the side-effects slider doesn't move it`, `Add "side_effect": "added" to ${r.id} (a share added to the result, read as 1 + x), or to the rows it sums.`, r.id);
  }
  // Public money (docs/normalization.md 2.23): a model counting a public-money win's tonnes also counts what
  // that money costs its payers, and every *_public_cost_uov row values it at the shared cost of public funds
  // on the log scale.
  for (const [tonnes, costs] of Object.entries(PUBLIC_MONEY_WINS)) {
    const reader = m.rows.find((r) => r.factDeps.includes(tonnes));
    if (reader && !m.rows.some((r) => costs.some((c) => r.factDeps.includes(c))))
      add("high", "public-money", `${reader.id} counts the tonnes of @${tonnes} but no row counts the public money behind them`, `Net the money against its payers' loss (docs/normalization.md 2.23): a row reading @${costs[0]}, through a <branch>_public_cost_uov row and the uov bridge.`, reader.id);
  }
  for (const r of m.rows.filter((x) => /(^|_)public_cost_uov$/.test(x.id)))
    for (const ref of ["@public_funds.mcpf", "$uov_per_ln_consumption"])
      if (!readsRef(m, r.id, ref)) add("high", "public-money", `${r.id} doesn't read ${ref}`, `Value public money at what it costs its payers (docs/normalization.md 2.23): ${ref} through the payer row (public_payer_uov_per_dollar).`, r.id);
  const isInput = (id: string) => { const r = m.byId.get(id); return !!r && r.formula === undefined && r.value !== undefined; };
  for (const mk of m.rows.filter((r) => /(^|_)missing_data_adj$/.test(r.id))) {
    const f = squash(mk.formula ?? "");
    const branchAverage = mk.id === "missing_data_adj" && mk.deps.some((d) => d.endsWith("_missing_data_adj"));
    if (f !== `$${MISSING}` && f !== "1" && !branchAverage) {
      add("high", "missing-data", `${mk.id} is ${mk.formula ?? "a typed number"}, not $${MISSING} or 1`, `Set ${mk.id} = $${MISSING} where the outcome isn't measured for this charity, or 1 where it is (say why): missing data is discounted one way, by the shared slider.`, mk.id);
      continue;
    }
    if (f !== "1") continue;
    if ((mk.explainer ?? "").length < MIN_EXPLAINER)
      add("high", "missing-data", `${mk.id} is 1 without a reason`, "Say in the explainer what this charity measured: its own count of who got the intervention, and the effect's counterfactual (its own controlled evaluation, or trials of the same intervention delivered the same way).", mk.id);
    // The branch: the row downstream of the marker that reads the fewest reach and effect rows (its
    // outcome), preferring one that reads both a reach and an effect input (a branch's total_adj can read a
    // shared reach row through its wait discount without being the outcome).
    const seen = new Set<string>();
    const queue = [...(down.get(mk.id) ?? [])];
    let best: string[] | undefined;
    let bestBoth = false;
    while (queue.length) {
      const id = queue.shift()!;
      if (seen.has(id)) continue;
      seen.add(id);
      queue.push(...(down.get(id) ?? []));
      const xs = [...upstream(m, id)].filter((x) => ["reach", "effect"].includes(m.byId.get(x)?.section ?? ""));
      if (!xs.some(isInput)) continue;
      const both = ["reach", "effect"].every((sec) => xs.some((x) => isInput(x) && m.byId.get(x)!.section === sec));
      if (!best || (both && !bestBoth) || (both === bestBoth && xs.length < best.length)) { best = xs; bestBoth = both; }
    }
    if (!best) continue;
    // Evidence in a section: an input that isn't a judgment, or a shared fact that isn't one (another
    // model's result read live is no evidence about this charity).
    for (const sec of ["reach", "effect"]) {
      const xs = best.filter((x) => m.byId.get(x)!.section === sec);
      const judged = xs.filter((x) => isInput(x) && m.byId.get(x)!.kind === "judgment");
      const evidence = xs.some((x) => {
        const r = m.byId.get(x)!;
        return (isInput(x) && r.kind !== "judgment") || r.factDeps.some((k) => lib.facts.get(k)?.kind !== "judgment");
      });
      if (judged.length && !evidence)
        add(ruleSev, "missing-data", `${mk.id} is 1 but its branch's ${sec} rests on judgment only (${judged.join(", ")})`, `Set ${mk.id} = $${MISSING}: an outcome resting on judgment, not on this charity's own data, is counted less by the shared slider (docs/normalization.md 2.12).`, mk.id);
    }
  }

  // Thinness counted once (docs/normalization.md 2.12): on a branch the missing-data step already discounts,
  // an evidence adjustment below 1 whose only stated reason is that nothing measures the effect cuts the same
  // thing twice. evidence_adj asks how well a study's effect holds here (internal and external validity); with
  // no study it is 1.
  for (const ev of m.rows.filter((r) => /(^|_)evidence_adj$/.test(r.id) && path.has(r.id) && isInput(r.id))) {
    const v = typeof ev.value === "number" ? ev.value : (ev.value as { best?: number } | undefined)?.best;
    const mk = m.byId.get(ev.id.replace(/evidence_adj$/, "missing_data_adj"));
    if (v === undefined || v >= 1 || !mk || squash(mk.formula ?? "") !== `$${MISSING}`) continue;
    const text = ev.explainer ?? "";
    if (NO_STUDY.test(text) && !STUDY_ANCHOR.test(text) && !SAYS_MISSING_STEP.test(text))
      add("medium", "evidence-twice", `${ev.id} cuts the effect for not being measured, which ${mk.id} ($${MISSING}) already does`, `Set ${ev.id} = 1 and say that no study measures the effect (docs/normalization.md 2.12), or name the study whose internal or external validity it discounts and why.`, ev.id);
  }

  // New charities are valued at charities like them (docs/normalization.md 2.8, 4 December 2026): a model
  // crediting the money the charities it founds will raise values that money at charities an incubator has
  // launched, never at a cause's portfolio, the field's established, recommended charities.
  const dest = m.byId.get("value_destinations");
  if (dest && path.has(dest.id) && ["founding_counterfactual_share", "raised_per_charity_to_date"].every((r) => path.has(r)) && /#cause:/.test(dest.formula ?? ""))
    add("high", "founded-destination", "the founded charities' money is valued at a cause's portfolio of established charities", "Value it at the charities an incubator has launched in the cause, each at its figure on the rankings: wavg(#spending:<charity>, #<owner>:<charity>, ...), as our model of Ambitious Impact does.", dest.id);

  // When the estimate was made: the estimate-age slider counts from it (docs/normalization.md 2.11).
  const s = m.source;
  if (!s?.published || Number.isNaN(new Date(s.published).getTime()))
    add("high", "published", "no source.published date", 'Set "source": { "publisher": "charityevals", "title": …, "url": "https://charityevals.org/<id>", "published": "<the date the model was built, YYYY-MM-DD>", "retrieved": … }: the estimate-age discount counts from it.');
  else if (s.publisher !== "charityevals") add("medium", "published", `source.publisher is ${s.publisher}`, 'A charityevals model is published by "charityevals".');
  if (m.theoretical?.runs) add("high", "theoretical", "a charityevals model of a running charity is flagged theoretical", "build-cea models are built from the charity's own work; remove the flag. Only an idea no charity runs yet is theoretical (build-idea-cea: `theoretical` without `runs`).");
  const idea = !!m.theoretical && !m.theoretical.runs;
  if (idea) lintIdea(lib, m, path, add);

  // What the model's dollar is (INV-18): past averages, and only past averages, read the next-dollar slider.
  const basis = m.estimate_basis;
  // The charity's own figure (facts/next_dollar.json, docs/normalization.md 2.10).
  const marginalReaders = m.rows.filter((r) => r.assumptionDeps.includes(MARGINAL) || r.factDeps.some((f) => f.startsWith("next_dollar.")));
  if (!basis) add("high", "estimate-basis", "no estimate_basis", `Set "estimate_basis": past_average (past spending over past wins: campaigns, policy, research, money moved), marginal (a forecast of planned work) or unit_cost (a price per item delivered). The ${family} template's is ${spec.basis}.`);
  else {
    if (basis === "past_average" && !marginalReaders.some((r) => path.has(r.id)))
      add("high", "estimate-basis", "a past average whose result doesn't read the next-dollar figure", 'Add the row marginal_vs_past_average = @next_dollar.<charity> (facts/next_dollar.json, normalization.md 2.10), `published` 1, in the donor section, and multiply the per-donor-dollar row by it.');
    if (basis !== "past_average")
      for (const r of marginalReaders) add("high", "estimate-basis", `reads the next-dollar figure but estimate_basis is ${basis}`, "Only a past average takes the next-dollar figure: remove the row, or set estimate_basis to past_average if the cost is past spending over past wins.", r.id);
    if (basis !== spec.basis && !spec.altBasis?.includes(basis) && !idea)
      add("low", "estimate-basis", `estimate_basis ${basis}; ${family} models are usually ${spec.basis}`, "Say in the summary or the cost explainer why this charity's dollar is different.");
  }

  // The site's one way for each shared concept the family needs (docs/normalization.md 2.7-2.10).
  // An accountability model credited only with hens already switched has no pledge to keep: its
  // implementation_adj is 1 (templates.md, corporate-campaign accountability), which reads no fulfilment rate.
  const observedOnly = (row: string) => family === "corporate-campaign" && row === "implementation_adj" && squash(m.byId.get(row)?.formula ?? "") === "1";
  // Pig, fish and shrimp pledges have no shared record of pledges kept: a ranged judgment is the rule there.
  // So does a change that is no pledge at all (NO_PLEDGE_RATE: a hatchery's in-ovo sexing), named positively:
  // its SADs read such a fact and none of the pledge-tracked ones, so a pledge model's SADs typed or read
  // another way never escape the shared rate.
  const sadFacts = () => [...upstream(m, "sads_per_animal_year")].flatMap((id) => m.byId.get(id)?.factDeps ?? []);
  const noPledge = () => {
    const facts = sadFacts();
    return facts.some((f) => NO_PLEDGE_RATE.includes(f)) && !facts.some((f) => PLEDGE_TRACKED.some((p) => f.startsWith(p)));
  };
  const noSharedRate = (row: string) => {
    const r = m.byId.get(row);
    const species = m.output?.species ?? [];
    return family === "corporate-campaign" && row === "implementation_adj" && r?.kind === "judgment" && hasRange(r.value)
      && ((species.length > 0 && species.every((s) => ["fish", "pig", "shrimp"].includes(s))) || noPledge());
  };
  // A multi-branch model's canonical implementation_adj that only averages its branches for reading
  // (convention 4; an explore-then-pick idea, idea-rows.md I11) is checked on its branches instead: each
  // reads the shared pledges-kept rate, or is a ranged judgment for a change no shared rate tracks (its
  // branch's SADs figure a no-pledge one, or a fish, pig or shrimp change).
  const branchSummary = (row: string) => {
    if (row !== "implementation_adj" || family !== "corporate-campaign") return false;
    const r = m.byId.get(row);
    const ref = spec.reads.find((x) => x.row === row)!.ref;
    const branches = m.rows.filter((x) => x.id.endsWith(`_${row}`) && x.id !== row);
    const branchNoPledge = (b: string) => {
      const facts = [...upstream(m, `${b}_sads_per_animal_year`)].flatMap((id) => m.byId.get(id)?.factDeps ?? []);
      return facts.length > 0 && !facts.some((f) => PLEDGE_TRACKED.some((p) => f.startsWith(p)))
        && facts.some((f) => NO_PLEDGE_RATE.includes(f) || /^sad_factors\.sads_per_(shrimp|pangasius|carp|fish|juvenile_fish|sow|pig)/.test(f));
    };
    return !!r?.formula && branches.length > 0 && /\b(average|summary|weighted)\b[^.]*\bbranch/i.test(`${r.label}. ${r.explainer ?? ""}`)
      && branches.every((b) => readsRef(m, b.id, ref) || (b.kind === "judgment" && hasRange(b.value) && branchNoPledge(b.id.slice(0, -row.length - 1))));
  };
  for (const rd of spec.reads)
    if (m.byId.has(rd.row) && !observedOnly(rd.row) && !noSharedRate(rd.row) && !branchSummary(rd.row) && !readsRef(m, rd.row, rd.ref))
      add(rd.severity ?? "high", "shared", `${rd.row} doesn't read ${rd.ref}`, `Read ${rd.ref}…: ${rd.why}.`, rd.row);
  if (unit === "tco2e")
    for (const r of CLIMATE_REQUIRED) if (!m.byId.has(r) || (r === "years_until_avoided" && !path.has(r)))
      add("high", "required-row", `a climate model needs ${r} on its path`, "Start from the policy-research-meta-climate template (docs/normalization.md 2.5).", r);

  // Deaths by age band, never the all-ages figure where the ages are known; depression stays in WELLBYs.
  for (const r of m.rows) {
    if (r.factDeps.includes("moral_weights.uov_per_death_over5"))
      add("medium", "age-band", "values deaths at the all-ages over-five figure", "Use the band of the deaths' ages (@moral_weights.uov_per_death_age_5_14, _15_49, _50_74), or say in the explainer that the ages are unknown.", r.id);
    if (unit === "wellby" && r.factDeps.includes("depression.dalys_per_phq9_point_year"))
      add("high", "exchange-rate", "a WELLBY model converts depression into DALYs", "Stay in WELLBYs (@wellby_factors.wellbys_per_sd_year; PHQ-9 points ÷ @depression.phq9_sd for SDs): the WELLBY unit's conversion is calibrated on depression.", r.id);
    // A currency rate is the site's (@fx), never typed in.
    if (r.formula === undefined && r.value !== undefined && (/^fx_/.test(r.id) || /\b[Ee]xchange rate\b|\b[Cc]urrency (rate|conversion)\b|\b[A-Z]{3} per (US ?)?(\$|USD|dollar)\b|\b(US ?)?(\$|USD|dollars?) per [A-Z]{3}\b/.test(r.label)))
      add("high", "fx", "a currency rate typed in", "Multiply the local-currency row by @fx.usd_per_<cur>_<year> (the IRS yearly average, else the World Bank's; scripts/link-fx.py adds a missing one).", r.id);
  }

  // The species step: the ced row's SAD version is the version of the shared figure it divides.
  for (const r of m.rows) {
    const mm = /^ced_([a-z]+?)(?:_(2024|2025))?$/.exec(r.id);
    if (!mm || !r.formula) continue;
    const v = new RegExp(`@aim_sads\\.${mm[1]}_(\\d{4})`).exec(r.formula)?.[1];
    const versions = new Set([...upstream(m, r.id)].flatMap((id) => m.byId.get(id)?.factDeps ?? []).map((f) => SAD_FACT_VERSION[f]).filter(Boolean));
    if (v && versions.size && !versions.has(v))
      add("high", "sad-version", `${r.id} divides by Ambitious Impact's ${v} weight, but the SADs figure it converts is ${[...versions].join(" and ")} SADs`, `Use @aim_sads.${mm[1]}_${[...versions][0]} in ${r.id} (and, with figures of both versions, a second pair sads_${mm[1]}_<v> / ced_${mm[1]}_<v>).`, r.id);
  }

  // Rows: sourcing, ranges, magic numbers, placeholders.
  for (const r of m.rows) {
    const onPath = path.has(r.id);
    if ((r.explainer ?? "").includes("TEMPLATE")) add("high", "placeholder", "template placeholder text left in the explainer", "Replace it with what this number is, where it comes from and why it is that size.", r.id);
    if (r.node) {
      // The formula as written: a derived assumption's own constants, and those of the lives a shared
      // figure adds (src/engine/population.ts), are not the row's.
      const bad = [...new Set(literals(r.formula !== undefined ? parse(r.formula) : r.node).filter((v) => !ALLOWED_LITERALS.has(v)))];
      if (bad.length) add("medium", "magic-number", `formula contains the constant(s) ${bad.join(", ")}`, "Move each constant into an input row with a source (or a judgment with a range and a reason), and reference the row.", r.id);
      continue;
    }
    if (r.value === undefined) continue;
    const src = r.source ?? {};
    if (r.kind === "observed" || r.kind === "estimate") {
      if (!src.url) add(onPath ? "high" : "medium", "source", `${r.kind} input has no source URL`, "Cite the document the number comes from (url), or relabel it as a judgment with a range and a reason.", r.id);
      if (!src.retrieved) add("medium", "retrieved", "source has no retrieval date", 'Add "retrieved": "YYYY-MM-DD".', r.id);
      else {
        const months = monthsSince(src.retrieved, today);
        if (months === undefined) add("medium", "retrieved", `retrieval date ${src.retrieved} isn't a date`, "Use YYYY-MM-DD.", r.id);
      }
      if (!src.quote && !src.page && !src.cell) add("medium", "locator", "source says where but not which passage", "Add a short verbatim quote, or the page/table/cell the number is on.", r.id);
    }
    if (r.kind === "judgment") {
      if ((r.explainer ?? "").length < MIN_EXPLAINER) add(onPath ? "high" : "medium", "rationale", "judgment without a stated rationale", "Say in the explainer why this value, and what the low and high ends represent.", r.id);
      if (onPath && !hasRange(r.value) && r.format !== "toggle" && r.id !== "donation")
        add("medium", "range", "judgment with no low/high range", "Give the judgment a low/best/high range so it shows up in the sensitivity analysis.", r.id);
    } else if (onPath && (r.kind === "estimate") && !hasRange(r.value)) {
      add("low", "range", "estimate with no range", "If the source gives a confidence interval or the estimate is uncertain, give it as low/high.", r.id);
    }
    if (!onPath && r.id !== "donation" && !opts.templateRows?.has(r.id) && !CONTEXT_ONLY.test(r.explainer ?? ""))
      add("low", "unused", "input doesn't feed the bottom line", "Delete it, or say in the explainer that it is context (shown for reference, a cross-check).", r.id);
  }

  // Facts used: they need sources too.
  for (const key of new Set(m.rows.flatMap((r) => r.factDeps))) {
    const f = lib.facts.get(key);
    if (f && !f.source?.url && f.kind !== "judgment") add("medium", "fact-source", `fact @${key} has no source URL`, "Add the source to the facts file.", `@${key}`);
    const months = f?.source?.retrieved ? monthsSince(f.source.retrieved, today) : undefined;
    if (months !== undefined && months > STALE_MONTHS) add("low", "stale", `fact @${key} was retrieved ${months} months ago`, "Check it is still current.", `@${key}`);
  }

  // Values: finite, inside the template's bounds.
  const vals = compute(lib, m, assumptionValues(lib.assumptions));
  for (const id of path) {
    const v = vals[id];
    if (!Number.isFinite(v)) add("high", "non-finite", `${id} evaluates to ${v}`, "Fix the formula or its inputs.", id);
  }
  for (const [id, [lo, hi]] of Object.entries(spec.bounds)) {
    if (!m.byId.has(id)) continue;
    const v = vals[id];
    // A relative tolerance: a weighted average of branches at 1 can sum to 1 + 2e-16.
    const eps = 1e-9 * Math.max(1, Math.abs(lo), Math.abs(hi));
    if (Number.isFinite(v) && (v < lo - eps || v > hi + eps)) add("high", "bounds", `${id} = ${+v.toPrecision(4)} is outside the plausible range [${lo}, ${hi}] for ${family}`, "Check the unit and the source; if the value is right, argue for it in the explainer (the auditor decides).", id);
  }
  // A bottom line at or below zero is allowed: a programme whose honest result is net harm shows it
  // (owner, 15 Nov 2026; docs/normalization.md 2.22). The audit checks the signs.
  return out;
}

export const SEVERITY_ORDER: Record<Severity, number> = { high: 0, medium: 1, low: 2 };

// --- Site text never compares --------------------------------------------------------------------------
// A summary or write-up says what the charity does and why its own figure is what it is; it never says how
// the result relates to other charities, a cause's median or average, or its peers (those move whenever
// models land). Linking another charity or cause is fine; comparing with it is not.
// "Twice the dose", "the median learning gain of evaluated programmes", "less than the average dollar did"
// (the charity's own past) and "valued at the site's average for a dollar of climate work" (how a row is
// valued) are the model's own statements and pass.
const TARGET = String.raw`(?:charit(?:y|ies)|peers?|organi[sz]ations?|nonprofits?)`;
const RANK_TARGET = String.raw`(?:${TARGET}|groups|median|benchmark)`;
const CAUSE = String.raw`(?:global[- ]health|animal[- ]welfare|climate|catastrophic[- ]risk|[a-z]+[- ](?:risk|welfare|health|rights|development))`;
const METHOD = String.raw`(?<!\b(?:(?:valued|priced|counted|weighted|set|taken)\s+at|reads?)\s+(?:the\s+)?(?:site['’]s\s+)?(?:own\s+)?)`;
const COMPARISON_PATTERNS: RegExp[] = [
  // The site's, a cause's or the peers' median or average.
  new RegExp(String.raw`${METHOD}\b(?:site|cause|peers?)['’]s?\s+(?:[\w-]+\s+)?(?:median|average)\b`, "i"),
  new RegExp(String.raw`${METHOD}\b${CAUSE}\s+(?:median|average)\b`, "i"),
  new RegExp(String.raw`${METHOD}\b(?:median|average|typical)\s+(?!of\b)(?:[\w-]+\s+){0,2}(?:${TARGET}|models?)\b`, "i"),
  new RegExp(String.raw`${METHOD}\b(?:median|average)\s+of\s+(?:the\s+(?:site['’]s\s+|other\s+)?|its\s+|their\s+)(?:[\w-]+\s+){0,2}(?:models|${TARGET})\b`, "i"),
  // Peers ("peer groups", "peer-reviewed" and the Lords' "hereditary peers" are something else).
  /\b(?:its|the)\s+(?!hereditary\b)(?:[\w-]+\s+)?peers\b|\bpeers['’]|\bclosest\s+peers?\b|\bpeer\s+(?:charit|models?\b|organi[sz]ations?)/i,
  // "It sits above the charities it funds", "between the Nuclear Threat Initiative's 23 and …".
  /\bsits?\s+(?:far\s+|well\s+|a little\s+)?(?:above|below|near|among)\s+(?:the|its|our|other)\b|\bamong typical\b/i,
  // Multiples and comparatives of others: "eight times its peers", "0.23× the median", "higher than GiveWell's top charities".
  new RegExp(String.raw`(?:\btimes|×)\s+(?:(?:above|below|higher than|lower than|more than|less than)\s+)?(?:the|its|their|that of|those of|most|other)\s+(?:[\w'’-]+\s+){0,3}?(?:charities|peers?|organi[sz]ations|nonprofits|groups|median|benchmark)\b`, "i"),
  new RegExp(String.raw`\b(?:higher|lower|better|worse|more|less|cheaper|costlier|bigger|larger|smaller)\s+(?:[\w-]+\s+)?than\s+(?![\d$£€])(?:(?:the|most|many|other|its|their|typical|our)\s+)*(?:[\w'’-]+\s+){0,2}?${RANK_TARGET}`, "i"),
  /\bas\s+[\w-]+\s+as\s+(?:the|other|its|most|many|typical)\s+(?:[\w-]+\s+){0,2}(?:charities|peers|organi[sz]ations|nonprofits)\b/i,
  /\b(?:like|unlike|as with)\s+(?:charityevals['’]|our|the site['’]s|its)\s+(?:other\s+)?(?:[\w-]+\s+){0,3}(?:models|charities)\b/i,
  // Placed against the site's other models: "far below the site's global-health charities", "a little above our
  // SecureBio model's", "close to charityevals' NRC advocacy model" ("as in the site's other policy models" is method).
  /(?<!\breads\s)\b(?:than|below|above|under|over|near|like|close to|(?:the\s+)?same as|half|twice|times)\s+(?:the\s+)?(?:site['’]s|charityevals['’]|our|its|other)\s+(?:other\s+|top\s+|ranked\s+|recommended\s+)?(?:[\w'’-]+\s+){0,4}?(?:models?(?:['’]s)?|charities)(?![\w-])/i,
  /\b(?:half|third|quarter|fifth|sixth|seventh|eighth|ninth|tenth|twentieth|fiftieth|hundredth|thousandth)s?\s+of\s+(?:the|our|its)\s+(?:site['’]s\s+)?(?:other\s+)?(?:[\w-]+\s+){0,3}(?:models|charities|median)\b/i,
  /\b(?:middle of (?:the site['’]s|our)|(?:median|middle) (?:for|of) (?:this|its) cause)\b/i,
  /\b(?:models|charities)\s+(?:come out|rank|score)\s+(?:far\s+|well\s+|some\s+\w+\s+times\s+)?(?:low|high|below|above|lower|higher)\b/i,
  /\b(?:more|less|better|worse)\s+than\s+a\s+dollar\s+(?:to|for)\b/i,
  /\b(?:above|below|near)\s+(?:the\s+(?:[\w-]+\s+){0,2}charities\s+on the site|the\s+median\b(?!\s+(?:of|for)\s+(?:the\s+)?(?:survey|draws?|simulation|studies|trials))|cash transfers\b)/i,
  // Rank.
  /\b(?:one of the|among the)\s+(?:(?:most|least)\s+(?:cost-)?effective|(?:best|highest|lowest|cheapest|top)\s+(?:[\w-]+\s+){0,2}(?:charit|programmes?\b|models\b|organi))/i,
  /\b(?:highest|lowest|best|worst)\s+(?:on the site|of any|in (?:its|the) cause)\b/i,
  /\branks?\s+(?:first|last|highest|lowest|top|above|below)\b/i,
];

/** The names a summary might compare with: each charity's name without "The " and its parenthesised short
 * name ("IRAP"), longest first. Evaluators are left out: "lower than GiveWell's estimate" is the same
 * charity in another view, not a comparison with another charity. */
export function comparableNames(charities: Iterable<{ id: string; name?: string }>, evaluators: Iterable<string> = []): string[] {
  const skip = new Set([...evaluators].map((x) => x.toLowerCase()));
  const out = new Set<string>();
  for (const c of charities) {
    if (!c.name || skip.has(c.id) || skip.has(c.name.toLowerCase())) continue;
    const short = c.name.match(/\(([^)]+)\)/)?.[1];
    const base = c.name.replace(/\s*\([^)]*\)/g, "").replace(/^The\s+/, "").trim();
    // Initials of a name of three or more capitalised words: "MIRI", "NRC".
    const caps = base.split(/\s+/).filter((w) => /^[A-Z]/.test(w));
    const initials = caps.length >= 3 ? caps.map((w) => w[0]).join("") : undefined;
    for (const n of [base, short && !/^formerly\b/i.test(short) ? short : undefined, initials]) if (n && n.length >= 3) out.add(n);
  }
  return [...out].sort((a, b) => b.length - a.length);
}

/** The comparison phrases in a piece of site text (empty when it compares with nothing). `names` are the
 * other charities (comparableNames, without the text's own charity). "Times GiveDirectly" is GiveWell's
 * unit (multiples of cash transfers), not a comparison. */
export function comparisons(text: string, names: string[] = []): string[] {
  const hits: string[] = [];
  for (const re of COMPARISON_PATTERNS) for (const m of text.matchAll(new RegExp(re.source, re.flags + "g"))) hits.push(m[0]);
  if (names.length) {
    const alt = names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    // Case-sensitive: "CARE", "PATH". A comparison word, then optionally "our models of", then the name.
    const re = new RegExp(String.raw`\b(?:than|times|twice|thrice|half|below|above|between|close to|near|similar to|(?:the\s+)?same as|level with|on a par with|in line with)\s+(?:(?:that of|those of|the|our|charityevals['’]|its)\s+)?(?:(?:models?|estimates?|figures?|results?)\s+(?:of|for)\s+)?(?:the\s+)?(?:${alt})(?![\w-])`, "g");
    for (const m of text.matchAll(re)) if (!/^(?:times|twice|thrice|half)\s+GiveDirectly$/.test(m[0])) hits.push(m[0]);
  }
  return hits;
}

/** The other charities a text about `charity` might compare with, from the library. */
export function namesFor(lib: Library, charity?: string): string[] {
  const evaluators = [...lib.owners.values()].flatMap((o) => [o.id, o.name]);
  return comparableNames([...lib.charities.values()].filter((c) => c.id !== charity), evaluators);
}

/** A finding for each comparison in a piece of site text (high: site text never compares). */
export function comparisonFindings(where: string, text: string, names: string[]): Finding[] {
  return comparisons(text, names).map((phrase) => ({ severity: "high" as const, code: "comparison", message: `${where} compares with others ("${phrase}"); comparisons move whenever models land`, fix: "Delete the comparison and keep the model's own reasons; linking another charity or cause is fine, comparing with it is not." }));
}

/** An evaluator's credit row that may still count the adopters (docs/normalization.md 2.24): in an import
 * whose good is done with mobilised resources, a credit, attribution or involvement share the evaluator
 * wrote, unchanged in our view, whose label or explainer names governments, companies, kitchens, schools or
 * "action". The mobiliser's share already gives those parties their part, so a share that also counts them
 * cuts the charity twice (Dansk Vegetarisk Forening's 70% to the kitchens, Lead Research for Action's
 * research-versus-action split). Heuristic, so a note for the auditor (audit-model), never a gate: a share
 * among campaigning groups that only mentions the companies is fine. */
const CREDIT_ROW = /\b(attribution|credit(ed)?|contribution|involvement|share of (the )?(credit|result|success|impact))\b|as opposed to/i;
const ADOPTER_WORDS = /\b(governments?|ministr(y|ies)|regulators?|compan(y|ies)|producers?|kitchens?|schools?|manufacturers?|adopt(er|ers|s|ed)?|as opposed to action|implement(ers?|ing|ation))\b/i;
export function importCreditNotes(m: ResolvedModel): Finding[] {
  if (m.owner === "charityevals" || !m.mobilised || m.kind === "variant") return [];
  const path = rowsFeeding(m);
  const ours = new Set(m.sections.filter((x) => x.kind === "ours").map((x) => x.id));
  return m.rows
    .filter((r) => path.has(r.id) && !(r.section && ours.has(r.section)) && r.published === undefined && r.formula === undefined)
    .filter((r) => { const t = `${r.label ?? ""} ${r.explainer ?? ""}`; return CREDIT_ROW.test(t) && ADOPTER_WORDS.test(t); })
    .map((r) => ({ severity: "low" as const, code: "credit-adopters", row: r.id,
      message: `${r.id} is the evaluator's credit share, unchanged in our view, and names adopters: check it splits credit only among those who campaigned or delivered alongside the charity`,
      fix: "If its denominator includes the governments, companies or other parties that carry out the result, they are already under mobiliser_share (docs/normalization.md 2.24): re-judge the share in our view and keep the evaluator's figure in `published`." }));
}
