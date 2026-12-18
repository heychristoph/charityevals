// A model's page for the whole charity: every location the charity funds, weighted by its money as the
// rankings weigh them (src/engine/ranking.ts: declaredLocations, combine). A reader's edit, made on the
// page's own model, moves every location by the same proportion, since locations differ (malaria deaths
// in Chad are not DRC's).
import { buildLibrary, compute, headline, type Library, type ResolvedModel } from "../engine/model";
import { modelRange, unanalysedOf, withUnanalysed, type Unanalysed } from "../engine/figures";
import { declaredLocations, locationsOf, locationWeights, programmeFigure, rankingPlan } from "../engine/ranking";
import { fullRaw, lib, rawFacts, summarised } from "./data";
import { editsFor } from "./edit-state";
import { fillStory, giftText, giftValue, STORY_GIFT, withGift } from "./story";
import { charityStoryNumbers } from "../engine/story";
import { formatValue } from "./format";

export type Place = { label: string; share: number; model: ResolvedModel };
export type PlaceFigure = Place & { values: Record<string, number>; base: Record<string, number>; result: number; low: number; high: number };
export type Whole = {
  places: PlaceFigure[];
  /** Each row of the page's model, as the funding-weighted mean over the places that have it. */
  values: Record<string, number>;
  /** The same before the reader's edits. */
  base: Record<string, number>;
  result: number;
  low: number;
  high: number;
  /** The result before the spending the models leave out is counted: what the story's steps reach. */
  modelled: number;
  /** The spending this evaluator's models leave out, counted as the reader says (src/engine/figures.ts). */
  unanalysed?: Unanalysed;
};

/** The places a model's money goes to, with their shares of it; a model without declared locations is
 * one place. */
export function placesOf(model: ResolvedModel): Place[] {
  const charity = lib.charities.get(model.charity);
  const family = locationsOf(lib, model);
  const parts = declaredLocations(charity, family)?.filter((p) => p.weight > 0);
  if (!parts?.length) {
    // Without declared funding, the sheet's own grant sizes, as the rankings weigh them (programmeFigure).
    const weights = locationWeights(lib, family);
    if (!weights) return [{ label: "", share: 1, model }];
    const sum = weights.reduce((s, w) => s + w, 0);
    const named = (x: ResolvedModel) => x.name.replace(charity?.name ?? "", "").trim().replace(/^\((.*)\)$/, "$1") || x.name;
    return family.map((m, i) => ({ label: named(m), share: weights[i] / sum, model: m })).sort((a, b) => b.share - a.share);
  }
  const total = parts.reduce((s, p) => s + p.weight, 0);
  return parts
    .flatMap((p) => p.models.map((m) => ({ label: p.models.length > 1 ? `${p.label}: ${m.name}` : p.label, share: p.weight / total / p.models.length, model: m })))
    .sort((a, b) => b.share - a.share);
}

/** The row a model that divides the whole budget by part of the work's good carries for that work's share
 * of the budget (docs/normalization.md 2.17); its `covers.share` is the same number. */
const WORK_SHARE = "modelled_work_share";

/** The spending left out once the reader edits the work's share on the page: the rest of the budget is
 * 1 − that share, counted at the same setting. The rankings keep the model's own share. */
function withEditedWorkShare(u: Unanalysed | undefined, edited: number | undefined): Unanalysed | undefined {
  if (!u || edited === undefined || !Number.isFinite(edited)) return u;
  const share = 1 - Math.min(1, Math.max(0, edited));
  if (share <= 0) return undefined;
  const keep = u.share > 0 ? u.weight / u.share : 0;
  return { ...u, share, weight: share * keep };
}

/** Whether this model is its evaluator's figure for the charity: its one ranked programme (not a
 * country's, an older report's or one programme's of several). */
export function isEvaluatorFigure(model: ResolvedModel): boolean {
  const plan = rankingPlan(lib, model.charity).find((e) => e.owner === model.owner)?.parts;
  return plan?.length === 1 && plan[0].model.id === model.id;
}

/** `edits` are the page model's (editsFor). `engine` computes the page's own model (its live simulation).
 * `charity`: the figure as the charity's (the spending its evaluator's models leave out counted, as on the
 * rankings) where this model is its evaluator's figure; off for one programme of several (charityOf counts
 * it once, for them all). */
export function wholeOf(model: ResolvedModel, av: Record<string, number>, edits: Record<string, number>, engine: Library = lib, charity = true): Whole {
  const pageBase = compute(engine, model, av);
  const places: PlaceFigure[] = placesOf(model).map((p) => {
    const own = p.model.id === model.id;
    const L = own ? engine : lib;
    const base = own ? pageBase : compute(L, p.model, av);
    const e: Record<string, number> = {};
    for (const [k, v] of Object.entries(edits)) {
      if (own || k.startsWith("@")) e[k] = v;
      else if (p.model.byId.has(k) && Number.isFinite(pageBase[k]) && pageBase[k] !== 0) e[k] = (base[k] * v) / pageBase[k];
    }
    const values = Object.keys(e).length ? compute(L, p.model, av, e) : base;
    const result = headline(L, p.model, av, e);
    const r = modelRange(L, p.model, result, av, undefined, e);
    return { ...p, values, base, result, low: Math.min(r.low, r.high), high: Math.max(r.low, r.high) };
  });
  const mean = (f: (p: PlaceFigure) => number) => places.reduce((s, p) => s + p.share * f(p), 0);
  const rowMean = (pick: (p: PlaceFigure) => Record<string, number>, page: Record<string, number>) => {
    const out: Record<string, number> = {};
    for (const r of model.rows) {
      const xs = places.map((p) => pick(p)[r.id]);
      out[r.id] = xs.every(Number.isFinite) ? mean((p) => pick(p)[r.id]) : page[r.id];
    }
    return out;
  };
  const pageValues = places.find((p) => p.model.id === model.id)?.values ?? pageBase;
  // The figure combines the places exactly as the rankings do (an entry over several locations whose
  // split isn't published counts at their median); the rows above are means, for the story's numbers.
  const placed = new Map(places.map((p) => [p.model.id, p]));
  const fig = programmeFigure(lib, lib.charities.get(model.charity), model, (x) => {
    const p = placed.get(x.id);
    if (p) return { central: p.result, low: p.low, high: p.high };
    const central = headline(lib, x, av);
    return { central, ...modelRange(lib, x, central, av) };
  });
  // Only on the page of the model that is its evaluator's figure for the charity: not a country's, an older
  // report's or one programme's of several.
  const own = charity && isEvaluatorFigure(model);
  const unanalysed = own ? withEditedWorkShare(unanalysedOf(lib, model.charity, model.owner, av), edits[WORK_SHARE]) : undefined;
  const f = withUnanalysed({ central: fig.central, low: Math.min(fig.low, fig.high), high: Math.max(fig.low, fig.high) }, unanalysed);
  return {
    places,
    values: rowMean((p) => p.values, pageValues),
    base: rowMean((p) => p.base, pageBase),
    result: f.central,
    low: f.low,
    high: f.high,
    modelled: fig.central,
    unanalysed,
  };
}

// A charity of several programmes (src/engine/ranking.ts: rankingPlan): $1,000 given is split across
// them by what each gets of the money, as the rankings weigh them, and each programme's own story and
// range are worked out as above, across its locations.

export type Program = { program: string; label: string; share: number; model: ResolvedModel };
export type ProgramFigure = Program & { edits: Record<string, number>; whole: Whole };
export type Charity = { programs: ProgramFigure[]; places: PlaceFigure[]; result: number; low: number; high: number; modelled: number; unanalysed?: Unanalysed };

const built = new Map<unknown, ResolvedModel>();
/** A model in full: the browser has only a summary of some (lib/browser-models.ts), and the page
 * fetches their files before it hydrates (client:model, lib/model-directive.ts). */
export function fullModel(m: ResolvedModel): ResolvedModel {
  if (!summarised(m)) return m;
  const raw = fullRaw(m.id);
  if (!raw) return m;
  let full = built.get(raw);
  if (!full) {
    full = buildLibrary([raw], lib.assumptions, rawFacts, [...lib.charities.values()], [...lib.owners.values()], { models: lib.models, trusted: !import.meta.env.SSR }).models.get(m.id)!;
    built.set(raw, full);
  }
  return full;
}

/** The programmes a charity's figure combines for this model's evaluator, with their shares of the money;
 * undefined for a charity of one programme, or one whose programmes have no shares to split $1,000 by. */
export function programsOf(model: ResolvedModel): Program[] | undefined {
  const c = lib.charities.get(model.charity);
  const parts = rankingPlan(lib, model.charity).find((e) => e.owner === model.owner)?.parts ?? [];
  if (parts.length < 2 || parts.some((p) => !(p.weight! > 0))) return undefined;
  const total = parts.reduce((s, p) => s + p.weight!, 0);
  return parts
    .map((p) => ({ program: p.program, label: c?.lines?.find((l) => l.id === p.program)?.label ?? p.model.name, share: p.weight! / total, model: p.model }))
    .sort((a, b) => b.share - a.share);
}

/** Every programme across its locations, at the reader's values and edits, and the charity as their sum. */
export function charityOf(programs: Program[], av: Record<string, number>, urlEdits: Record<string, number>): Charity {
  const figs = programs.map((p) => {
    const model = fullModel(p.model);
    const edits = editsFor(model, urlEdits, lib);
    return { ...p, model, edits, whole: wholeOf(model, av, edits, lib, false) };
  });
  const sum = (f: (p: ProgramFigure) => number) => figs.reduce((s, p) => s + p.share * f(p), 0);
  const first = programs[0]?.model;
  const unanalysed = first ? unanalysedOf(lib, first.charity, first.owner, av) : undefined;
  const f = withUnanalysed({ central: sum((p) => p.whole.result), low: sum((p) => p.whole.low), high: sum((p) => p.whole.high) }, unanalysed);
  return {
    programs: figs,
    places: figs.flatMap((p) => p.whole.places.map((x) => ({ ...x, share: x.share * p.share }))),
    result: f.central,
    low: f.low,
    high: f.high,
    modelled: sum((p) => p.whole.result),
    unanalysed,
  };
}

/** The charity's sentence: what $1,000 pays for in each programme, at its share of the money, from the
 * first thing each programme's story counts after the money ("$1,000 pays for **96 children protected
 * for a year**, **41 bed nets** and …"). The three largest programmes; undefined if none counts one.
 * `gift`: the amount the reader typed in the page's box, which the numbers that grow with it follow
 * (src/lib/story.ts giftValue). */
export function charitySentence(c: Charity, charity = lib.charities.get(c.programs[0]?.model.charity ?? ""), gift = STORY_GIFT): string | undefined {
  // The charity's own sentence, when its file has one and this split has every programme it names.
  const own = charity?.story;
  if (own && charityStoryNumbers(own).every((n) => c.programs.some((p) => p.program === n.program))) {
    return withGift(own, gift).replace(/\{([a-z0-9-]+):\s*([^}|]+?)\s*(?:\|\s*([^}]+?)\s*)?\}/g, (_, program: string, expr: string, fmt?: string) => {
      const p = c.programs.find((x) => x.program === program)!;
      // As src/engine/story.ts charityStoryValue: the programme's share of the money is `share`.
      const x = giftValue(expr, { ...p.whole.values, share: p.share }, p.whole.result, gift);
      return formatValue(x, fmt === "$" ? "usd" : fmt === "%" ? "percent" : "number");
    });
  }
  const items = c.programs.flatMap((p) => {
    const steps = p.model.story?.steps ?? [];
    const i = steps.findIndex((s, j) => j > 0 && j < steps.length - 1 && s.total !== undefined);
    if (i < 0) return [];
    const [src, fmt] = steps[i].total!.split("|").map((x) => x.trim());
    if (fmt === "y") return [];
    const x = giftValue(src, p.whole.values, p.whole.result, gift) * p.share;
    if (!Number.isFinite(x) || x <= 0) return [];
    const text = fillStory(steps[i].text, p.whole.values, p.whole.result, (y) => formatValue(y), gift);
    return [`**${formatValue(x, fmt === "$" ? "usd" : fmt === "%" ? "percent" : "number")} ${text}**`];
  }).slice(0, 3);
  if (!items.length) return undefined;
  const list = items.length === 1 ? items[0] : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
  return `${giftText(gift)} pays for ${list}.`;
}
