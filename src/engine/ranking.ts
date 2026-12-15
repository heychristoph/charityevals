// Which models put a charity on the rankings, and how they make one figure per evaluator.
//   - Sheets that don't estimate a program's cost-effectiveness (skeletons, value-of-information,
//     breakeven, threshold and optionality analyses, sensitivity copies) never count, nor do an
//     evaluator's stated upper bounds (a best case it calls unlikely, never a central estimate).
//   - Within an evaluator, each program counts once: its newest model by source.published, hand-built
//     or bulk import alike, hand-built first on the same date (newestFirst). A charity's `lines`
//     say which models are which programme; without them, all of an evaluator's models are one program.
//     A model that matches no program, or a program at weight 0 (no money in the window, or not a
//     program at all, e.g. an organisational grant), doesn't count.
//   - A program's model with location variants counts as the funding-weighted mean of its locations:
//     by the charity's declared funding per location (charities/*.json `locations`), else by the
//     sheet's own grant or spending size per location where those differ; otherwise as the model
//     itself (for GiveWell's multi-location models, the median location).
//   - Several programs: funding-weighted mean where every program has a weight, else their median.
import { assumptionValues, comparable, compute, modelsOf, type Library, type ResolvedModel } from "./model";
import type { Charity } from "./schema";
import type { Flag } from "./sensitivity";

/** Matched against a model's id, name and source title. */
export const SIDE_SHEET =
  /skeleton|\bvoi\b|value[- ]of[- ](information|incubation|the grant)|value[- ]information|break-?even|optionality|option[- ]value|threshold|upper[- ]bound|\[(low|high) [^\]]*copy\]|assumptions copy\]/i;

/** A row of GiveWell's value-of-information template: what research or a pilot is worth through the money it
 * moves later ("Best guess on CE of this reallocated funding", "Cost to generate information to reallocate",
 * "Total units of value from value of information", "Probability that the change is in the decision"). */
export const VOI_ROW =
  /(ce|cost-effectiveness) of (this|the) reallocated funding|generate information|value of information|change is in the decision/i;

/** A sheet that values a grant through what it lets GiveWell learn, whatever its title says: its bottom line
 * rests on a value-of-information row (Raising the Village's RCT follow-up, IDinsight). An option value from
 * scaling a program the grant runs anyway (Rice Institute's optionality) is not this template. */
export function isValueOfInformation(m: ResolvedModel): boolean {
  if (!m.output) return false;
  if (m.value_of_information) return true;
  const seen = new Set<string>();
  const walk = (id: string): boolean => {
    if (seen.has(id)) return false;
    seen.add(id);
    const r = m.byId.get(id);
    if (!r) return false;
    return VOI_ROW.test(r.label ?? "") || [...(r.deps ?? [])].some(walk);
  };
  return walk(m.output.row);
}

export function isSideSheet(m: ResolvedModel): boolean {
  return SIDE_SHEET.test(`${m.id} ${m.name} ${m.source?.title ?? ""}`) || isValueOfInformation(m);
}

/** The line (programme) a model belongs to: "" for a charity without lines, undefined when it matches none. */
export function programOf(c: Charity, m: ResolvedModel): string | undefined {
  if (!c.lines) return "";
  // A pattern that is exactly this model's id wins: `<id>-charityevals-relief` belongs to the line
  // named for it, not to `<id>-charityevals`, whose pattern also matches it as a regex.
  const modelled = c.lines.filter((p) => p.models !== undefined);
  return (modelled.find((p) => p.models === m.id) ?? modelled.find((p) => new RegExp(p.models!).test(m.id)))?.id;
}

/** What an own model leaves out of the charity's programme spending (`gaps` "left-out" with a share of
 * spending), less what a line no model matches already holds: a line left out counts once. */
function leftOutGaps(c: { lines?: { id: string; label: string; models?: string }[] }, m: ResolvedModel): { what: string; share: number }[] {
  const unmatched = (c.lines ?? []).filter((l) => !l.models);
  return (m.gaps ?? []).filter((g) => g.handling === "left-out" && g.of === "spending" && g.share !== undefined && g.share > 0
    && !unmatched.some((l) => g.what.includes(l.id) || g.what.toLowerCase().includes(l.label.toLowerCase().slice(0, 20))))
    .map((g) => ({ what: g.what, share: g.share! }));
}

/** How much of a charity's programme spending one evaluator's models cover: the money of the lines its ranked
 * model matches (each at its `covers` share), less what its own models' gaps leave out of spending, over its
 * programme spending (or over all its lines' money where that is missing). `unknown`: lines a ranked model
 * covers only part of, by an unpublished amount (`covers` without a share), counted whole in `share`.
 * Undefined without lines with money. */
export type Coverage = { covered: number; total: number; share: number; unmodelled: { id: string; label: string; dollars: number }[]; unknown: string[] };
const coverages = new WeakMap<Library, Map<string, Coverage | undefined>>();
export function coverage(lib: Library, charity: string, owner: string): Coverage | undefined {
  let cache = coverages.get(lib);
  if (!cache) coverages.set(lib, (cache = new Map()));
  const key = `${charity}:${owner}`;
  if (!cache.has(key)) cache.set(key, coverageOf(lib, charity, owner));
  return cache.get(key);
}

function coverageOf(lib: Library, charity: string, owner: string): Coverage | undefined {
  const c = lib.charities.get(charity);
  if (!c?.lines?.length || !c.lines.every((l) => l.dollars !== undefined)) return undefined;
  // Each evaluator's figure is its own: what its models cover, never another's.
  // A model of one project inside a line (`covers`) covers only its share of the line's money.
  const parts = rankingPlan(lib, charity).filter((e) => e.owner === owner).flatMap((e) => e.parts);
  const ranked = new Map(parts.map((p) => [p.program, p.model.covers?.share ?? 1] as const));
  const covered0 = c.lines.filter((l) => ranked.has(l.id)).reduce((s, l) => s + l.dollars! * ranked.get(l.id)!, 0);
  // Donated money only: programme spending less lines no donated money reaches (0: paid by their own income).
  const selfFunded = c.spending ? c.lines.filter((l) => l.dollars === 0).length : 0;
  const total = c.spending && !selfFunded ? c.spending.programme : c.lines.reduce((s, l) => s + l.dollars!, 0);
  const unmodelled = c.lines.filter((l) => (ranked.get(l.id) ?? 0) < 1 && l.dollars! > 0)
    .map((l) => ({ id: l.id, label: ranked.has(l.id) ? `the rest of ${l.label.charAt(0).toLowerCase()}${l.label.slice(1)}` : l.label, dollars: l.dollars! * (1 - (ranked.get(l.id) ?? 0)) }));
  // An own model's gaps say what it leaves out inside its line; one gap listed by two models counts once.
  const gaps = new Map(parts.flatMap((p) => leftOutGaps(c, p.model).map((g) => [g.what, g] as const)));
  let covered = covered0;
  for (const g of gaps.values()) {
    const dollars = Math.min(covered, g.share * total);
    covered -= dollars;
    unmodelled.push({ id: "gap", label: g.what.split(/[:(]/)[0].trim(), dollars });
  }
  const unknown = parts.filter((p) => p.model.covers && p.model.covers.share === undefined).map((p) => c.lines!.find((l) => l.id === p.program)?.label ?? p.program);
  return total > 0 ? { covered, total, share: Math.min(1, covered / total), unmodelled, unknown } : undefined;
}

/** Where an evaluator's coverage leaves a ranked charity's figure unchecked or a ranked import says nothing
 * of its scope (npm run check): every ranked import declares `covers`; every charity with a ranked model has
 * lines with money (a company selling the modelled output, `buys_output`, or one whose coverage can't be
 * known, `coverage_unknown`, needs none); its programme
 * spending isn't taken from a ranked model's own sheet. */
const SHEET = /docs\.google\.com\/spreadsheets|\.xlsx?\b|getguesstimate\.com|airtable\.com/i;
export function coverageProblems(lib: Library): string[] {
  const out: string[] = [];
  for (const c of lib.charities.values()) {
    const parts = rankingPlan(lib, c.id).flatMap((e) => e.parts).filter((p) => !p.model.theoretical);
    if (!parts.length) continue;
    for (const p of parts)
      if (p.model.owner !== "charityevals" && !p.model.covers && !c.coverage_unknown)
        out.push(`${p.model.id}: no covers: compare the model's scope (grant, country, project, years) with its line "${p.program}" of charities/${c.id}.json and set covers (share 1 with why it is the whole line, a share below 1 with its source, or no share where the part's money isn't published) (docs/normalization.md 2.17)`);
    if (c.buys_output || c.coverage_unknown) continue;
    if (!c.lines?.length || !c.lines.every((l) => l.dollars !== undefined))
      out.push(`charities/${c.id}.json: a ranked charity needs lines with dollars from its accounts, or its coverage can't be checked (docs/normalization.md 2.17)`);
    // The model's own sheet (a grant page's amount is the grant's money, not the model's cost).
    const urls = new Set(parts.flatMap((p) => [p.model.source?.url, p.model.source?.sheet]).filter((u): u is string => !!u && SHEET.test(u))
      .map((u) => /\/spreadsheets\/d\/([\w-]+)/.exec(u)?.[1] ?? u.split(/[?#]/)[0]));
    // Lines may come from an evaluator's sheet (its per-programme figures); the total they are measured
    // against may not.
    const s = c.spending?.source ?? "";
    if ([...urls].some((u) => s.includes(u))) out.push(`charities/${c.id}.json: spending comes from a ranked model's own sheet, so coverage is full by construction: use the charity's accounts (docs/normalization.md 2.17)`);
  }
  return out;
}

/** Below this share of a charity's programme spending, an evaluator's figure carries a caveat. */
export const COVERAGE_FLAG_BELOW = 0.9;
/** The caveat on a model whose charity's next-dollar figure (facts/next_dollar.json) is over a year old:
 * room for more funding moves fast (docs/normalization.md 2.10). */
export function nextDollarFlag(lib: Library, m: ResolvedModel, today = new Date()): Flag | undefined {
  for (const r of m.rows)
    for (const f of r.factDeps) {
      if (!f.startsWith("next_dollar.")) continue;
      const at = lib.facts.get(f)?.source?.retrieved;
      if (!at) continue;
      const months = (today.getTime() - new Date(at).getTime()) / (30.44 * 86400000);
      if (months > 12) return { level: "warn", short: "old next-dollar figure", text: `How much the next dollar does was last checked ${Math.round(months)} months ago` };
    }
  return undefined;
}

const coverageFlags = new WeakMap<Library, Map<string, Flag | null>>();

/** The caveat on a model whose evaluator's models leave part of the charity's programmes out: the figure
 * still ranks (owner, 2026-11-12), flagged like any other caveat. */
const possessive = (name: string) => (name.endsWith("s") ? `${name}'` : `${name}'s`);

export function coverageFlag(lib: Library, m: ResolvedModel): Flag | undefined {
  let cache = coverageFlags.get(lib);
  if (!cache) coverageFlags.set(lib, (cache = new Map()));
  const key = `${m.charity}:${m.owner}`;
  if (!cache.has(key)) {
    const c = coverage(lib, m.charity, m.owner);
    const who = `${possessive(lib.owners.get(m.owner)?.short ?? m.owner)} models`;
    const reason = lib.charities.get(m.charity)?.coverage_unknown;
    const low = c && c.share < COVERAGE_FLAG_BELOW;
    const parts = [
      low ? `${who} cover about ${Math.round(c.share * 100)}% of the money behind the charity's programmes; ${c.unmodelled.map((l) => l.label).join(", ")} ${c.unmodelled.length === 1 ? "isn't" : "aren't"} modelled` : "",
      c?.unknown.length ? `${low ? "they" : who} cover only part of ${c.unknown.map((l) => l.charAt(0).toLowerCase() + l.slice(1)).join(", ")}, by an amount the accounts don't show` : "",
    ].filter(Boolean);
    if (reason && !c) parts.push(`how much of the charity's programmes ${who} cover can't be checked: ${reason}`);
    cache.set(key, parts.length ? { level: "warn", short: "partial coverage", text: parts.join("; ") } : null);
  }
  return cache.get(key) ?? undefined;
}

/** The chip beside a charity's name on an evaluator's page of it: how much of its programme spending that
 * evaluator's models analyse, where it is under 90% or partly unknown (the partial-coverage caveat); none
 * otherwise, or where it can't be worked out. */
/** A coverage chip in the few characters a pill holds: "50% of spending analysed" → "50%", "At most 9% …"
 * → "≤9%", "Part of spending analysed" → "Part". The rankings' dots and the page's figure show it alike. */
export function shortChip(chip: string): string {
  const n = /(\d+|<1)%/.exec(chip)?.[1];
  return n ? `${/^At most/.test(chip) ? "≤" : ""}${n}%` : "Part";
}

export function coverageChip(lib: Library, charity: string, owner: string): string | undefined {
  const c = coverage(lib, charity, owner);
  if (!c || (c.share >= COVERAGE_FLAG_BELOW && !c.unknown.length)) return undefined;
  if (c.share >= COVERAGE_FLAG_BELOW) return "Part of spending analysed";
  const pct = c.share * 100;
  // A part of unknown size counts whole in `share`: the figure is then a ceiling.
  const n = pct < 1 ? "<1" : Math.round(pct);
  return c.unknown.length ? `At most ${n}% of spending analysed` : `${n}% of spending analysed`;
}

const published = (m: ResolvedModel) => m.source?.published ?? "";

/** Models by owner as given, each owner's newest first by source.published, hand-built or bulk import
 * alike; on the same date hand-built first, then the given order (docs/review-backlog.md C5). */
export function newestFirst(models: ResolvedModel[]): ResolvedModel[] {
  const owners = [...new Set(models.map((m) => m.owner))];
  return [...models].sort((a, b) => owners.indexOf(a.owner) - owners.indexOf(b.owner)
    || published(b).localeCompare(published(a)) || Number(!!a.bulk) - Number(!!b.bulk));
}

export type PlanPart = { program: string; model: ResolvedModel; weight?: number };
export type EvaluatorPlan = { owner: string; parts: PlanPart[] };

/** Per evaluator (owners.json order), the models that rank the charity: one per program. */
export function rankingPlan(lib: Library, charity: string): EvaluatorPlan[] {
  const c = lib.charities.get(charity);
  if (!c) return [];
  const byOwner = new Map<string, Map<string, ResolvedModel>>();
  for (const m of newestFirst(modelsOf(lib, charity))) {
    if (!comparable(lib, m) || isSideSheet(m)) continue;
    const program = programOf(c, m);
    if (program === undefined || c.lines?.find((p) => p.id === program)?.dollars === 0) continue;
    const programs = byOwner.get(m.owner) ?? new Map<string, ResolvedModel>();
    byOwner.set(m.owner, programs);
    if (!programs.has(program)) programs.set(program, m);
  }
  return [...byOwner].map(([owner, programs]) => ({
    owner,
    parts: [...programs].map(([program, model]) => ({ program, model, weight: c.lines?.find((p) => p.id === program)?.dollars })),
  }));
}

const variantsOf = new WeakMap<Library, Map<string, ResolvedModel[]>>();

/** A model and its location variants. */
export function locationsOf(lib: Library, m: ResolvedModel): ResolvedModel[] {
  // Every figure that combines locations asks, many times per change of values: the variants are
  // indexed once per library, in the library's order.
  let index = variantsOf.get(lib);
  if (!index) {
    variantsOf.set(lib, (index = new Map()));
    for (const v of lib.models.values())
      if (v.kind === "variant" && v.extends && v.output) index.set(v.extends, [...(index.get(v.extends) ?? []), v]);
  }
  return [m, ...(index.get(m.id) ?? [])];
}

/** Rows that size a location's grant in GiveWell's sheets. */
const WEIGHT_ROWS = ["grant_size", "grant_size_2", "total_spending_contributed_by_grantee"];
/** Below this a "grant size" is a placeholder (e.g. 0.01), not money. */
const MIN_WEIGHT = 1000;
const weightCache = new Map<string, number[] | undefined>();

/** Each location's grant or spending size, where the sheet gives locations different real sizes;
 * undefined where all share one hypothetical grant (GiveWell's usual $1M) or a placeholder. Read at
 * the default assumptions: a grant's size doesn't move with the visitor's values. */
export function locationWeights(lib: Library, family: ResolvedModel[]): number[] | undefined {
  if (family.length < 2) return undefined;
  const key = family.map((m) => m.id).join();
  if (weightCache.has(key)) return weightCache.get(key);
  const av = assumptionValues(lib.assumptions);
  let found: number[] | undefined;
  for (const row of WEIGHT_ROWS) {
    if (!family.every((m) => m.byId.has(row))) continue;
    const ws = family.map((m) => compute(lib, m, av)[row]);
    // Equal up to rounding (a $1M grant divided and multiplied back) is one hypothetical size.
    if (ws.every((w) => Number.isFinite(w) && w >= MIN_WEIGHT) && Math.max(...ws) > 1.01 * Math.min(...ws)) { found = ws; break; }
  }
  weightCache.set(key, found);
  return found;
}

/** A family's locations as the charity declares them: each entry's money and the locations it went to. */
export type LocationPart = { label: string; weight: number; models: ResolvedModel[] };

/** The charity's declared funding per location for a model's family (`locations` whose `family` is
 * the family's own model), or undefined when it declares none, an entry matches no location, or no
 * entry has money. A location no entry matches doesn't count; the charity file lists unfunded
 * locations at weight 0 to say so (ranking.test.ts checks every location is listed). */
export function declaredLocations(c: Charity | undefined, family: ResolvedModel[]): LocationPart[] | undefined {
  const entries = c?.locations?.filter((l) => l.family === family[0]?.id);
  if (!entries?.length) return undefined;
  const parts = entries.map((l) => ({ label: l.label, weight: l.weight, models: family.filter((m) => new RegExp(l.models).test(m.id)) }));
  if (parts.some((p) => !p.models.length) || !parts.some((p) => p.weight > 0)) return undefined;
  return parts;
}

/** A family's figure from declared funding: the dollar-weighted arithmetic mean of the entries' value
 * per dollar. A donor whose dollars are split the way the money went buys sum(w_i * v_i) / sum(w_i):
 * each location's value per dollar times its share of the dollars, the same rule as for programs.
 * (A mean of cost per outcome, or a geometric mean, would answer a different question.) An entry
 * covering several locations whose split isn't published (e.g. "Nigeria, 6 states") counts as their
 * median, the same fallback as for a family without weights. */
export function combineLocations(parts: LocationPart[], figure: (m: ResolvedModel) => Figure): Figure & { basis: Basis } {
  return combine(parts.map((p) => {
    const { central, low, high } = combine(p.models.map(figure));
    return { central, low, high, weight: p.weight };
  }));
}

export type Figure = { central: number; low: number; high: number };
/** single: one figure; weighted: funding-weighted mean; median: no weights for all of them. */
export type Basis = "single" | "weighted" | "median";

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const k = s.length >> 1;
  return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2;
};

/** Several figures as one: weighted by funding where every one has a weight and some weight is above
 * zero (value per dollar over the whole portfolio; weight 0 drops a figure), else the median. Ranges
 * combine the same way. */
export function combine(xs: (Figure & { weight?: number })[]): Figure & { basis: Basis } {
  const ordered = xs.map((x) => ({ ...x, low: Math.min(x.low, x.high), high: Math.max(x.low, x.high) }));
  if (ordered.length === 1) {
    const [x] = ordered;
    return { central: x.central, low: x.low, high: x.high, basis: "single" };
  }
  const total = ordered.reduce((s, x) => s + (x.weight ?? 0), 0);
  if (ordered.every((x) => x.weight !== undefined && x.weight >= 0) && total > 0) {
    const mean = (f: (x: Figure) => number) => ordered.reduce((s, x) => s + x.weight! * f(x), 0) / total;
    return { central: mean((x) => x.central), low: mean((x) => x.low), high: mean((x) => x.high), basis: "weighted" };
  }
  return {
    central: median(ordered.map((x) => x.central)),
    low: median(ordered.map((x) => x.low)),
    high: median(ordered.map((x) => x.high)),
    basis: "median",
  };
}

// Which models rank a charity doesn't depend on the reader's values: one plan per library.
const plans = new WeakMap<Library, Map<string, EvaluatorPlan[]>>();
function plansOf(lib: Library, charity: string): EvaluatorPlan[] {
  let cache = plans.get(lib);
  if (!cache) plans.set(lib, (cache = new Map()));
  if (!cache.has(charity)) cache.set(charity, rankingPlan(lib, charity));
  return cache.get(charity)!;
}
const planOf = (lib: Library, owner: string, charity: string) => plansOf(lib, charity).find((p) => p.owner === owner);

/** A charity's figure from one evaluator, the way the rankings make it (src/lib/use-results.ts): each
 * program's model over its locations (declared funding, else the sheet's own grant sizes, else the model
 * itself), the programs weighted by funding. `figure` is one model's value per dollar; the weights don't
 * depend on it, so any linear measure (units of value, healthy years) combines the same way. NaN when the
 * evaluator doesn't rank the charity. Formulas read it as `#owner:charity` (expr.ts). */
export function evaluatorFigure(lib: Library, owner: string, charity: string, figure: (m: ResolvedModel) => number): number {
  return partsFigure(lib, charity, planOf(lib, owner, charity)?.parts, figure);
}

/** One programme's figure over its locations, the way every figure on the site combines them: declared
 * funding (the charity's `locations`), else the sheet's own grant sizes, else the model itself. `parts`
 * lists each location with its share of the weight, for pages that show the sum. */
export type LocationShare = Figure & { label: string; weight: number };
export type ProgrammeCombination = Figure & { basis: Basis; locations: number; locationBasis: Basis; parts?: LocationShare[] };
export function programmeFigure(lib: Library, c: Charity | undefined, m: ResolvedModel, figure: (m: ResolvedModel) => Figure): ProgrammeCombination {
  const family = locationsOf(lib, m);
  const declared = declaredLocations(c, family);
  if (declared) {
    const parts = declared.map((d) => ({ label: d.label, weight: d.weight, ...combine(d.models.map(figure)) }));
    return { ...combine(parts), locations: family.length, locationBasis: "weighted", parts };
  }
  const weights = locationWeights(lib, family);
  if (!weights) return { ...combine([figure(m)]), locations: family.length, locationBasis: "single" };
  const named = (x: ResolvedModel) => x.name.replace(c?.name ?? "", "").trim().replace(/^\((.*)\)$/, "$1") || x.name;
  const parts = family.map((x, i) => ({ label: named(x), weight: weights[i], ...figure(x) }));
  return { ...combine(parts), locations: family.length, locationBasis: "weighted", parts };
}

/** Programmes' figure, the way the rankings combine them (evaluatorFigure). NaN without programmes. */
function partsFigure(lib: Library, charity: string, parts: PlanPart[] | undefined, figure: (m: ResolvedModel) => number): number {
  const c = lib.charities.get(charity);
  if (!c || !parts?.length) return NaN;
  const one = (m: ResolvedModel): Figure => { const v = figure(m); return { central: v, low: v, high: v }; };
  return combine(parts.map((p) => ({ ...programmeFigure(lib, c, p.model, one), weight: p.weight }))).central;
}

const causes = new WeakMap<Library, Map<string, [owner: string, charity: string, weight: number][]>>();
/** A charity's weight in a mean over charities (`#spending:<charity>`): its programme spending in USD
 * (`spending.programme`); NaN where its record has none, which buildLibrary reports. */
export function spendingOf(lib: Library, charity: string): number {
  return lib.charities.get(charity)?.spending?.programme ?? NaN;
}

/** `#cause:x`: the cause's portfolio (assumptions `portfolios`: named charities, weights from a published
 * fund's grants), each charity at the figure the rankings show it by its primary evaluator; the reading
 * model's own charity left out. Never the charities that happen to be on the site: adding one doesn't
 * move another's figure. docs/normalization.md 2.8. The evaluator is the first in owner order, even where the
 * rankings lead with another's fuller coverage (`primaryModel`): a portfolio's weights come from a fund's
 * grants, valued at the figure of the evaluator that names them. */
export function causeMembers(lib: Library, cause: string, reader?: string): [owner: string, charity: string, weight: number][] {
  let cache = causes.get(lib);
  if (!cache) causes.set(lib, (cache = new Map()));
  let all = cache.get(cause);
  if (!all) {
    all = (lib.assumptions.portfolios?.[cause]?.members ?? []).flatMap((p): [string, string, number][] => {
      const lead = rankingPlan(lib, p.charity)[0];
      return lead ? [[lead.owner, p.charity, p.weight]] : [];
    });
    cache.set(cause, all);
  }
  return all.filter(([, c]) => c !== reader);
}

/** The weighted mean of a cause's portfolio at its members' figures on the rankings (`#cause:x`).
 * `hidden` says which models the rankings leave out at the reader's values (`$ignore_old_estimates`,
 * model.ts tooOld): as on the rankings, an evaluator keeps its other programmes, an evaluator with none
 * left gives way to the next, and a member with none left drops out, the others' weights renormalised. */
export function causeFigure(lib: Library, cause: string, reader: string | undefined, figure: (m: ResolvedModel) => number, hidden?: (m: ResolvedModel) => boolean): number {
  const figures = causeMembers(lib, cause, reader).flatMap(([o, c, w]) => {
    if (!hidden) return [{ v: evaluatorFigure(lib, o, c, figure), w }];
    const shown = plansOf(lib, c).map((e) => e.parts.filter((p) => !hidden(p.model))).find((parts) => parts.length);
    return shown ? [{ v: partsFigure(lib, c, shown, figure), w }] : [];
  });
  const total = figures.reduce((s, f) => s + f.w, 0);
  return total > 0 ? figures.reduce((s, f) => s + f.w * f.v, 0) / total : NaN;
}

/** Every model `#cause:x` may read: each member charity's programmes and locations, by every evaluator
 * that ranks it (the next one stands in where `hidden` leaves the first none). */
export function causeModels(lib: Library, cause: string, reader?: string): ResolvedModel[] {
  return causeMembers(lib, cause, reader).flatMap(([, c]) => plansOf(lib, c).flatMap((e) => evaluatorFigureModels(lib, e.owner, c)));
}

/** Every model `evaluatorFigure` reads for a charity and evaluator (programs and their locations). */
export function evaluatorFigureModels(lib: Library, owner: string, charity: string): ResolvedModel[] {
  const plan = planOf(lib, owner, charity);
  return plan ? plan.parts.flatMap((p) => locationsOf(lib, p.model)) : [];
}

/** The model a charity's main page shows: its first evaluator's first model that counts on the
 * rankings, so the page's model is the one behind its headline and homepage row. A charity off the
 * rankings: its first model in modelsOf order. charityevals' own models of several programmes
 * (build-cea: `<charity>-charityevals` and `-<program>` siblings) show the programme with the most
 * weight, the charity's main model, whatever order the files load in. */
export function primaryModel(lib: Library, charity: string): ResolvedModel | undefined {
  // An idea's estimate (`theoretical`) is never the charity's main model while a model of its actual work
  // exists: Ambitious Impact comes before most owners, and its pre-founding estimates stay on the Ideas page.
  const plans = rankingPlan(lib, charity);
  // The first owner in order leads, unless its models cover under 90% of the programmes (or an unknown part)
  // and another's cover the rest: a whole-charity figure leads over one grant's.
  const actual = plans.filter((p) => p.parts.some((x) => !x.model.theoretical));
  const full = (owner: string) => { const c = coverage(lib, charity, owner); return !!c && c.share >= COVERAGE_FLAG_BELOW && !c.unknown.length; };
  const lead = actual.length > 1 && !full(actual[0].owner) ? actual.find((p) => full(p.owner)) ?? actual[0] : actual[0];
  const parts = (lead ?? plans[0])?.parts.filter((x, _, all) => !x.model.theoretical || all.every((y) => y.model.theoretical)) ?? [];
  const main = parts[0]?.model.owner === "charityevals" ? [...parts].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0] : parts[0];
  return main?.model ?? modelsOf(lib, charity)[0];
}
