// Classifies every imported (evaluator's) model by how much of its result is measured for the charity
// (docs/normalization.md 2.12, INV-21) and writes `missing_data: { thin_share, note }` on it; our view
// counts the thin share at $missing_data_discount (src/engine/model.ts missingDataNode). charityevals'
// own models are skipped: their branches' missing_data_adj rows carry the step. Variants inherit.
//   npx tsx scripts/missing-data.ts           write
//   npx tsx scripts/missing-data.ts --check   fail if a file would change
//   npx tsx scripts/missing-data.ts --table   print every model's classification
//
// Measured: the charity's own count of who got the intervention (or its cost per person from its own past
// delivery) and an effect from a controlled evaluation of the charity or from trials of the same
// intervention delivered the same way. Thin: reach or effect a judgment (a projection for work not yet
// delivered, an idea-stage or value-of-information sheet), or the effect from research on other
// delivery. The evaluator's own trial-transfer adjustments (internal and external validity,
// replicability) stay: they answer how well the trials transfer, which our builds ask in evidence_adj.
// A generic haircut of the evaluator's for weak or missing evidence is the same question as ours, so in
// our view it is replaced by this step (SWAPS: the row reads 1, the evaluator's figure in `published`).
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { assumptionValues, buildLibrary, comparable, compute, type ResolvedModel } from "../src/engine/model";

const root = join(import.meta.dirname, "..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
});
const check = process.argv.includes("--check");

type Rule = { share: number | ((m: ResolvedModel) => number); note: string };
const M = (note: string): Rule => ({ share: 0, note: `Measured: ${note}` });
const T = (note: string): Rule => ({ share: 1, note: `Thin: ${note}` });
const P = (share: number, note: string): Rule => ({ share, note: `Partly thin (${Math.round(share * 100)}%): ${note}` });

// --- Generic evidence haircuts replaced by the site's step in our view (A', owner 2026-11-04) ------------
const SWAPS: Record<string, { row: string; why: string }[]> = {
  "evidence-action-ifa-supplementation-2022": [{ row: "overall_skeptical_adjustment", why: "GiveWell's 25% discount on the charity's own guess of the coverage it adds, from a prior that charities overestimate their impact" }],
  "evidence-action-iron-folic-acid-supplementation-india": [{ row: "overall_skeptical_adjustment", why: "GiveWell's 25% discount on the charity's own guess of the coverage it adds, from a prior that charities overestimate their impact" }],
  "nutrition-international-rice-fortification-2024": [{ row: "skeptical_adjustment_givewell_s_best_guess", why: "GiveWell's 20% skeptical discount on the coverage the programme projects" }],
};

// --- Per-model classifications (non-GiveWell evaluators, and GiveWell exceptions) ---------------------
const ACE = T("ACE's estimate of a campaign or outreach programme: the animals or people its work reached and the welfare change per animal are ACE's judgments (pledges won, meals swapped, welfare footprints), with no controlled evaluation of the charity.");
const AIM = T("an Ambitious Impact idea-stage estimate, made before the charity ran the work: reach and effect are projections from research on other programmes.");
const BY_ID: Record<string, Rule> = {
  // Happier Lives Institute
  // A charity's own analysis
  "lead-exposure-elimination-project-leep": T("LEEP's projection of a regulation it had just helped start: the homes left unpainted with lead paint, the children spared and their health and earnings are modelled, not measured."),
  "lead-exposure-elimination-project-leep-2024": T("LEEP's projection to 2100 of rules it is helping bring in: the homes painted without lead, the children spared and their health and earnings are modelled, not measured."),
  // Giving Green
  "carbon180-giving-green": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "evergreen-collaborative-giving-green": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "evergreen-collaborative-giving-green-2021": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "future-cleantech-architects-giving-green": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "good-food-institute-giving-green": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "industrious-labs-giving-green": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "opportunity-green-giving-green": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "sunrise-movement-education-fund-giving-green": T("Giving Green's estimate of policy or innovation advocacy: the policy's tonnes and the charity's part in winning it are judgments."),
  "climeworks-giving-green": P(0.9, "the tonnes a purchase buys are certified removals at Climeworks' published price, but the tonnes removed later as the market grows, about nine tenths of the result, rest on Giving Green's illustrative growth, learning and demand guesses, which it says are not a prediction."),
  // GiveWell exceptions
  "global-alliance-for-improved-nutrition-givewell": T("GiveWell's 2014 salt iodization estimate: the cost per person is a generic figure for iodization plants, not GAIN's count of who got iodized salt, and GAIN's part in raising iodization is GiveWell's guessed 50% chance."),
  "actra-hli": T("a new programme: reach is projected and the effect is from trials of other delivery."),
  "against-malaria-foundation-hli": M("AMF counts the nets distributed, and the effect is from randomised trials of the same nets."),
  "fortify-health-hli": T("the people eating fortified flour are estimated from mills' output, and the effect is from efficacy trials of fortified food, not of mill-level programmes."),
  "friendship-bench": M("Friendship Bench counts the people treated, and the effect is from randomised trials of its own programme (Chibanda et al. 2016)."),
  "givedirectly-hli": M("GiveDirectly counts its recipients, and the effect is from randomised trials of its own transfers."),
  "icddr-b-hli": M("the families are counted, and the effect is from randomised trials of Reach Up delivered the same way, including icddr,b's own."),
  "pallium-india-hli": T("the patients reached by the expansion are projected and the wellbeing gain is a judgment from other palliative-care studies."),
  "pure-earth-hli-ghana-cosmetics": T("leaded-cosmetics advocacy: the people protected and the reduction are judgments."),
  "pure-earth-hli-ghana-cosmetics-before-correction": T("leaded-cosmetics advocacy: the people protected and the reduction are judgments."),
  "shamiri-institute-hli": M("Shamiri counts the students in its groups, and the effect is from randomised trials of its own intervention."),
  "strongminds": M("StrongMinds counts the people treated, and the effect blends its own trial and monitoring with trials of the same group therapy."),
  "taimaka-hli": T("the children treated for acute malnutrition are counted, but no trial measures the treatment against none: the deaths it averts rest on case series of untreated wasting and a judged share averted, as in our own builds."),
  "world-spine-care-hli": T("the patients reached by the expansion are projected and the effect is from studies of other spine-care programmes."),
  // SoGive
  "breast-cancer-now-sogive": T("research funding: what the research achieves is a judgment from the returns-to-research literature."),
  "motor-neurone-disease-association-sogive-upper-bound": T("research and care: what the spending achieves is a judgment."),
  "versus-arthritis-sogive-upper-bound": T("research funding: what the research achieves is a judgment from the returns-to-research literature."),
  "teaching-at-the-right-level-africa-tlycs": M("TaRL Africa counts the pupils reached in each country, and the learning gain is from randomised trials of Teaching at the Right Level, including government-run delivery (India, Ghana, Zambia), halved for fidelity at scale."),
  "one-acre-fund-tlycs": M("One Acre Fund counts the farmers it serves and measures their extra profit every season against matched non-clients, weighing sampled harvests."),
  "village-enterprise-tlycs": P(0.5, "Village Enterprise counts its participants and their consumption before and after, but with no comparison group; the share of the rise the programme caused is our judgment, anchored on the randomised trial of the same programme."),
  "against-malaria-foundation-tlycs": M("AMF counts the nets it distributed in 2024 and the people sleeping under them in post-distribution monitoring, and the effect of nets on malaria deaths is from the Cochrane review of randomised trials."),
  "malaria-consortium-tlycs-llins-south-sudan": M("the campaign's own household registration counted the people reached and the 13.55% more people found than projected, and the effect of nets on malaria and children's deaths is from the Cochrane review of randomised trials."),
  "malaria-consortium-tlycs-smc-vas-co-delivery-nigeria": M("Malaria Consortium's baseline and endline coverage surveys of the integrated SMC and vitamin A cycle, and effects from trials of SMC (Mali) and the Cochrane review of vitamin A supplementation."),
  "malaria-consortium-tlycs-emergency-response-ethiopia": T("the effect is the before-and-after change in the project districts' monitoring indicators (malaria cases relative to the region's, admissions, case fatality), with no comparison group, read as a fall in incidence across the whole population."),
  "helen-keller-intl-tlycs": M("Helen Keller Intl counts the children given capsules in each country, and the mortality effect is from trials of the same supplementation."),
  "new-incentives-tlycs": P(0.5, "New Incentives counts the infants it enrolled, but the deaths and illness are the Lives Saved Tool's estimate of Nigeria's national rise in coverage, credited by New Incentives' share of the country's under-fives rather than the vaccinations it was measured to add."),
  "evidence-action-tlycs-dispensers-for-safe-water": M("Evidence Action counts the dispensers installed and the people with access in each country, and its deaths and cases averted apply the effect of water chlorination from randomised trials to those children."),
  "evidence-action-tlycs-iron-folic-acid-india": P(0.5, "Evidence Action counts the tablets given through the states' records, but the children it credits as reached because of its support are its own estimate against a 2020-21 baseline; the fall in anaemia is from trials of weekly iron and folic acid."),
  "evidence-action-tlycs-syphilis-free-start-liberia": M("Evidence Action counts the pregnant women tested and treated against the rates before the programme, and the birth outcomes averted rest on the effect of penicillin treatment of maternal syphilis from trials and cohort studies."),
  "living-goods-tlycs": P(0.5, "Living Goods counts its health workers' treatments, pregnancy registrations and contraception, but the deaths averted are The Life You Can Save's projection from case-fatality rates and studies of community treatment, credited by growth since an earlier year rather than against a comparison group."),
  "educate-girls-tlycs": M("Educate Girls counts the girls it enrolled and the children taught, and the learning gain is from the randomised evaluation of its own programme, halved for fidelity at scale."),
  "fistula-foundation-tlycs": M("Fistula Foundation counts the surgeries its partner hospitals perform, and a repair's effect is the clinical closure of the fistula, seen at discharge."),
  "compassion-uk-sogive": M("the sponsored children are counted, and the effect is from an evaluation of Compassion's own sponsorship programme (Wydick et al. 2013)."),
  "royal-national-lifeboat-institution-sogive": T("launches and rescues are counted, but the lives a rescue saves are a judgment, not measured against what would have happened."),
  "strongminds-sogive-march-2024": M("StrongMinds counts the people treated, and the effect is from trials of the same group therapy and its own trial."),
  "woodland-trust-sogive": T("trees planted are counted, but the carbon each stores is from forestry tables for other woodland, not measured for these trees."),
  "end-fund-deworming-sogive-2022": M("the treatments are counted, and the effect is from randomised trials of school-based deworming (Miguel and Kremer and its follow-ups)."),
  "evidence-action-deworm-the-world-sogive-2022": M("the treatments are counted, and the effect is from randomised trials of school-based deworming."),
  "sightsavers-deworming-sogive-2022": M("the treatments are counted, and the effect is from randomised trials of school-based deworming."),
  "unlimit-health-deworming-sogive-2022": M("the treatments are counted, and the effect is from randomised trials of school-based deworming."),
  // Giving Green
  "tradewater-giving-green": T("the gas destroyed is weighed for each verified destruction event, but whether and how fast it would have leaked is the offset protocol's default rate (25% a year for stockpiles), not measured, and the cost per tonne is the sale price, not Tradewater's costs."),
  // GiveWell exceptions to the rules below
  "alima-primary-healthcare-malnutrition": T("primary health care and malnutrition treatment: the deaths either averts rest on judgment and case series, not on trials against no treatment."),
  "iodine-global-network-givewell": T("a model of salt iodization generally: the cost per person, coverage and the organisation's chance of making a difference are GiveWell's judgments, with no count of the people whose salt or iodine status IGN's support changed."),
  "new-incentives-expected-cost-effectiveness-2017-rct": T("a forecast made before the randomised trial of the programme reported: the effect on vaccination was a judgment."),
  "new-incentives-june-2019": T("before the trial of the programme reported (2020), the effect on vaccination was a judgment."),
  "new-incentives-june-2019-endline-updated-ni-early-2018": T("before the trial of the programme reported (2020), the effect on vaccination was a judgment."),
  "new-incentives-ni-early-2018-with-baseline-rates": T("before the trial of the programme reported (2020), the effect on vaccination was a judgment."),
  "givedirectly-pilots-optionality-2025": T("an option-value sheet for pilots not yet run."),
  "givedirectly-v2-6x-botecs-givewell": T("back-of-the-envelope estimates of new programme designs, not yet delivered."),
  "fika-update-to-bridges-to-prosperity": M("the bridges are counted, and the effect is from a quasi-experimental evaluation of the charity's own bridges (Brooks and Donovan, Nicaragua)."),
  "development-media-international-dmi": M("DMI's own randomised trial of the same radio campaigns measured the behaviour change the estimate rests on."),
  "precision-development-agriculture-intervention-report": M("the farmers are counted, and the effect is from randomised trials of the charity's own phone-based advice."),
  "suvita-march-2023": M("the families are counted, and the effect is from a randomised trial of SMS reminders and community ambassadors in India delivered the same way."),
  "ird-global-2023-zm-mcct-in-sindh": M("the children are counted, and the effect on vaccination is from a randomised trial of IRD's own mobile conditional cash transfers in Sindh."),
  "ird-global-mcct-in-high-risk-sindh-districts-2021": M("the children are counted, and the effect on vaccination is from a randomised trial of IRD's own mobile conditional cash transfers in Sindh."),
  "jhpiego-seasonal-malaria-chemoprevention-smc": M("seasonal malaria chemoprevention campaigns count the children reached, and the effect is from randomised trials of the same campaigns."),
  // Giving Green
  "burn-manufacturing-giving-green": P(0.5, "the charcoal saved, the money and time it saves and the stove's persistence come from a randomised trial of BURN's own Jikokoa stove (Berkouwer and Dean 2022), but the cost of an additional stove is BURN's urban-Kenya figure raised by Giving Green's guessed 50% for rural and other countries, and the household air-pollution deaths rest on self-reported health and research on other stoves."),
};

// --- GiveWell by programme (first match wins) ----------------------------------------------------------
const GIVEWELL: [RegExp, Rule][] = [
  [/voi|value-information|value-of-information|optionality|option-value|threshold|breakeven|skeleton|rough|incubat|-pilot|pilot-|bridge-funding|quick-nls|beta/, T("a value-of-information, threshold or pilot sheet, or a rough estimate of work not yet delivered: reach and effect are projections.")],
  [/^against-malaria-foundation|insecticide-treated-net|llins/, M("the nets distributed are counted, and the effect is from randomised trials of the same nets.")],
  [/^malaria-consortium|seasonal-malaria-chemoprevention|smc/, M("the campaigns count the children reached, and the effect is from randomised trials of the same chemoprevention (and of vitamin A, where co-delivered).")],
  [/^helen-keller|vitamin-a/, M("the campaigns count the children dosed, and the effect is from randomised trials of vitamin A supplementation.")],
  [/^nutrition-international-(2024-chad|chad|vitamin-a-chad)/, M("the campaigns count the children dosed, and the effect is from randomised trials of vitamin A supplementation.")],
  [/^new-incentives/, M("New Incentives counts the infants enrolled, and the effect on vaccination is from a randomised trial of its own programme.")],
  [/^givedirectly/, M("GiveDirectly counts its recipients, and the effect is from randomised trials of its own transfers.")],
  [/deworm|^sightsavers/, M("the treatments are counted, and the effect is from randomised trials of school-based deworming.")],
  [/malnutrition|^alima-mirriah/, T("the children treated for acute malnutrition are counted, but no trial measures the treatment against none: the deaths it averts rest on case series of untreated wasting and a judged share averted, as in our own builds.")],
  [/^evidence-action-(dispensers|in-line-chlorination|water-quality)/, M("the dispensers and chlorinators are counted with their monitored use, and the effect is from randomised trials of water chlorination.")],
];
const GIVEWELL_DEFAULT = T("a grant estimate for a new, scaled-up or partner-delivered programme: its reach is a projection, or its effect comes from research on other delivery (market or policy work, technical assistance to governments, new organisations).");

function anc(m: ResolvedModel): number {
  const v = compute(lib, m, assumptionValues(lib.assumptions));
  return v.anc_deaths_averted / v.deaths_averted;
}

function classify(m: ResolvedModel): Rule {
  if (BY_ID[m.id]) return BY_ID[m.id];
  if (m.owner === "ace") return ACE;
  if (m.owner === "ambitious-impact") return AIM;
  if (m.owner === "givewell") return GIVEWELL.find(([re]) => re.test(m.id))?.[1] ?? GIVEWELL_DEFAULT;
  throw new Error(`${m.id} (${m.owner}): no classification; add it to BY_ID`);
}

const files = walk(join(root, "models"));
const raws = new Map<string, string>(files.map((p) => [read(p).id as string, p]));
// Swaps first, so a computed share (Suvita) reads the swapped rows.
let changed = 0;
const write = (path: string, text: string, next: string) => {
  if (next === text) return;
  changed++;
  if (!check) writeFileSync(path, next);
};
for (const [id, swaps] of Object.entries(SWAPS)) {
  const path = raws.get(id)!;
  const text = readFileSync(path, "utf8");
  const raw = JSON.parse(text);
  let next = text;
  for (const s of swaps) {
    const i = raw.rows.findIndex((r: { id: string }) => r.id === s.row);
    const r = raw.rows[i];
    if (r.formula === "1") continue;
    const theirs = r.value;
    const { value: _v, kind: _k, range: _r, ...rest } = r;
    raw.rows[i] = {
      ...rest, formula: "1", published: theirs,
      explainer: `Changed for consistency (docs/normalization.md 2.12): ${s.why} (${typeof theirs === "object" ? theirs.best : theirs}) is a discount for weak or missing evidence, the question the site's missing-data step answers for every model, so in our view it is 1 and the model's missing_data classification applies instead; nothing is discounted twice. The evaluator view keeps the evaluator's figure.${r.explainer ? ` The evaluator's note: ${r.explainer}` : ""}`,
    };
    // Rewrite only this row's object, at its own indent, so the rest of the file keeps its layout.
    const at = new RegExp(`\\n([ \\t]*)\\{\\n[ \\t]*"id": "${s.row}",[\\s\\S]*?\\n\\1\\}`).exec(next);
    if (!at) throw new Error(`${id}: row ${s.row} not found`);
    const indent = at[1];
    const block = JSON.stringify(raw.rows[i], null, 2).split("\n").map((l, j) => (j ? indent + l : l)).join("\n");
    next = next.slice(0, at.index) + `\n${indent}${block}` + next.slice(at.index + at[0].length);
  }
  write(path, text, next);
}

const lib = buildLibrary(
  files.map(read), read(join(root, "assumptions/default.json")), walk(join(root, "facts")).map(read),
  walk(join(root, "charities")).map(read), read(join(root, "owners.json")),
);
const counts: Record<string, number> = {};
for (const m of [...lib.models.values()].sort((a, b) => a.id.localeCompare(b.id))) {
  if (m.kind === "template" || !comparable(lib, m) || m.owner === "charityevals") continue;
  const path = raws.get(m.id)!;
  const text = readFileSync(path, "utf8");
  // The field on one line or spread over several (a file written with indent): the whole object goes.
  let next = text.replace(/^[ \t]+"missing_data": (?:\{[^{}]*\}|.*),?[ \t]*\n/m, "");
  // Variants inherit their parent's, unless named here.
  if (m.kind !== "variant" || BY_ID[m.id]) {
    const rule = classify(m);
    const share = Number((typeof rule.share === "function" ? rule.share(m) : rule.share).toPrecision(3));
    const key = `${m.owner} ${share === 0 ? "measured" : share === 1 ? "thin" : "partly thin"}`;
    counts[key] = (counts[key] ?? 0) + 1;
    if (process.argv.includes("--table")) console.log(`${m.id} | ${share} | ${rule.note}`);
    const md = JSON.stringify({ thin_share: share, note: rule.note });
    next = next.replace(/^([ \t]+)"beneficiaries_note": .*\n/m, (line, indent: string) => `${line}${indent}"missing_data": ${md},\n`);
    if (!next.includes('"missing_data"')) throw new Error(`${m.id}: no "beneficiaries_note" line to write after`);
  } else {
    const parent = lib.models.get(m.extends!)!;
    const share = parent.missing_data?.thin_share ?? classify(parent).share;
    const key = `${m.owner} ${share === 0 ? "measured" : share === 1 ? "thin" : "partly thin"} (variants)`;
    counts[key] = (counts[key] ?? 0) + 1;
  }
  write(path, text, next);
}
for (const [k, n] of Object.entries(counts).sort()) console.log(`${k}: ${n}`);
console.log(`${changed} file${changed === 1 ? "" : "s"} ${check ? "would change" : "changed"}`);
if (check && changed) process.exit(1);
