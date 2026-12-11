import { parse, refs, evaluate, compile, shareParts, type Compiled, type Env, type Node, type Scope } from "./expr";
import { Model, Row, Assumptions, Facts, Charity, Owner, Cause, type ModelFile, type RowPatch, type Range } from "./schema";
import { causeFigure, causeModels, evaluatorFigure, evaluatorFigureModels, spendingOf } from "./ranking";
import { byIso3 } from "./countries";
import { LIVES_ADDED, enableLivesAdded, groupShares, sharesKey, withLivesAdded, type Group } from "./population";
import { MOBILISER_SHARE } from "./moved-money";

export type ResolvedRow = Row & {
  /** Id of the model this row was first defined in, when that isn't this model. */
  inheritedFrom?: string;
  /** Fields this model changed on an inherited row. */
  overridden?: string[];
  node?: Node;
  deps: string[];
  assumptionDeps: string[];
  factDeps: string[];
  /** Other models whose live result this row reads (`#model-id`). */
  modelDeps: string[];
  /** Sliders the row moves with only through the lives its shared figures add (src/engine/population.ts):
   * kept apart from assumptionDeps, which says what the row itself reads. */
  livesAdded?: string[];
  /** Shared facts the row reads only through those lives (births parents forgo, what added people eat). */
  livesFacts?: string[];
};

export type ResolvedModel = Omit<ModelFile, "rows" | "charity" | "owner"> & {
  charity: string;
  owner: string;
  rows: ResolvedRow[];
  byId: Map<string, ResolvedRow>;
  /** Row ids in an order where every row comes after the rows its formula uses. */
  order: string[];
  /** This model's id, then its parent's, and so on. */
  chain: string[];
  /** Rows of this model that its output unit's conversion reads (a climate model's
   * `air_pollution_weight`, docs/normalization.md 2.5): they feed the headline alongside the output. */
  conversionRows: string[];
};

export type FactRow = Row & { key: string; group: string };

export type Library = {
  models: Map<string, ResolvedModel>;
  charities: Map<string, Charity>;
  owners: Map<string, Owner>;
  assumptions: Assumptions;
  facts: Map<string, FactRow>;
  errors: string[];
  /** Per model, its result as a distribution from a Monte Carlo at the defaults, value judgments left out:
   * what $long_shot_value and the plausible ranges read (generated/distributions.json). */
  distributions?: Record<string, Distribution>;
};

/** Model pages live at /<id>, so these ids are taken by the site's own pages. */
export const RESERVED_IDS = new Set(["assumptions", "method", "facts", "history", "index", "404", "api", "about", "privacy", "terms", "legal", "models", "suggest"]);

/** charityevals: our model, with the visitor's assumptions and accounting choices.
 * evaluator: the source evaluator's model as published (where we have one). */
export type View = "charityevals" | "evaluator";

export function buildLibrary(...args: Parameters<typeof buildLibrarySteps>): Library {
  const steps = buildLibrarySteps(...args);
  for (;;) {
    const next = steps.next();
    if (next.done) return next.value;
  }
}

/** buildLibrary one model at a time: a step per model file, so a browser can build the library between
 * frames instead of in one long task (src/lib/data.ts). */
export function* buildLibrarySteps(
  rawModels: unknown[],
  rawAssumptions: unknown,
  rawFacts: unknown[] = [],
  rawCharities: unknown[] = [],
  rawOwners: unknown[] = [],
  /** Models outside this build that formulas may reference by `#id` (a page rebuilding one bulk model
   * in the browser passes the site's library). */
  options: { models?: Map<string, ResolvedModel>; trusted?: boolean; distributions?: Record<string, Distribution> } = {},
): Generator<void, Library> {
  const errors: string[] = [];
  // `trusted`: data the build has already validated (npm run check), as the browser loads it: the
  // schema checks are skipped and only the defaults they would fill are filled.
  const trust = <S,>(schema: S, fill: (x: never) => unknown = (x) => x): S =>
    options.trusted ? ({ safeParse: (x: never) => ({ success: true, data: fill(x) }) } as S) : schema;
  const CharityS = trust(Charity, (c: object) => ({ resources: [], ...c }));
  const OwnerS = trust(Owner), FactsS = trust(Facts), AssumptionsS = trust(Assumptions);
  // The browser's stand-ins leave out empty labels (src/lib/browser-slim.ts).
  const RowS = trust(Row, (r: object) => ({ label: "", ...r }));
  const ModelS = trust(Model, (m: object) => ({ resources: [], sections: [], ...m }));
  const parseAll = <T,>(raws: unknown[], schema: { safeParse: (x: unknown) => { success: boolean; data?: T; error?: { issues: { path: PropertyKey[]; message: string }[] } } }, what: string) => {
    const out = new Map<string, T>();
    for (const raw of raws) {
      const r = schema.safeParse(raw);
      const id = (raw as { id?: string })?.id ?? "?";
      if (!r.success) { errors.push(`${what} ${id}: ${r.error!.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`); continue; }
      if (out.has(id)) errors.push(`${what} ${id}: duplicate id`);
      out.set(id, r.data as T);
    }
    return out;
  };
  const charities = parseAll<Charity>(rawCharities, CharityS, "charity");
  const owners = parseAll<Owner>(rawOwners, OwnerS, "owner");
  for (const c of charities.values()) if (RESERVED_IDS.has(c.id)) errors.push(`charity ${c.id}: id is taken by a site page`);
  const facts = new Map<string, FactRow>();
  for (const raw of rawFacts) {
    const parsed = FactsS.safeParse(raw);
    if (!parsed.success) {
      errors.push(`facts ${(raw as { id?: string })?.id ?? "?"}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
      continue;
    }
    for (const r of parsed.data.rows) {
      if (r.formula !== undefined) errors.push(`facts ${parsed.data.id}.${r.id}: facts are data, not formulas`);
      facts.set(`${parsed.data.id}.${r.id}`, { ...r, key: `${parsed.data.id}.${r.id}`, group: parsed.data.label });
    }
  }
  const assumptionsParsed = AssumptionsS.safeParse(rawAssumptions);
  if (!assumptionsParsed.success) {
    errors.push(`assumptions: ${assumptionsParsed.error.message}`);
    return { models: new Map(), charities, owners, assumptions: { groups: [], rows: [], units: {}, common: { unit: "", benchmark: "" } }, facts, errors };
  }
  const assumptions = assumptionsParsed.data;
  const assumptionIds = new Set(assumptions.rows.map((r) => r.id));
  const derived = derivedAssumptions(assumptions);
  for (const [id, formula] of derived) {
    try {
      const used = refs(parse(expandDerived(assumptions, formula)));
      for (const a of used.assumptions) if (!assumptionIds.has(a)) errors.push(`assumptions: ${id} uses unknown $${a}`);
      if (used.rows.size || used.models.size) errors.push(`assumptions: ${id} may read only $assumptions and @facts`);
    } catch (e) {
      errors.push(`assumptions: ${id}: ${(e as Error).message}`);
    }
  }
  for (const [id, u] of Object.entries(assumptions.units)) {
    if (!u.to_common) continue;
    try {
      const used = refs(parse(expandDerived(assumptions, u.to_common)));
      for (const a of used.assumptions)
        if (!assumptionIds.has(a)) errors.push(`assumptions: unit ${id} uses unknown $${a}`);

    } catch (e) {
      errors.push(`assumptions: unit ${id}: ${(e as Error).message}`);
    }
  }

  const files = new Map<string, ModelFile>();
  for (const raw of rawModels) {
    const parsed = ModelS.safeParse(raw);
    if (!parsed.success) {
      const id = (raw as { id?: string })?.id ?? "?";
      errors.push(`${id}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
      continue;
    }
    if (files.has(parsed.data.id)) errors.push(`${parsed.data.id}: duplicate model id`);
    if (parsed.data.id === "history") errors.push(`${parsed.data.id}: id is taken by a site page`);
    // A second row with the same id would silently patch the first.
    const rowIds = new Set<string>();
    for (const r of parsed.data.rows)
      if (rowIds.has(r.id)) errors.push(`${parsed.data.id}: duplicate row id ${r.id}`);
      else rowIds.add(r.id);
    for (const a of Object.keys(parsed.data.evaluator?.assumptions ?? {}))
      if (!assumptionIds.has(a)) errors.push(`${parsed.data.id}: evaluator pins unknown assumption $${a}`);
      else if (derived.has(a)) errors.push(`${parsed.data.id}: evaluator pins $${a}, which is worked out from other assumptions: pin those instead`);
    files.set(parsed.data.id, parsed.data);
  }

  const models = new Map<string, ResolvedModel>();
  enableLivesAdded(assumptions, (key) => facts.has(key));
  const resolving = new Set<string>();
  // A formula as written and as read (derived assumptions expanded), parsed once: a variant inherits its
  // parent's rows, and many models share formulas. Nodes are never changed once parsed.
  // The shared figures for a death, a stillbirth, a year of contraception and a year of doubled income are
  // read with the lives they add, by where the model's beneficiaries live (src/engine/population.ts), so
  // the node is the model's own where a formula names one of them.
  const formulas = new Map<string, { written: ReturnType<typeof refs>; node: Node; plain?: Node }>();
  const formulaOf = (f: string, shares: Partial<Record<Group, number>>, where: string, descendants: boolean) => {
    const read = withLivesAdded(assumptions, f, shares, descendants);
    const key = read === f ? f : `${where}|${descendants}|${f}`;
    let x = formulas.get(key);
    if (!x) formulas.set(key, (x = { written: refs(parse(f)), node: read === f ? parse(expandDerived(assumptions, f)) : labelLives(shareParts(parse(expandDerived(assumptions, read)))), plain: read === f ? undefined : parse(expandDerived(assumptions, f)) }));
    return x;
  };

  function resolve(id: string): ResolvedModel | undefined {
    if (models.has(id)) return models.get(id);
    const file = files.get(id);
    if (!file) return undefined;
    if (resolving.has(id)) { errors.push(`${id}: extends itself through a cycle`); return undefined; }
    resolving.add(id);

    let parent: ResolvedModel | undefined;
    if (file.extends) {
      parent = resolve(file.extends);
      if (!parent) errors.push(`${id}: extends unknown model ${file.extends}`);
    }

    const rows: (RowPatch & Partial<ResolvedRow>)[] = parent
      ? parent.rows.map(({ node: _n, deps: _d, assumptionDeps: _a, factDeps: _f, modelDeps: _m, livesAdded: _l, livesFacts: _lf, expected: _e, range: _r, ...r }) => ({
          ...r,
          inheritedFrom: r.inheritedFrom ?? parent!.id,
          overridden: undefined,
        }))
      : [];
    const at = new Map(rows.map((r, k) => [r.id, k]));
    for (const patch of file.rows) {
      const i = at.get(patch.id) ?? -1;
      if (i === -1) { at.set(patch.id, rows.length); rows.push({ ...patch }); continue; }
      const merged: RowPatch & Partial<ResolvedRow> = { ...rows[i], ...patch };
      // Switching an inherited row between input and formula drops the other side.
      if (patch.value !== undefined) delete merged.formula;
      if (patch.formula !== undefined) { delete merged.value; delete merged.kind; if (patch.published === undefined) delete merged.published; }
      if (patch.value !== undefined) delete merged.range;
      merged.overridden = Object.keys(patch).filter((k) => k !== "id" && k !== "expected");
      rows[i] = merged;
    }

    const shares = groupShares(file.beneficiaries ?? parent?.beneficiaries);
    const where = sharesKey(shares);
    const sideEffects = new Map(rows.filter((r) => r.side_effect).map((r) => [r.id, r.side_effect!]));
    const neverStarted = new Set(rows.filter((r) => r.never_started).map((r) => r.id));
    const weighted: RowWeights = new Map([...new Set([...sideEffects.keys(), ...neverStarted])].map((x) => [x, { side: sideEffects.get(x), neverStarted: neverStarted.has(x) }]));
    const tonnesSideEffect = (file.cause ?? parent?.cause) !== "climate";
    const resolved: ResolvedRow[] = [];
    for (const r of rows) {
      const { inheritedFrom, overridden, ...plain } = r;
      const check = RowS.safeParse(plain);
      if (!check.success) {
        errors.push(`${id}: ${check.error.issues.map((i) => i.message).join("; ")}`);
        continue;
      }
      const row: ResolvedRow = { ...check.data, inheritedFrom, overridden, deps: [], assumptionDeps: [], factDeps: [], modelDeps: [] };
      if (row.formula !== undefined) {
        try {
          // A derived assumption reads as its formula, so every path sees the sliders it rests on;
          // assumptionDeps keeps the name the row wrote as well. factDeps are the facts the row wrote
          // (a derived assumption's own are the assumption's, checked below).
          const { written, node, plain } = formulaOf(row.formula, shares, where, row.descendants !== false);
          // Greenhouse gases in a model whose cause isn't climate are a side effect (docs/normalization.md 2.16):
          // its tonnes carry the weight once, so the tonnes' conversion reads its own non-death weight as 1.
          const once = tonnesSideEffect && row.formula.includes("@climate.nondeath_damages_vs_deaths") ? withAssumptionAt(node, SIDE_EFFECT_WEIGHT, 1) : node;
          row.node = withRowWeights(once, weighted);
          const used = refs(row.node);
          row.deps = [...used.rows];
          // What the row itself reads: the lives its shared figures add are kept apart (livesAdded).
          const itself = plain ? refs(withRowWeights(plain, weighted)) : used;
          const own = itself.assumptions;
          row.assumptionDeps = [...new Set([...written.assumptions, ...own])];
          if (plain) row.livesAdded = [...used.assumptions].filter((a) => !own.has(a));
          if (plain) row.livesFacts = [...used.facts].filter((f) => !itself.facts.has(f));
          row.factDeps = [...written.facts];
          if (rawFacts.length) for (const f of used.facts) if (!written.facts.has(f) && !facts.has(f)) errors.push(`${id}.${row.id}: a derived assumption it reads uses unknown fact @${f}`);
          row.modelDeps = [...used.models];
        } catch (e) {
          errors.push(`${id}.${row.id}: ${(e as Error).message}`);
        }
      }
      resolved.push(row);
    }

    const byId = new Map(resolved.map((r) => [r.id, r]));
    // A side effect computed from another would be weighted twice; so would the good of lives that
    // never start computed from another such row. (One of each kind on a path is two weights, as meant.)
    for (const r of resolved) {
      if (r.never_started && r.side_effect === "factor") errors.push(`${id}.${r.id}: the good of lives that never start is an amount: side_effect "factor" can't carry never_started`);
      for (const [mine, marked, what] of [[!!r.side_effect, sideEffects, "a side effect computed from side effect"], [!!r.never_started, neverStarted, "lives that never start computed from never-started row"]] as const) {
        if (!mine) continue;
        const seen = new Set<string>();
        const stack = [...r.deps];
        while (stack.length) {
          const d = stack.pop()!;
          if (seen.has(d)) continue;
          seen.add(d);
          if (marked.has(d)) { errors.push(`${id}.${r.id}: ${what} ${d} would be weighted twice: mark only one`); break; }
          stack.push(...(byId.get(d)?.deps ?? []));
        }
      }
    }
    for (const r of resolved) {
      for (const d of r.deps) if (!byId.has(d)) errors.push(`${id}.${r.id}: unknown row ${d}`);
      for (const a of r.assumptionDeps) if (!assumptionIds.has(a)) errors.push(`${id}.${r.id}: unknown assumption $${a}`);
      for (const f of r.factDeps) if (!facts.has(f)) errors.push(`${id}.${r.id}: unknown fact @${f}`);
    }

    const sectionIds = new Set<string>();
    const sections = [...(parent?.sections ?? []), ...file.sections].filter((s) =>
      sectionIds.has(s.id) ? false : (sectionIds.add(s.id), true),
    );
    for (const r of resolved) if (r.section && !sectionIds.has(r.section)) errors.push(`${id}.${r.id}: unknown section ${r.section}`);

    const output = file.output ?? parent?.output;
    if (output && !byId.has(output.row)) errors.push(`${id}: output row ${output.row} doesn't exist`);
    if (output && !assumptions.units[output.unit]) errors.push(`${id}: output unit ${output.unit} isn't defined in assumptions`);
    if (output?.native && !byId.has(output.native.row)) errors.push(`${id}: native row ${output.native.row} doesn't exist`);
    for (const sp of output?.species ?? []) if (!byId.has(`ced_${sp}`)) errors.push(`${id}: species ${sp} has no ced_${sp} row`);
    const conversionRows = output ? unitRows(assumptions.units[output.unit]?.to_common) : [];
    if (output && rawFacts.length)
      for (const f of unitFacts(unitFormula(assumptions, output.unit))) if (!facts.has(f)) errors.push(`${id}: unit ${output.unit} reads unknown fact @${f}`);
    for (const r of conversionRows) if (!byId.has(r)) errors.push(`${id}: unit ${output!.unit} reads row ${r}, which the model doesn't define (docs/normalization.md 2.5)`);

    const model: ResolvedModel = {
      ...file,
      summary: file.summary ?? parent?.summary,
      resources: [...(parent?.resources ?? []), ...file.resources].filter((r, i, all) => all.findIndex((x) => x.url === r.url) === i),
      source: file.source ?? parent?.source,
      estimate_basis: file.estimate_basis ?? parent?.estimate_basis,
      beneficiaries: file.beneficiaries ?? parent?.beneficiaries,
      beneficiaries_note: file.beneficiaries ? file.beneficiaries_note : parent?.beneficiaries_note,
      destination_reads: file.destination_reads ?? parent?.destination_reads,
      missing_data: file.missing_data ?? parent?.missing_data,
      gaps: file.gaps ?? parent?.gaps,
      routes: file.routes ?? parent?.routes,
      mobilised: file.mobilised ?? parent?.mobilised,
      charity: file.charity ?? parent?.charity ?? "",
      owner: file.owner ?? parent?.owner ?? "",
      sections,
      story: file.story ?? parent?.story,
      output,
      evaluator: file.evaluator ?? parent?.evaluator,
      rows: resolved,
      byId,
      order: topoOrder(id, resolved, byId, errors),
      chain: [id, ...(parent?.chain ?? [])],
      conversionRows,
    };
    // A date that isn't one can't be aged (scripts/check.ts also requires a date on every site model).
    if (model.source?.published && !Number.isFinite(dateInYears(model.source.published)))
      errors.push(`${id}: source.published ${model.source.published} isn't a date (YYYY, YYYY-MM or YYYY-MM-DD)`);
    if (rawCharities.length) {
      if (!model.charity) errors.push(`${id}: no charity`);
      else if (!charities.has(model.charity)) errors.push(`${id}: unknown charity ${model.charity}`);
      if (!model.owner) errors.push(`${id}: no owner`);
      else if (!owners.has(model.owner)) errors.push(`${id}: unknown owner ${model.owner}`);
    }
    resolving.delete(id);
    models.set(id, model);
    return model;
  }

  for (const id of files.keys()) {
    resolve(id);
    yield;
  }
  formulas.clear();
  // Evaluators who asked us not to publish their models yet (owners.json `published: false`): their models,
  // variants included, leave the library.
  for (const [id, m] of models) if (owners.get(m.owner)?.published === false) models.delete(id);

  // `#model-id`: another model's live result. It must exist (here or in `options.models`), report in a
  // unit that converts to the common one, and no chain of references may come back to the model.
  const known = (id: string) => models.get(id) ?? options.models?.get(id);
  // `#owner:charity`: a charity's figure from one evaluator, read through the models the rankings use;
  // `#cause:x`, the charities of a cause or area at theirs, the reader's own charity left out.
  const all: Library = { models: new Map([...(options.models ?? []), ...models]), charities, owners, assumptions, facts, errors: [] };
  const targets = (d: string, reader?: string): string[] => (isSpendingRef(d) ? [] : isCharityRef(d) || isCauseRef(d) ? refTargets(all, d, reader).map((t) => t.id) : [d]);
  for (const m of models.values()) {
    // A reference read as a destination must be one the model reads; a money mover reads every one so.
    if (m.destination_reads?.length) {
      if (m.beneficiaries === "destinations") errors.push(`${m.id}: destination_reads on a "destinations" model (it reads every reference as a destination)`);
      const read = new Set(m.rows.flatMap((r) => r.modelDeps));
      for (const d of m.destination_reads) if (!read.has(d)) errors.push(`${m.id}: destination_reads names #${d}, which no row reads`);
    }
  }
  for (const m of models.values())
    for (const r of m.rows)
      for (const d of r.modelDeps) {
        if (isSpendingRef(d)) {
          const c = charities.get(d.slice(SPENDING_PREFIX.length));
          if (!c) errors.push(`${m.id}.${r.id}: unknown charity #${d}`);
          else if (!c.spending?.programme) errors.push(`${m.id}.${r.id}: #${d} has no spending on record (charities/${c.id}.json): record it, from its accounts or its evaluator's model, never a guess`);
          continue;
        }
        if (isCauseRef(d)) {
          const cause = d.slice(CAUSE_PREFIX.length);
          const portfolio = assumptions.portfolios?.[cause];
          if (!portfolio) errors.push(`${m.id}.${r.id}: #${d} has no portfolio (assumptions portfolios.${cause}): name its charities and weights from a published fund's grants`);
          else if (portfolio.members.some((p) => !charities.has(p.charity))) errors.push(`assumptions portfolios.${cause}: unknown charity ${portfolio.members.find((p) => !charities.has(p.charity))!.charity}`);
          else if (!targets(d, m.charity).length) errors.push(`${m.id}.${r.id}: no charity in #${d}'s portfolio is on the rankings`);
          continue;
        }
        if (isCharityRef(d)) {
          const [owner, charity] = splitCharityRef(d);
          if (!owners.has(owner) || !charities.has(charity)) errors.push(`${m.id}.${r.id}: unknown evaluator or charity #${d}`);
          else if (!targets(d).length) errors.push(`${m.id}.${r.id}: ${owner} doesn't rank ${charity} (#${d})`);
          continue;
        }
        const t = known(d);
        if (!t) errors.push(`${m.id}.${r.id}: unknown model #${d}`);
        else if (!t.output || !assumptions.units[t.output.unit]?.to_common) errors.push(`${m.id}.${r.id}: model #${d} has no result in common units`);
      }
  const state = new Map<string, 1 | 2>();
  const visit = (id: string, path: string[]) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) { errors.push(`model reference cycle ${[...path, id].join(" → ")}`); return; }
    state.set(id, 1);
    for (const d of modelDepsOf(known(id)).flatMap((x) => targets(x, known(id)?.charity))) visit(d, [...path, id]);
    state.set(id, 2);
  };
  for (const id of models.keys()) visit(id, []);
  if (!models.has(assumptions.common.benchmark)) errors.push(`assumptions: benchmark model ${assumptions.common.benchmark} doesn't exist`);
  return { models, charities, owners, assumptions, facts, errors, distributions: options.distributions };
}

/** Models a model's formulas reference directly (`#id`). */
export function modelDepsOf(m: ResolvedModel | undefined): string[] {
  return m ? [...new Set(m.rows.flatMap((r) => r.modelDeps ?? []))] : [];
}

/** `#cause:x`: the cause's portfolio of named charities, weighted by a published fund's grants (ranking.ts causeFigure). */
export const CAUSE_PREFIX = "cause:";
export const isCauseRef = (ref: string) => ref.startsWith(CAUSE_PREFIX);
/** `#spending:<charity>`: the charity's weight in a mean over charities, its programme spending in USD
 * (ranking.ts spendingOf); a number, not a model's result. */
export const SPENDING_PREFIX = "spending:";
export const isSpendingRef = (ref: string) => ref.startsWith(SPENDING_PREFIX);
/** `#owner:charity`: a charity's figure from one evaluator (src/engine/ranking.ts evaluatorFigure). */
export const isCharityRef = (ref: string) => ref.includes(":") && !isCauseRef(ref) && !isSpendingRef(ref);
export const splitCharityRef = (ref: string) => ref.split(":") as [owner: string, charity: string];

/** The models a reference reads: the model itself, or every model behind a charity's or a cause's figure.
 * `reader` is the reading model's charity, which a cause's figure leaves out. */
export function refTargets(lib: Library, ref: string, reader?: string): ResolvedModel[] {
  if (isSpendingRef(ref)) return [];
  if (isCauseRef(ref)) return causeModels(lib, ref.slice(CAUSE_PREFIX.length), reader);
  if (isCharityRef(ref)) return evaluatorFigureModels(lib, ...splitCharityRef(ref));
  const m = lib.models.get(ref);
  return m ? [m] : [];
}

/** Every model a model's result depends on through `#id` references, directly or not (a charity
 * reference stands for the models its figure reads). */
export function referencedModels(lib: Library, m: ResolvedModel): ResolvedModel[] {
  const seen = new Map<string, ResolvedModel>();
  const walk = (x: ResolvedModel) => {
    for (const d of modelDepsOf(x).flatMap((r) => (isCharityRef(r) || isCauseRef(r) ? refTargets(lib, r, x.charity).map((t) => t.id) : [r]))) {
      const t = lib.models.get(d);
      if (!t || seen.has(d) || d === m.id) continue;
      seen.set(d, t);
      walk(t);
    }
  };
  walk(m);
  return [...seen.values()];
}

// A referenced model's result per dollar in common units, cached per assumption-values object (the
// sliders, a sensitivity swing): the same reference read by many rows, or by every input swing of a
// sensitivity run, is computed once; per set of models, so a library with a model added reads it.
const resultCache = new WeakMap<Map<string, ResolvedModel>, WeakMap<Record<string, number>, Map<string, number>>>();
const computing = new Set<string>();

/** Another model's live result, as `#id` reads it: its bottom line per dollar in common units (units of
 * value), in our view, under `av` (the reader's values, never another model's evaluator pins), with no
 * edits. `reader`, the reading model's charity, is left out of a cause's figure (`#cause:x`). NaN for an
 * unknown model or a cycle (buildLibrary reports both). */
export function modelResult(lib: Library, id: string, av: Record<string, number>, reader?: string): number {
  let byValues = resultCache.get(lib.models);
  if (!byValues) resultCache.set(lib.models, (byValues = new WeakMap()));
  let cache = byValues.get(av);
  if (!cache) byValues.set(av, (cache = new Map()));
  const cause = isCauseRef(id);
  const key = cause ? `${id}@${reader ?? ""}` : id;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  if (isSpendingRef(id)) return spendingOf(lib, id.slice(SPENDING_PREFIX.length));
  const m = cause || isCharityRef(id) ? undefined : lib.models.get(id);
  if ((!m && !cause && !isCharityRef(id)) || computing.has(key)) return NaN;
  computing.add(key);
  try {
    const one = (t: ResolvedModel) => modelResult(lib, t.id, av);
    const v = m ? bottomLine(lib, m, av).common
      : cause ? causeFigure(lib, id.slice(CAUSE_PREFIX.length), reader, one, (t) => !ranks(lib, t, av))
      : evaluatorFigure(lib, ...splitCharityRef(id), one);
    cache.set(key, v);
    return v;
  } finally {
    computing.delete(key);
  }
}

/** Rows a unit's conversion reads from the model it converts (bare names in `to_common`). */
function unitRows(toCommon: string | undefined): string[] {
  if (!toCommon) return [];
  try {
    return [...refs(parse(toCommon)).rows];
  } catch {
    return [];
  }
}

/** Shared facts a unit's conversion reads (`@file.row`). */
function unitFacts(toCommon: string | undefined): string[] {
  if (!toCommon) return [];
  try {
    return [...refs(parse(toCommon)).facts];
  } catch {
    return [];
  }
}

function topoOrder(id: string, rows: ResolvedRow[], byId: Map<string, ResolvedRow>, errors: string[]): string[] {
  const order: string[] = [];
  const state = new Map<string, 1 | 2>();
  const visit = (rid: string, path: string[]) => {
    if (state.get(rid) === 2 || !byId.has(rid)) return;
    if (state.get(rid) === 1) { errors.push(`${id}: formula cycle ${[...path, rid].join(" → ")}`); return; }
    state.set(rid, 1);
    for (const d of byId.get(rid)!.deps) visit(d, [...path, rid]);
    state.set(rid, 2);
    order.push(rid);
  };
  for (const r of rows) visit(r.id, []);
  return order;
}

export type Pick = "low" | "best" | "high";

export function pickValue(value: number | Range | undefined, pick: Pick = "best"): number {
  if (value === undefined) return NaN;
  if (typeof value === "number") return value;
  return value[pick] ?? value.best;
}

export function hasRange(value: number | Range | undefined): value is Range {
  return typeof value === "object" && (value.low ?? value.best) !== (value.high ?? value.best);
}

/** Every shared assumption's value: the reader's where they set one, else the default. A fixed rate
 * (taken from evidence, not offered as a slider) always has its default, whatever an old link says. The
 * reader's values are taken as given, past a slider's ends too: src/lib/share-values.ts says which
 * values a reader may set (the panel, share links and the MCP server all apply it). */
export function assumptionValues(a: Assumptions, user: Record<string, number> = {}): Record<string, number> {
  // A derived assumption has no value of its own: formulas read it as its formula (expandDerived).
  return Object.fromEntries(a.rows.filter((r) => r.formula === undefined).map((r) => [r.id, (r.fixed ? undefined : user[r.id]) ?? pickValue(r.value)]));
}

// --- Derived assumptions ----------------------------------------------------------------------------

const derivedCache = new WeakMap<Assumptions, Map<string, string>>();
/** Shared assumptions worked out from others: rows of assumptions with a formula (over $assumptions
 * and @facts) in place of a value. No slider of their own, no value in assumptionValues: wherever a
 * formula names one (a model's rows, a unit's conversion), it reads the formula instead
 * (expandDerived), so the result, its sensitivity, its uncertainty and its tree all move with the
 * sliders it rests on, and an evaluator view pins those sliders, never the derived one. */
export function derivedAssumptions(a: Assumptions): Map<string, string> {
  let d = derivedCache.get(a);
  if (!d) derivedCache.set(a, (d = new Map(a.rows.filter((r) => r.formula !== undefined).map((r) => [r.id, r.formula!]))));
  return d;
}

/** A formula with every derived assumption it names replaced by its formula, in parentheses. */
export function expandDerived(a: Assumptions, formula: string): string {
  const d = derivedAssumptions(a);
  if (!d.size) return formula;
  let out = formula;
  for (let depth = 0; depth < 8; depth++) {
    const next = out.replace(/\$([a-z_][a-z0-9_]*)/gi, (ref, id: string) => (d.has(id) ? `(${d.get(id)})` : ref));
    if (next === out) return out;
    out = next;
  }
  throw new Error("derived assumptions refer to each other in a cycle");
}

/** A unit's conversion into the common unit as it is evaluated: derived assumptions expanded. */
export function unitFormula(a: Assumptions, unit: string): string | undefined {
  const to = a.units[unit]?.to_common;
  // A unit's conversion values deaths wherever they fall (a tonne of CO₂'s): at the world's figures.
  return to === undefined ? undefined : expandDerived(a, withLivesAdded(a, to, { world: 1 }));
}

/** The assumption values a view computes with: the evaluator view pins what the evaluator used. */
export function viewAssumptions(m: ResolvedModel, av: Record<string, number>, view: View): Record<string, number> {
  if (view !== "evaluator") return av;
  // The evaluator's own sheet counts its side effects in full, and no life that never starts unless
  // the model pins the weight (an evaluator who counted them).
  const full: Record<string, number> = {
    ...(SIDE_EFFECT_WEIGHT in av && av[SIDE_EFFECT_WEIGHT] !== 1 ? { [SIDE_EFFECT_WEIGHT]: 1 } : {}),
    ...(av[NEVER_STARTED_WEIGHT] ? { [NEVER_STARTED_WEIGHT]: 0 } : {}),
    // Nor the people and animals a result adds (src/engine/population.ts): the sheet's own figures stand.
    ...(av[LIVES_ADDED] ? { [LIVES_ADDED]: 0 } : {}),
  };
  return m.evaluator ? { ...av, ...full, ...m.evaluator.assumptions } : { ...av, ...full };
}

// --- Side effects ------------------------------------------------------------------------------------

/** How much side effects count (rows marked `side_effect`): 1 in full, 0 not at all. */
export const SIDE_EFFECT_WEIGHT = "side_effect_weight";

/** How much the good in lives that never start counts (rows marked `never_started`, docs/normalization.md
 * 2.25): 0 not at all (the suffering in them always counts), 1 like anyone's. */
export const NEVER_STARTED_WEIGHT = "never_started_weight";

/** The marks that make a row read through a weight: a side effect's form, the good of lives that never start. */
export type RowWeights = Map<string, { side?: "added" | "factor"; neverStarted?: boolean }>;

/** A formula with every reference to a marked row of its model read through the row's weight. A side
 * effect: `added` as $side_effect_weight × row, `factor` as 1 + $side_effect_weight × (row − 1). The
 * good of lives that never start: $never_started_weight × row; with `added`, both weights. The rows
 * themselves keep their own values (an evaluator's sheet still reproduces); what reads them moves. */
export function withRowWeights(n: Node, marks: RowWeights): Node {
  if (!marks.size) return n;
  const w: Node = { type: "ref", scope: "assumption", name: SIDE_EFFECT_WEIGHT };
  const life: Node = { type: "ref", scope: "assumption", name: NEVER_STARTED_WEIGHT };
  const walk = (x: Node): Node => {
    switch (x.type) {
      case "ref": {
        const mark = x.scope === "row" ? marks.get(x.name) : undefined;
        if (!mark) return x;
        const one: Node = { type: "num", value: 1 };
        const started: Node = mark.neverStarted ? { type: "bin", op: "*", left: life, right: x } : x;
        return mark.side === "added"
          ? { type: "bin", op: "*", left: w, right: started }
          : mark.side === "factor"
          ? { type: "bin", op: "+", left: one, right: { type: "bin", op: "*", left: w, right: { type: "bin", op: "-", left: x, right: one } } }
          : started;
      }
      // A part that reads no marked row stays the node it was: shared parts and their names go by identity.
      case "neg": { const a = walk(x.arg); return a === x.arg ? x : { ...x, arg: a }; }
      case "bin": { const l = walk(x.left), r = walk(x.right); return l === x.left && r === x.right ? x : { ...x, left: l, right: r }; }
      case "call": { const args = x.args.map(walk); return args.every((a, i) => a === x.args[i]) ? x : { ...x, args }; }
      default: return x;
    }
  };
  return walk(n);
}

/** A formula with one assumption read as a fixed number. */
export function withAssumptionAt(n: Node, name: string, value: number): Node {
  const walk = (x: Node): Node => {
    switch (x.type) {
      case "ref": return x.scope === "assumption" && x.name === name ? { type: "num", value } : x;
      case "neg": { const a = walk(x.arg); return a === x.arg ? x : { ...x, arg: a }; }
      case "bin": { const l = walk(x.left), r = walk(x.right); return l === x.left && r === x.right ? x : { ...x, left: l, right: r }; }
      case "call": { const args = x.args.map(walk); return args.every((a, i) => a === x.args[i]) ? x : { ...x, args }; }
      default: return x;
    }
  };
  return walk(n);
}

/** An input row's value in a view: the evaluator view uses the published value where ours differs. */
export function inputValue(r: Row, view: View, pick: Pick = "best"): number {
  return pickValue(view === "evaluator" && r.published !== undefined ? r.published : r.value, pick);
}

/** Whether a row acts as an input in a view: an input row, or, in the evaluator view, a calculated row
 * that carries the evaluator's own number (`published`). */
export function actsAsInput(r: Row & { node?: Node }, view: View): boolean {
  return !r.node || (view === "evaluator" && r.published !== undefined);
}

export function inputRange(r: Row, view: View): number | Range | undefined {
  return view === "evaluator" && r.published !== undefined ? r.published : r.value;
}

/** Every row's value. `inputs` overrides this model's inputs by row id, shared facts by "@key" and
 * another model's live result by "#id". The result also holds each model read live, under "#id". */
export function compute(
  lib: Library,
  m: ResolvedModel,
  av: Record<string, number>,
  inputs: Record<string, number> = {},
  view: View = "charityevals",
): Record<string, number> {
  const { v, models } = run(lib, m, av, inputs, view);
  const p = rowProgram(m);
  const vals: Record<string, number> = {};
  for (let k = 0; k < p.rows.length; k++) vals[p.rows[k].id] = v[k];
  for (const [id, x] of Object.entries(models)) vals[`#${id}`] = x;
  return vals;
}

/** The rows a headline reads: the output and the rows its unit's conversion reads. */
function headRows(lib: Library, m: ResolvedModel, av: Record<string, number>, inputs: Record<string, number>, view: View, more: string[] = []): Record<string, number> {
  const { v } = run(lib, m, av, inputs, view);
  const p = rowProgram(m);
  const out: Record<string, number> = {};
  for (let i = 0; i < p.head.length; i++) out[p.head[i]] = v[p.at.get(p.head[i]) ?? -1];
  for (const id of more) out[id] = v[p.at.get(id) ?? -1];
  return out;
}

type Graph = {
  /** Per row: the rows (by position) that read it; and per fact and model, the rows that read it. */
  users: number[][];
  factReaders: Map<string, number[]>;
  modelReaders: Map<string, number[]>;
  /** Per row: it and every row computed from it, in computing order (filled as needed). */
  down: Map<number, number[]>;
};
type Program = {
  rows: ResolvedRow[];
  at: Map<string, number>;
  /** The rows a headline reads. */
  head: string[];
  /** Full runs so far: a model computed once (a page build, a check) is walked as it is; from the
   * second run its formulas are compiled (`fns`), and its graph is built for the first partial run. */
  runs: number;
  fns?: (Compiled | undefined)[];
  graph?: Graph;
};
const programs = new WeakMap<ResolvedModel, Program>();
/** A model's rows in computing order. */
function rowProgram(m: ResolvedModel): Program {
  let p = programs.get(m);
  if (!p) {
    const at = new Map(m.order.map((id, k) => [id, k]));
    programs.set(m, (p = { rows: m.order.map((id) => m.byId.get(id)!), at, head: m.output ? [m.output.row, ...m.conversionRows] : [], runs: 0 }));
  }
  return p;
}

/** Each formula compiled once (expr.ts compile). */
function compiled(p: Program): (Compiled | undefined)[] {
  // A row read with the lives it adds repeats long parts: they are worked out once per run (expr.ts).
  if (!p.fns) {
    const share = new Map<number, { n: number }>();
    p.fns = p.rows.map((r) => (r.node ? compile(r.node, (n) => p.at.get(n) ?? -1, r.livesAdded?.length ? share : undefined) : undefined));
  }
  return p.fns;
}

function graphOf(p: Program): Graph {
  if (!p.graph) {
    const users: number[][] = p.rows.map(() => []);
    const factReaders = new Map<string, number[]>(), modelReaders = new Map<string, number[]>();
    const add = (map: Map<string, number[]>, key: string, k: number) => { let l = map.get(key); if (!l) map.set(key, (l = [])); l.push(k); };
    p.rows.forEach((r, k) => {
      if (!r.node) return;
      const u = refs(r.node);
      for (const n of u.rows) { const j = p.at.get(n); if (j !== undefined) users[j].push(k); }
      for (const f of u.facts) add(factReaders, f, k);
      for (const d of u.models) add(modelReaders, d, k);
    });
    p.graph = { users, factReaders, modelReaders, down: new Map() };
  }
  return p.graph;
}

/** A row and every row computed from it, in computing order. */
function downstream(g: Graph, k: number): number[] {
  let d = g.down.get(k);
  if (!d) {
    const seen = new Set<number>([k]);
    const stack = [k];
    while (stack.length) for (const j of g.users[stack.pop()!]) if (!seen.has(j)) { seen.add(j); stack.push(j); }
    g.down.set(k, (d = [...seen].sort((x, y) => x - y)));
  }
  return d;
}

/** Every row's value by position, and each model read live (`#id`). */
type Run = { v: number[]; models: Record<string, number> };

// A model's values with no inputs changed, per assumption values and view: computed once (a model's
// headline, its result read by other models and its page all ask for it), and the base a sensitivity
// swing or an uncertainty step starts from, changing one input and recomputing only the rows that read it.
const bases = new WeakMap<Record<string, number>, WeakMap<ResolvedModel, Partial<Record<View, Run>>>>();

function run(lib: Library, m: ResolvedModel, av: Record<string, number>, inputs: Record<string, number>, view: View): Run {
  const p = rowProgram(m);
  const a = viewAssumptions(m, av, view);
  const keys = Object.keys(inputs);
  let byModel = bases.get(av);
  if (!byModel) bases.set(av, (byModel = new WeakMap()));
  let byView = byModel.get(m);
  if (!byView) byModel.set(m, (byView = {}));
  if (!keys.length && byView[view]) return byView[view]!;
  const base = keys.length ? (byView[view] ??= run(lib, m, av, {}, view)) : undefined;
  // Another model's result is kept beside the rows, so every later lookup over these values (the tree,
  // uncertainty) reads the same number. It is always our view at the reader's values: the evaluator
  // view of this model doesn't pin another model's rates, but it never discounts an estimate for its
  // age or weighs it by distance (readerValues). A model read as a stand-in for this one's own work is
  // read without its distance weight, missing-data step, age or risk: this model's apply (refValues); a
  // destination with them.
  const models: Record<string, number> = base ? { ...base.models } : {};
  for (const k of keys) if (k.startsWith("#")) models[k.slice(1)] = inputs[k];
  const other = (scope: Scope, n: string) =>
    scope === "model" ? (models[n] ??= inputs[`#${n}`] ?? modelResult(lib, n, refValues(m, av, view, n), m.charity))
    : inputs[`@${n}`] ?? pickValue(lib.facts.get(n)?.value);
  const n = p.rows.length;
  const env: Env = { v: base ? base.v.slice() : new Array<number>(n).fill(NaN), a, other };
  // The evaluator view takes a calculated row's published number over its formula: a row that reads a
  // shared fact in our view keeps the evaluator's own figure there.
  const formula = (k: number) => !!p.rows[k].node && !(view === "evaluator" && p.rows[k].published !== undefined);
  if (!base) {
    if (p.runs++ === 0) {
      // The first run walks the formulas: compiling pays only for a model computed again.
      const look = (scope: Scope, name: string) => (scope === "row" ? env.v[p.at.get(name) ?? -1] ?? NaN : scope === "assumption" ? a[name] ?? NaN : other(scope, name));
      // Rows read with the lives they add share their long parts: worked out once for this run.
      let walked: Map<Node, number> | undefined;
      for (let k = 0; k < n; k++) {
        const r = p.rows[k];
        env.v[k] = inputs[r.id] ?? (formula(k) ? evaluate(r.node!, look, r.livesAdded ? (walked ??= new Map()) : undefined) : inputValue(r, view));
      }
      return (byView[view] = { v: env.v, models });
    }
    const fns = compiled(p);
    for (let k = 0; k < n; k++) {
      const r = p.rows[k];
      env.v[k] = inputs[r.id] ?? (formula(k) ? fns[k]!(env) : inputValue(r, view));
    }
    return (byView[view] = { v: env.v, models });
  }
  // From the base: only the rows given a value or reading a changed fact or model, and the rows
  // computed from them, are recomputed, in computing order.
  const g = graphOf(p), fns = compiled(p);
  const roots: number[] = [];
  for (const key of keys) {
    if (key[0] === "@") roots.push(...(g.factReaders.get(key.slice(1)) ?? []));
    else if (key[0] === "#") roots.push(...(g.modelReaders.get(key.slice(1)) ?? []));
    else { const k = p.at.get(key); if (k !== undefined) roots.push(k); }
  }
  const affected = roots.length === 1 ? downstream(g, roots[0]) : [...new Set(roots.flatMap((k) => downstream(g, k)))].sort((x, y) => x - y);
  for (const k of affected) {
    const x = inputs[p.rows[k].id];
    if (x !== undefined) env.v[k] = x;
    else if (formula(k)) env.v[k] = fns[k]!(env);
  }
  return { v: env.v, models };
}

/** Whether a model's result can be put on the common scale and ranked. */
export function comparable(lib: Library, m: ResolvedModel): boolean {
  return !!(m.output && lib.assumptions.units[m.output.unit]?.to_common);
}

/** What one unit is worth in common units. A unit's conversion reads shared assumptions and, for a
 * unit that declares one (climate's `air_pollution_weight`), a fixed row of the model it converts:
 * `rows` are that model's computed values. */
export function toCommon(lib: Library, unit: string, av: Record<string, number>, rows: Record<string, number> = {}, inputs: Record<string, number> = {}): number {
  const to = unitFormula(lib.assumptions, unit);
  return to ? evaluate(parse(to), conversionLookup(lib, av, rows, inputs)) : NaN;
}

/** The lookup a unit's conversion evaluates with: assumptions, shared facts (a fixed figure such as
 * GiveWell's value of an adult's death, read from its one source; `inputs` overrides one by "@key", as
 * a sensitivity swing does), and the converted model's own rows. */
export function conversionLookup(lib: Library, av: Record<string, number>, rows: Record<string, number> = {}, inputs: Record<string, number> = {}) {
  return (scope: Scope, n: string) =>
    scope === "assumption" ? av[n] ?? NaN : scope === "row" ? rows[n] ?? NaN : scope === "model" ? NaN : inputs[`@${n}`] ?? pickValue(lib.facts.get(n)?.value);
}

/** The site's headline unit, years of healthy life (DALYs averted) per $1,000 donated, in common units
 * per dollar: results anywhere on the site are the common value divided by this. */
export function perHealthyYearPer1000(av: Record<string, number>): number {
  return av.uov_per_daly / 1000;
}

const UOV_PER_DALY: Node = { type: "ref", scope: "assumption", name: "uov_per_daly" };

/** The headline every page shows, as a formula over `result` (a model's own result per dollar): the
 * unit's conversion into the common unit, factor by factor, divided by a healthy year's value, per
 * $1,000. Where the conversion already multiplies by that value, the two cancel and neither appears,
 * so ranges and uncertainty never vary a number the headline doesn't depend on. */
export function headlineNode(result: Node, toCommon: string): Node {
  const factors: { node: Node; inv: boolean }[] = [];
  const split = (n: Node, inv: boolean) => {
    if (n.type === "bin" && (n.op === "*" || n.op === "/")) {
      split(n.left, inv);
      split(n.right, n.op === "/" ? !inv : inv);
    } else if (!(n.type === "num" && n.value === 1)) factors.push({ node: n, inv });
  };
  split(parse(toCommon), false);
  const i = factors.findIndex((f) => !f.inv && f.node.type === "ref" && f.node.scope === "assumption" && f.node.name === "uov_per_daly");
  if (i >= 0) factors.splice(i, 1);
  else factors.push({ node: UOV_PER_DALY, inv: true });
  factors.push({ node: { type: "num", value: 1000 }, inv: false });
  return factors.reduce<Node>((acc, f) => ({ type: "bin", op: f.inv ? "/" : "*", left: acc, right: f.node }), result);
}

const conversions = new Map<string, Node>();

/** What turns a model's result per dollar in `unit` into the headline: undefined for a unit with no
 * exchange rate. */
export function headlineConversion(lib: Library, unit: string): Node | undefined {
  const to = unitFormula(lib.assumptions, unit);
  if (!to) return undefined;
  let n = conversions.get(to);
  if (!n) conversions.set(to, (n = headlineNode({ type: "num", value: 1 }, to)));
  return n;
}

// --- An estimate's age (docs/normalization.md 2.11) -------------------------------------------------

/** The slider for how much less an estimate counts for each year since it was made. */
export const AGE_DISCOUNT = "estimate_age_discount";

/** A date as a year with a fraction: "2016-05-20" → 2016.38. A month or a year alone stands for its
 * middle (the 15th; 1 July), so an estimate dated only "2016" is counted from mid-2016. NaN for
 * anything else. */
export function dateInYears(date: string): number {
  const d = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(date);
  if (!d) return NaN;
  const y = Number(d[1]), mo = d[2] === undefined ? 7 : Number(d[2]), day = d[3] === undefined ? (d[2] === undefined ? 1 : 15) : Number(d[3]);
  const t = Date.UTC(y, mo - 1, day);
  // 2016-13-01 or 2016-02-30 would roll over into another date.
  if (new Date(t).getUTCMonth() !== mo - 1 || new Date(t).getUTCDate() !== day) return NaN;
  return y + (t - Date.UTC(y, 0, 1)) / (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1));
}

/** How old a model's estimate is, in years: from its source.published to the date the site's data is
 * counted to (assumptions `common.estimate_age_as_of`), never the build's clock, so a result is the
 * same whenever it is computed. 0 for an estimate dated after that; undefined where either date is
 * missing (buildLibrary requires a date on every model with an output). */
export function estimateAge(lib: Library, m: ResolvedModel): number | undefined {
  const asOf = lib.assumptions.common.estimate_age_as_of;
  const made = m.source?.published;
  if (!asOf || !made) return undefined;
  const age = dateInYears(asOf) - dateInYears(made);
  return Number.isFinite(age) ? Math.max(0, age) : undefined;
}

const ageNodes = new WeakSet<Node>();
const ageYears = new WeakSet<Node>();
/** Whether a node is the divisor for an estimate's age, or the years in it, so the tree can name them. */
export const isAgeDivisor = (n: Node) => ageNodes.has(n);
export const isAgeYears = (n: Node) => ageYears.has(n);

/** What a result is divided by for its estimate's age, (1 + $estimate_age_discount) ^ age: the factor
 * is (1 + d) ^ −age, written like the time discount ($discount_rate). Undefined in the evaluator view
 * (it never applies there), in a library without the slider (an old commit's), and for an estimate
 * with no age. */
export function ageDivisorNode(lib: Library, m: ResolvedModel, view: View = "charityevals"): Node | undefined {
  if (view === "evaluator" || !lib.assumptions.rows.some((r) => r.id === AGE_DISCOUNT)) return undefined;
  const age = estimateAge(lib, m);
  if (!age) return undefined;
  const years: Node = { type: "num", value: age };
  const n: Node = {
    type: "bin", op: "^",
    left: { type: "bin", op: "+", left: { type: "num", value: 1 }, right: { type: "ref", scope: "assumption", name: AGE_DISCOUNT } },
    right: years,
  };
  ageNodes.add(n);
  ageYears.add(years);
  return n;
}

/** The factor for a model's age at assumption values `a` (the view's own): 1 where none applies. */
export function ageFactor(lib: Library, m: ResolvedModel, a: Record<string, number>, view: View = "charityevals"): number {
  const n = ageDivisorNode(lib, m, view);
  return n ? 1 / evaluate(n, (scope, name) => (scope === "assumption" ? a[name] ?? NaN : NaN)) : 1;
}

/** The toggle that leaves estimates older than `common.old_estimate_years` out of the rankings. */
export const IGNORE_OLD = "ignore_old_estimates";

/** Whether the rankings leave this model out at assumption values `a`: the toggle is on and the
 * estimate is older than the cutoff (docs/normalization.md 2.15). Only which models rank changes, and so
 * a cause's figure on the rankings (`#cause:x`); a model's own result, and a read of it or of its
 * charity (`#id`, `#owner:charity`), doesn't. */
/** Whether a model counts in the rankings at values `a`: never a purely theoretical one (shown on its pages,
 * never ranked: docs/normalization.md), nor one the reader leaves out as too old. */
export function ranks(lib: Library, m: ResolvedModel, a: Record<string, number>): boolean {
  return !m.theoretical && !tooOld(lib, m, a);
}

/** An idea's charity record (build-idea-cea): the hypothetical new charity, whose every model is an idea
 * no charity runs yet (`theoretical` without `runs`). It has its pages and sits on the Ideas page, but
 * not in the lists of charities (owner decision, 2026-11-29). */
export function isIdeaCharity(lib: Library, charity: string): boolean {
  const ms = modelsOf(lib, charity);
  return ms.length > 0 && ms.every((m) => !!m.theoretical && !m.theoretical.runs);
}

export function tooOld(lib: Library, m: ResolvedModel, a: Record<string, number>): boolean {
  const cutoff = lib.assumptions.common.old_estimate_years;
  if (!a[IGNORE_OLD] || cutoff === undefined) return false;
  return (estimateAge(lib, m) ?? 0) > cutoff;
}

// --- Lives near and far (docs/normalization.md 2.13) ------------------------------------------------

/** Where the reader lives: an ISO 3166 numeric code (facts/countries.json), 0 for not set. */
export const HOME_COUNTRY = "home_country";
/** How much less a life counts for each step further from the reader: their country, the rest of
 * their world region, the rest of the world. */
export const DISTANCE_DISCOUNT = "distance_discount";

const factorLabels = new WeakMap<Node, string>();
/** A name for a node of the distance weight or the missing-data factor, so the tree can show it. */
export const distanceLabel = (n: Node) => factorLabels.get(n);

/** Names for the parts a formula takes when it is read with the lives it adds (src/engine/population.ts):
 * the tree shows each as one part with its name, not as the arithmetic behind it. */
function labelLives(node: Node): Node {
  const walk = (n: Node) => {
    if (n.type === "call") {
      const first = n.args[0];
      if (n.fn === "if" && first?.type === "ref" && first.scope === "assumption") {
        if (first.name === LIVES_ADDED) { factorLabels.set(n, "The people and animals this adds"); return; }
        if (first.name === NEVER_STARTED_WEIGHT) { factorLabels.set(n, "The good of lives that never start, as far as you count it"); return; }
      }
      n.args.forEach(walk);
    } else if (n.type === "bin") { walk(n.left); walk(n.right); }
    else if (n.type === "neg") walk(n.arg);
  };
  walk(node);
  return node;
}
const distanceNodes = new WeakMap<ResolvedModel, Node | null>();

const num = (value: number): Node => ({ type: "num", value });
const assumption = (name: string): Node => ({ type: "ref", scope: "assumption", name });
const bin = (op: "+" | "-" | "*" | "=", left: Node, right: Node): Node => ({ type: "bin", op, left, right });
const sumOf = (parts: Node[]): Node => (parts.length === 0 ? num(0) : parts.length === 1 ? parts[0] : { type: "call", fn: "sum", args: parts });
const times = (share: number, n: Node): Node => (share === 1 ? n : bin("*", num(share), n));

/** The weight a model's result takes for where the lives it helps are, in our view: each country's
 * share of them times (1 − d)^steps, 0 steps for the reader's country, 1 for the rest of its world
 * region, 2 for the rest of the world. Written out,
 *   if($home_country = 0, 1, (1 − d)² + d × s + d × (1 − d) × S)
 * with s the share in the reader's country and S the share in their region (their country included),
 * so it is exactly 1 with no country set or at d = 0. Undefined in the evaluator view, in a library
 * without the sliders (an old commit's), for a model with no beneficiaries, and for a charity that moves
 * money ("destinations"): each destination it reads live brings its own weight (refValues). */
export function distanceNode(lib: Library, m: ResolvedModel, view: View = "charityevals"): Node | undefined {
  if (view === "evaluator" || !lib.assumptions.rows.some((r) => r.id === DISTANCE_DISCOUNT) || !lib.assumptions.rows.some((r) => r.id === HOME_COUNTRY)) return undefined;
  const cached = distanceNodes.get(m);
  if (cached !== undefined) return cached ?? undefined;
  const b = m.beneficiaries;
  let n: Node | undefined;
  if (b && b !== "destinations") {
    const home = assumption(HOME_COUNTRY), d = assumption(DISTANCE_DISCOUNT);
    // A "world" share is spread by population: its share in the reader's country is that country's
    // share of the world's people, in their region the region's.
    const shares: Record<string, number> = b === "world" ? { world: 1 } : b;
    const entries = Object.entries(shares).filter(([iso]) => byIso3.has(iso));
    const world = shares.world ?? 0;
    const regions = new Map<number, number>();
    for (const [iso, share] of entries) regions.set(byIso3.get(iso)!.region, (regions.get(byIso3.get(iso)!.region) ?? 0) + share);
    const call = (fn: string): Node => ({ type: "call", fn, args: [home] });
    const here = sumOf([
      ...entries.map(([iso, share]) => times(share, bin("=", home, num(byIso3.get(iso)!.m49)))),
      ...(world ? [times(world, call("population_share"))] : []),
    ]);
    const region = sumOf([
      ...[...regions].map(([code, share]) => times(Number(share.toPrecision(12)), bin("=", call("region_of"), num(code)))),
      ...(world ? [times(world, call("region_population_share"))] : []),
    ]);
    const oneMinus = bin("-", num(1), d);
    const weighed = bin("+", bin("+", { type: "bin", op: "^", left: oneMinus, right: num(2) }, bin("*", d, here)), bin("*", bin("*", d, oneMinus), region));
    n = { type: "call", fn: "if", args: [bin("=", home, num(0)), num(1), weighed] };
    factorLabels.set(n, "For where the lives it helps are");
    factorLabels.set(here, "Share of the lives it helps in your country");
    factorLabels.set(region, "Share in your world region (your country included)");
  }
  distanceNodes.set(m, n ?? null);
  return n;
}

/** The distance weight at assumption values `a` (the view's own): 1 where none applies. */
export function distanceFactor(lib: Library, m: ResolvedModel, a: Record<string, number>, view: View = "charityevals"): number {
  const n = distanceNode(lib, m, view);
  return n ? evaluate(n, (scope, name) => (scope === "assumption" ? a[name] ?? NaN : NaN)) : 1;
}

// --- Missing outcome data (docs/normalization.md 2.12) ---------------------------------------------

/** How much a result whose outcome isn't measured for the charity counts (accounting, default 50%). */
export const MISSING_DATA_DISCOUNT = "missing_data_discount";

const missingNodes = new WeakMap<ResolvedModel, Node | null>();

/** The factor an imported model's result takes for the share of it that isn't measured for this
 * charity (its `missing_data.thin_share`, s), in our view: 1 − s × (1 − $missing_data_discount), the
 * measured share in full and the thin share at the slider, written so it is exactly 1 at a slider of 1
 * and the slider itself for a wholly thin model. Undefined in the evaluator view, in a library without
 * the slider (an old commit's), for a measured model (s = 0) and for charityevals' own models (no
 * `missing_data`: their branches' missing_data_adj rows apply the slider, so it never counts twice). */
export function missingDataNode(lib: Library, m: ResolvedModel, view: View = "charityevals"): Node | undefined {
  if (view === "evaluator" || !lib.assumptions.rows.some((r) => r.id === MISSING_DATA_DISCOUNT)) return undefined;
  const cached = missingNodes.get(m);
  if (cached !== undefined) return cached ?? undefined;
  const s = m.missing_data?.thin_share ?? 0;
  let n: Node | undefined;
  if (s > 0) {
    const d = assumption(MISSING_DATA_DISCOUNT);
    if (s === 1) n = d;
    else {
      const share = num(s);
      n = bin("-", num(1), bin("*", share, bin("-", num(1), d)));
      factorLabels.set(n, "For the part of the result that isn't measured");
      factorLabels.set(share, "Share of the result not measured for this charity");
    }
  }
  missingNodes.set(m, n ?? null);
  return n;
}

/** The missing-data factor at assumption values `a` (the view's own): 1 where none applies. */
export function missingDataFactor(lib: Library, m: ResolvedModel, a: Record<string, number>, view: View = "charityevals"): number {
  const n = missingDataNode(lib, m, view);
  return n ? evaluate(n, (scope, name) => (scope === "assumption" ? a[name] ?? NaN : NaN)) : 1;
}

// --- Risk (docs/normalization.md 2.18) ---------------------------------------------------------------

/** How much a long shot counts: what a 1-in-10 chance of 100 healthy years is worth to the reader in healthy
 * years for sure, from 10 (its odds times its payoff, the average) down to 1 (docs/normalization.md 2.18).
 * The power a on each chance is 2 − log10 of it: 1 at 10, 2 at 1. */
export const RISK_SETTING = "long_shot_value";
/** The risk value that turns the risk factor off (exactly 1): a model read by another (`#id`), the
 * simulation's own runs and the waterfall's start. */
export const RISK_OFF = -1;
/** The powers each model's risk-weighted result is stored at (src/engine/montecarlo.ts): 1 to 2 in tenths. */
export const RISK_POWERS = Array.from({ length: 11 }, (_, i) => 1 + i / 10);
/** Where the simulated average is more than this many times the best guess, a draw or two swamp the rest: a
 * remainder of large figures drawn independently down to zero (a cost net of donated goods), a divisor near
 * zero, a negative number of years in an exponent. No long shot does that: a chance that hits once in a
 * thousand draws pays about a thousand times its share of the best guess. The simulation is marked unstable
 * (src/engine/montecarlo.ts), and the risk factor never reads one stored beyond it,
 * so the model counts at its best guess and carries a caveat, rather than its average reaching the reader's
 * risk factor (Toys for Tots ranked first at 6.6 × 10³⁰ years of healthy life per dollar, December 2026). */
export const MAX_MEAN_MULTIPLE = 1e4;
/** The shares of a model's simulated result stored (src/engine/montecarlo.ts): 5% to 95% in steps of 5. */
export const QUANTILES = Array.from({ length: 19 }, (_, i) => (i + 1) / 20);
const MIDDLE = 9;

/** A model's result as a distribution, from its Monte Carlo at the defaults (generated/distributions.json). */
export type JointEnds = { inputs: Record<string, number>; assumptions: Record<string, number> };

export type Distribution = {
  /** The result at each of QUANTILES, as a multiple of the best guess (the model at its best values). */
  q: number[];
  /** The average result, as a multiple of the best guess. */
  mean: number;
  /** The result with long shots weighed at each of RISK_POWERS (1 is the average), as multiples of the best
   * guess: what the risk setting reads. */
  rw?: number[];
  /** The share of draws at zero or below: the chance the programme does no good (or harm). */
  zero: number;
  /** The simulation can't be relied on: its middle is more than 3× from the best guess, or its range runs
   * more than 100× either side of it, harm included (a small difference of large numbers, a ratio near zero). The model
   * then counts at its best guess at every risk, and carries a caveat. */
  unstable?: boolean;
  /** A result near zero (a net of large opposite effects, its simulated middle far from the best guess):
   * `q` holds the result itself, in its own units, at the defaults, whose best guess is `at`; the reader's
   * values move the range by the change in the best guess, and the risk setting doesn't move it. */
  additive?: boolean;
  at?: number;
  /** For `additive`: the headline per unit of the model's own result at the defaults, so factors applied
   * after the model (the distance weight, an estimate's age) scale the range as they scale every draw. */
  conv?: number;
  /** For a model with single-event chances: the middle of the same draws with each chance counted at its
   * value instead of happening or not, as a multiple of the best guess. The risk factor divides by it, so
   * the shape around the best guess is the smooth one's and a long shot's yes/no sits on top. With rare
   * events (a chance under 2%, montecarlo.ts RARE): the middle of those draws with the rare events missed,
   * over the best guess with them missed, so a positive long shot never lowers the headline. */
  middle?: number;
  /** At the defaults, from the one-at-a-time sensitivity (src/engine/sensitivity.ts): the share of the
   * uncertainty from judgment calls and shared assumptions, and how many inputs on the result's path have
   * no range. Stored so the rankings show the flags without working out every model's sensitivity. */
  judgment?: number;
  points?: number;
  /** For an unstable simulation, whose range is every input at its worst end and at its best: which end
   * each input takes in each case (from the sensitivity at the defaults; inputs by row id or @fact,
   * assumptions by id), so the rankings work out both cases at the reader's values without the sensitivity. */
  joint?: { low: JointEnds; high: JointEnds };
};

/** What the risk factor divides by: the smooth middle (the best guess at 50% for a model without
 * single-event chances). */
const anchorOf = (d: Distribution) => d.middle ?? d.q[MIDDLE];

const riskNodes = new WeakSet<Node>();
export const isRiskFactor = (n: Node) => riskNodes.has(n);

/** The factor for the reader's risk: the model's risk-weighted result at the reader's setting over its
 * simulated middle, so the shape around the best guess is the simulation's; at 10 its average (a long shot
 * at its odds times its payoff), lower settings counting chances at a power of themselves. Undefined in the
 * evaluator view, without the slider (an old commit's library) or a simulation of the model. */
export function riskNode(lib: Library, m: ResolvedModel, view: View = "charityevals"): Node | undefined {
  if (view === "evaluator" || !lib.assumptions.rows.some((r) => r.id === RISK_SETTING)) return undefined;
  const d = lib.distributions?.[m.id];
  if (!d || d.unstable || d.additive || !d.rw || !(anchorOf(d) > 0)) return undefined;
  // A stored shape from before the guard (or written by hand) that is absurd counts as unstable too.
  if (![d.mean, ...d.rw].every((x) => Math.abs(x / anchorOf(d)) <= MAX_MEAN_MULTIPLE)) return undefined;
  const power: Node = { type: "bin", op: "-", left: num(2), right: { type: "call", fn: "log10", args: [{ type: "call", fn: "max", args: [assumption(RISK_SETTING), num(0.01)] }] } };
  const weighted: Node = { type: "call", fn: "interp", args: [power, ...RISK_POWERS.flatMap((a, i) => [num(a), num(d.rw![i] / anchorOf(d))])] };
  // RISK_OFF reads 1: the factor off.
  const n: Node = { type: "call", fn: "if", args: [{ type: "bin", op: "<", left: assumption(RISK_SETTING), right: num(0) }, num(1), weighted] };
  riskNodes.add(n);
  factorLabels.set(n, "For how much long shots count");
  return n;
}

/** The caveat on a model whose simulation can't be relied on. */
export function unstableFlag(lib: Library, m: ResolvedModel): { level: "warn"; short: string; text: string } | undefined {
  return lib.distributions?.[m.id]?.unstable
    ? { level: "warn", short: "unstable", text: "Small changes to its inputs swing its result wildly, so its range can't be simulated reliably and the risk setting doesn't move it" }
    : undefined;
}

/** A model's plausible range (5% to 95% of its simulation) around a headline `central` that already
 * carries the reader's risk factor and `edits` (the reader's own numbers): undefined without a simulation. */
export function plausibleRange(lib: Library, m: ResolvedModel, central: number, a: Record<string, number>, edits: Record<string, number> = {}): { low: number; high: number } | undefined {
  const d = lib.distributions?.[m.id];
  if (d && !d.unstable && d.additive && d.at !== undefined) {
    // The model's own spread around its best guess, times what turns its result into the headline now
    // against at the defaults: a factor after the model scales every draw, the reader's other values move
    // the centre.
    const native = m.output ? compute(lib, m, a, edits)[m.output.row] : NaN;
    const k = d.conv && Number.isFinite(native) && native !== 0 && Number.isFinite(central / native) ? central / native / d.conv : 1;
    return { low: central + (d.q[0] - d.at) * k, high: central + (d.q[QUANTILES.length - 1] - d.at) * k };
  }
  if (!d || d.unstable || !(anchorOf(d) > 0)) return undefined;
  // The best guess from the headline: undefined where the risk factor is 0 (a long shot below its chance).
  const f = riskFactor(lib, m, a);
  const best = f > 0 ? central / f : headline(lib, m, { ...a, [RISK_SETTING]: RISK_OFF }, edits);
  return { low: (best * d.q[0]) / anchorOf(d), high: (best * d.q[QUANTILES.length - 1]) / anchorOf(d) };
}

/** The risk factor at assumption values `a` (the view's own): 1 where none applies. */
export function riskFactor(lib: Library, m: ResolvedModel, a: Record<string, number>, view: View = "charityevals"): number {
  const n = riskNode(lib, m, view);
  return n ? evaluate(n, (scope, name) => (scope === "assumption" ? a[name] ?? NaN : NaN)) : 1;
}

const modelConversions = new WeakMap<ResolvedModel, Partial<Record<View, { d: Distribution | undefined; node: Node | undefined }>>>();

/** What turns a model's result per dollar into its headline in a view: the unit's conversion
 * (headlineConversion) and, in our view, the factor for the estimate's age, the distance weight and an
 * imported model's missing-data factor. The one place they apply: the headline, bottomLine's common result (so `#id` references, the rankings and a meta
 * charity's destinations), sensitivity, uncertainty and the tree all read it from here. Undefined for
 * a unit with no exchange rate. */
export function modelConversion(lib: Library, m: ResolvedModel, view: View = "charityevals"): Node | undefined {
  let byView = modelConversions.get(m);
  if (!byView) modelConversions.set(m, (byView = {}));
  // A page may carry its own simulation of the model (its reader's edits): the conversion follows it.
  const d = lib.distributions?.[m.id];
  const hit = byView[view];
  if (hit && hit.d === d) return hit.node;
  const conv = m.output ? headlineConversion(lib, m.output.unit) : undefined;
  const node = conv && withReaderFactors(lib, m, conv, view);
  byView[view] = { d, node };
  return node;
}

/** A conversion (or a headline formula) divided by the age divisor and times the distance weight and
 * the missing-data factor, where they apply. */
function withReaderFactors(lib: Library, m: ResolvedModel, n: Node, view: View): Node {
  const age = ageDivisorNode(lib, m, view);
  const dist = distanceNode(lib, m, view);
  const missing = missingDataNode(lib, m, view);
  const risk = riskNode(lib, m, view);
  const aged: Node = age ? { type: "bin", op: "/", left: n, right: age } : n;
  const weighed: Node = dist ? { type: "bin", op: "*", left: aged, right: dist } : aged;
  const thin: Node = missing ? { type: "bin", op: "*", left: weighed, right: missing } : weighed;
  return risk ? { type: "bin", op: "*", left: thin, right: risk } : thin;
}

/** The headline as a formula over `result` (a model's own result per dollar, e.g. its output row):
 * headlineNode's conversion and, in our view, the age factor, the distance weight and the missing-data factor. Undefined for a unit with no exchange
 * rate. */
export function headlineExprOf(lib: Library, m: ResolvedModel, result: Node, view: View = "charityevals"): Node | undefined {
  const to = m.output && unitFormula(lib.assumptions, m.output.unit);
  if (!to) return undefined;
  return withReaderFactors(lib, m, headlineNode(result, to), view);
}

const readers = new WeakMap<Record<string, number>, Record<string, number>>();
/** The values a view reads other models (`#id`) at: the reader's own in our view; in the evaluator
 * view the same with no discount for age or distance, missing data counted in full and mobilised
 * resources credited in full (`$mobiliser_share` = 1, docs/normalization.md 2.24), so that view never
 * applies them, however deep. One object per `av`, so modelResult's cache still hits. */
export function readerValues(av: Record<string, number>, view: View): Record<string, number> {
  const riskMoves = RISK_SETTING in av && av[RISK_SETTING] !== RISK_OFF;
  const shareMoves = MOBILISER_SHARE in av && av[MOBILISER_SHARE] !== 1;
  if (view !== "evaluator" || (!av[AGE_DISCOUNT] && !av[DISTANCE_DISCOUNT] && !(MISSING_DATA_DISCOUNT in av && av[MISSING_DATA_DISCOUNT] !== 1) && !(SIDE_EFFECT_WEIGHT in av && av[SIDE_EFFECT_WEIGHT] !== 1) && !av[NEVER_STARTED_WEIGHT] && !av[LIVES_ADDED] && !riskMoves && !shareMoves)) return av;
  let r = readers.get(av);
  if (!r) readers.set(av, (r = { ...av, [AGE_DISCOUNT]: 0, [DISTANCE_DISCOUNT]: 0, ...(MISSING_DATA_DISCOUNT in av ? { [MISSING_DATA_DISCOUNT]: 1 } : {}), ...(SIDE_EFFECT_WEIGHT in av ? { [SIDE_EFFECT_WEIGHT]: 1 } : {}), ...(NEVER_STARTED_WEIGHT in av ? { [NEVER_STARTED_WEIGHT]: 0 } : {}), ...(LIVES_ADDED in av ? { [LIVES_ADDED]: 0 } : {}), ...(RISK_SETTING in av ? { [RISK_SETTING]: RISK_OFF } : {}), ...(MOBILISER_SHARE in av ? { [MOBILISER_SHARE]: 1 } : {}) }));
  return r;
}

const neutral = new WeakMap<Record<string, number>, Record<string, number>>();
const nearby = new WeakMap<Record<string, number>, Record<string, number>>();
/** Whether a model reads a reference (`#id`, `#owner:charity`, `#cause:x`, without the `#`) as a
 * destination: every reference of a charity that moves money ("destinations"), and those another model
 * names in `destination_reads` (money it grants or moves, and that money's counterfactual). */
export const readsAsDestination = (m: ResolvedModel, ref: string) => m.beneficiaries === "destinations" || !!m.destination_reads?.includes(ref);

/** The values a model reads another (`#id`) at. A destination (readsAsDestination) is read at its
 * figure on the rankings, with its missing-data step, age and risk: the good is done as well as the
 * destination does it. A charity that moves money ("destinations") also reads its distance weight (the
 * good is done where the destination works); a model with beneficiaries of its own reads it without
 * (its own weight applies, once, to the whole). Any other reference is a stand-in for the model's own
 * work (a comparable programme's result per dollar), read without the stand-in's weight, missing-data
 * step, age or risk: the reader's own apply once, to the whole. */
export function refValues(m: ResolvedModel, av: Record<string, number>, view: View, ref?: string): Record<string, number> {
  const r = readerValues(av, view);
  if (m.beneficiaries === "destinations") return r;
  if (ref !== undefined && readsAsDestination(m, ref)) {
    if (!r[DISTANCE_DISCOUNT]) return r;
    let n = nearby.get(r);
    if (!n) nearby.set(r, (n = { ...r, [DISTANCE_DISCOUNT]: 0 }));
    return n;
  }
  const missingMoves = MISSING_DATA_DISCOUNT in r && r[MISSING_DATA_DISCOUNT] !== 1;
  const riskMoves = RISK_SETTING in r && r[RISK_SETTING] !== RISK_OFF;
  if (!r[DISTANCE_DISCOUNT] && !r[AGE_DISCOUNT] && !missingMoves && !riskMoves) return r;
  let n = neutral.get(r);
  if (!n) neutral.set(r, (n = { ...r, [DISTANCE_DISCOUNT]: 0, [AGE_DISCOUNT]: 0, ...(MISSING_DATA_DISCOUNT in r ? { [MISSING_DATA_DISCOUNT]: 1 } : {}), ...(RISK_SETTING in r ? { [RISK_SETTING]: RISK_OFF } : {}) }));
  return n;
}

/** The model's bottom line per dollar, in its own unit and in the common unit. */
export function bottomLine(
  lib: Library,
  m: ResolvedModel,
  av: Record<string, number>,
  inputs: Record<string, number> = {},
  view: View = "charityevals",
) {
  if (!m.output) return { native: NaN, common: NaN };
  const vals = headRows(lib, m, av, inputs, view);
  const native = vals[m.output.row];
  const a = viewAssumptions(m, av, view);
  return { native, common: native * toCommon(lib, m.output.unit, a, vals, inputs) * ageFactor(lib, m, a, view) * distanceFactor(lib, m, a, view) * missingDataFactor(lib, m, a, view) * riskFactor(lib, m, a, view) };
}

/** The model's result as the site shows it: years of healthy life per $1,000 where its unit converts,
 * else its own result per dollar. */
export function headline(
  lib: Library,
  m: ResolvedModel,
  av: Record<string, number>,
  inputs: Record<string, number> = {},
  view: View = "charityevals",
): number {
  return headlineAndRows(lib, m, av, inputs, view).value;
}

/** A headline and the rows it was worked out from: the head rows, and any of `rows` asked for (the Monte
 * Carlo checks each draw's bounded shares). */
export function headlineAndRows(
  lib: Library,
  m: ResolvedModel,
  av: Record<string, number>,
  inputs: Record<string, number> = {},
  view: View = "charityevals",
  rows: string[] = [],
): { value: number; rows: Record<string, number> } {
  if (!m.output) return { value: NaN, rows: {} };
  const vals = headRows(lib, m, av, inputs, view, rows);
  const native = vals[m.output.row];
  const conv = modelConversion(lib, m, view);
  // The view's own rates: the evaluator view converts at the evaluator's pinned values (INV-8).
  const a = viewAssumptions(m, av, view);
  return { value: conv ? native * evaluate(conv, conversionLookup(lib, a, vals, inputs)) : native, rows: vals };
}

/** Assumptions that can change this model's headline in a view. */
export function usedAssumptions(lib: Library, m: ResolvedModel, view: View = "charityevals", lives = true): string[] {
  const used = new Set<string>();
  for (const r of m.rows) r.assumptionDeps.forEach((a) => used.add(a));
  // The lives a result adds move it with the sliders they read, in our view (`lives` false leaves them
  // out: the uncertainty engine counts what the rows themselves read).
  if (lives && view !== "evaluator") for (const r of m.rows) r.livesAdded?.forEach((a) => used.add(a));
  const conv = modelConversion(lib, m, view);
  if (conv) refs(conv).assumptions.forEach((a) => used.add(a));
  // A model read live (`#id`) moves with every assumption it reads, in our view.
  for (const t of referencedModels(lib, m)) usedAssumptions(lib, t, "charityevals", lives).forEach((a) => used.add(a));
  // A cause's figure (`#cause:x`) leaves out what the rankings leave out under `$ignore_old_estimates`.
  if (m.rows.some((r) => r.modelDeps.some(isCauseRef)) && lib.assumptions.rows.some((r) => r.id === IGNORE_OLD)) used.add(IGNORE_OLD);
  // The evaluator view never discounts an estimate for its age, its own or a model's it reads, never
  // weighs it by distance and never discounts an imported model for missing data.
  if (view === "evaluator") [AGE_DISCOUNT, DISTANCE_DISCOUNT, HOME_COUNTRY, SIDE_EFFECT_WEIGHT, RISK_SETTING].forEach((x) => used.delete(x));
  // Nor does it count lives that never start, unless the evaluator did (the model pins the weight).
  if (view === "evaluator" && !(m.evaluator && NEVER_STARTED_WEIGHT in m.evaluator.assumptions)) used.delete(NEVER_STARTED_WEIGHT);
  if (view === "evaluator" && !m.rows.some((r) => r.assumptionDeps.includes(MISSING_DATA_DISCOUNT))) used.delete(MISSING_DATA_DISCOUNT);
  // The evaluator view credits mobilised resources in full: its own rows by the pin (INV-22), the models it reads by readerValues.
  if (view === "evaluator" && (MOBILISER_SHARE in (m.evaluator?.assumptions ?? {}) || !m.rows.some((r) => r.assumptionDeps.includes(MOBILISER_SHARE)))) used.delete(MOBILISER_SHARE);
  // The evaluator view fixes its accounting choices; it never toggles them.
  if (view === "evaluator" && m.evaluator)
    for (const [id] of Object.entries(m.evaluator.assumptions))
      if (lib.assumptions.rows.find((r) => r.id === id)?.format === "toggle") used.delete(id);
  // A derived assumption is no slider: the ones it rests on are listed in its place.
  for (const id of derivedAssumptions(lib.assumptions).keys()) used.delete(id);
  return [...used];
}

/** A charity's models: by owner (owners.json order); within an owner, hand-built models before bulk
 * imports, then newest first. The first model of each owner is that owner's current view. Which model
 * ranks, and the charity's main page (src/lib/data.ts primaryOf), go by date alone, hand-built or not
 * (src/engine/ranking.ts); scripts/check.ts and bulk-writeups.ts still key write-ups on this order. */
export function modelsOf(lib: Library, charity: string): ResolvedModel[] {
  const order = [...lib.owners.keys()];
  const date = (m: ResolvedModel) => m.source?.published ?? "";
  return [...lib.models.values()]
    .filter((m) => m.charity === charity && m.kind === "charity" && m.output)
    .sort((a, b) => order.indexOf(a.owner) - order.indexOf(b.owner) || Number(!!a.bulk) - Number(!!b.bulk) || date(b).localeCompare(date(a)));
}

/** Each owner's current model of a charity: the first of theirs in modelsOf order. */
export function currentModelsOf(lib: Library, charity: string): ResolvedModel[] {
  const seen = new Set<string>();
  return modelsOf(lib, charity).filter((m) => !seen.has(m.owner) && seen.add(m.owner));
}

/** Shared facts this model reads: in its rows, and, given the library, in its unit's conversion into
 * the headline (climate's `@climate.*`), which can move its headline just the same. */
export function usedFacts(m: ResolvedModel, lib?: Library, view: View = "charityevals"): string[] {
  const used = new Set(m.rows.flatMap((r) => r.factDeps));
  // The lives a result adds move it with the facts they are read from, in our view.
  if (view !== "evaluator") for (const r of m.rows) r.livesFacts?.forEach((f) => used.add(f));
  const conv = lib && m.output && headlineConversion(lib, m.output.unit);
  if (conv) refs(conv).facts.forEach((f) => used.add(f));
  // A derived assumption's own facts (GiveWell's value of a death under five) move the rows that read it.
  const derived = lib ? derivedAssumptions(lib.assumptions) : new Map<string, string>();
  for (const id of new Set(m.rows.flatMap((r) => r.assumptionDeps)))
    if (derived.has(id)) refs(parse(expandDerived(lib!.assumptions, derived.get(id)!))).facts.forEach((f) => used.add(f));
  return [...used];
}

/** Fact key → ids of the models that read it, in id order: only facts more than one model reads. */
export function factUsage(lib: Library): Record<string, string[]> {
  const by: Record<string, string[]> = {};
  for (const m of [...lib.models.values()].sort((a, b) => a.id.localeCompare(b.id)))
    for (const k of usedFacts(m, lib)) (by[k] ??= []).push(m.id);
  return Object.fromEntries(Object.entries(by).filter(([, ids]) => ids.length > 1).sort(([a], [b]) => a.localeCompare(b)));
}
