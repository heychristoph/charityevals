// One-at-a-time sensitivity and joint bounds (the Monte Carlo is montecarlo.ts): every input has
// low / best / high, and we report the central case, a joint low and joint high (each input at whichever end hurts
// or helps the result), and how far each input alone moves it.

import type { Kind } from "./schema";
import {
  hasRange,
  headline,
  inputRange,
  pickValue,
  usedAssumptions,
  usedFacts,
  viewAssumptions,
  estimateAge,
  type Library,
  type ResolvedModel,
  type View,
} from "./model";

export type Swing = {
  id: string;
  label: string;
  scope: "row" | "assumption" | "fact";
  kind: Kind | undefined;
  low: number;
  high: number;
  /** The headline (years of healthy life per $1,000, or the model's own unit where that doesn't
   * convert) with this input at its low and high end, all else central. */
  atLow: number;
  atHigh: number;
  /** |ln(atHigh / atLow)|: how many e-folds this input alone moves the result. */
  logSwing: number;
};

/** Everything in the headline's terms, so a factor that cancels out of it (a healthy year's value, for a
 * model counted in healthy years) never widens a range. */
export type Sensitivity = {
  central: number;
  jointLow: number;
  jointHigh: number;
  swings: Swing[];
  /** Inputs on the result's path that have only a point value. */
  pointInputs: string[];
};

/** `edits`: the reader's own numbers (inputs by row id, facts by "@key"), held where they put them. */
// The build asks for the same analysis of a model several times (its page, its figures, the MCP answers, the
// preflight check), each about as costly as computing the model 2 × its inputs times. Answers are kept per
// library, keyed by the model, the view and the assumption values; edits are never cached. The cache is
// bounded, so a page where the visitor keeps moving sliders doesn't grow it without end.
const CACHE_MAX = 4000;
const caches = new WeakMap<Library, Map<string, Sensitivity>>();
const avKeys = new WeakMap<Record<string, number>, string>();
const avKey = (av: Record<string, number>) => {
  let k = avKeys.get(av);
  if (k === undefined) {
    k = JSON.stringify(Object.keys(av).sort().map((id) => [id, av[id]]));
    avKeys.set(av, k);
  }
  return k;
};

export function sensitivity(lib: Library, m: ResolvedModel, av: Record<string, number>, view: View = "charityevals", edits: Record<string, number> = {}): Sensitivity {
  if (Object.keys(edits).length) return analyse(lib, m, av, view, edits);
  let cache = caches.get(lib);
  if (!cache) caches.set(lib, (cache = new Map()));
  const key = `${m.id}\u0000${view}\u0000${avKey(av)}`;
  let s = cache.get(key);
  if (!s) {
    s = analyse(lib, m, av, view, edits);
    if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value!);
    cache.set(key, s);
  }
  return s;
}

function analyse(lib: Library, m: ResolvedModel, av: Record<string, number>, view: View, edits: Record<string, number>): Sensitivity {
  const line = (a: Record<string, number>, inputs: Record<string, number> = {}) => headline(lib, m, a, { ...edits, ...inputs }, view);
  const central = line(av);
  const swings: Swing[] = [];
  // Central values of assumptions in this view (the evaluator view pins some).
  const pinned = viewAssumptions(m, av, view);

  const relevant = rowsFeeding(m);
  const pointInputs: string[] = [];
  for (const r of m.rows) {
    if (!relevant.has(r.id) || r.id in edits) continue;
    // In the evaluator view a calculated row carrying the evaluator's own number is an input.
    if (r.node && !(view === "evaluator" && r.published !== undefined)) {
      // A calculated row with a published range is varied as a whole.
      if (r.range) {
        swings.push(swing(r.id, r.label, "row", "estimate", r.range.low, r.range.high,
          line(av, { [r.id]: r.range.low }), line(av, { [r.id]: r.range.high })));
      }
      continue;
    }
    const range = inputRange(r, view);
    if (!hasRange(range)) { pointInputs.push(r.id); continue; }
    const low = pickValue(range, "low");
    const high = pickValue(range, "high");
    swings.push(swing(r.id, r.label, "row", r.kind, low, high, line(av, { [r.id]: low }), line(av, { [r.id]: high })));
  }
  for (const key of usedFacts(m, lib, view)) {
    const f = lib.facts.get(key);
    if (!f || !hasRange(f.value) || `@${key}` in edits) continue;
    const low = pickValue(f.value, "low");
    const high = pickValue(f.value, "high");
    swings.push(swing(`@${key}`, `${f.label} (${f.group})`, "fact", f.kind, low, high, line(av, { [`@${key}`]: low }), line(av, { [`@${key}`]: high })));
  }
  for (const id of usedAssumptions(lib, m, view)) {
    const a = lib.assumptions.rows.find((x) => x.id === id);
    if (!a || !hasRange(a.value)) continue;
    // A value outside the default range widens it rather than being ignored. In the evaluator
    // view a pinned assumption swings over the same range; the pin only moves its centre.
    const low = Math.min(pickValue(a.value, "low"), pinned[id]);
    const high = Math.max(pickValue(a.value, "high"), pinned[id]);
    const at = (v: number) => (view === "evaluator" && m.evaluator?.assumptions[id] !== undefined
      ? headline(lib, { ...m, evaluator: { ...m.evaluator, assumptions: { ...m.evaluator.assumptions, [id]: v } } }, av, edits, view)
      : line({ ...av, [id]: v }));
    swings.push(swing(id, a.label, "assumption", a.kind, low, high, at(low), at(high)));
  }
  // Swings through zero have no log measure (Infinity): among them, the wider in the result's own units first.
  const width = (s: Swing) => Math.abs(s.atHigh - s.atLow);
  swings.sort((a, b) => b.logSwing - a.logSwing || width(b) - width(a));

  const joint = (wantHigh: boolean) => {
    const inputs: Record<string, number> = { ...edits };
    const a = { ...av };
    const pins = { ...(m.evaluator?.assumptions ?? {}) };
    for (const s of swings) {
      const v = (s.atHigh >= s.atLow) === wantHigh ? s.high : s.low;
      if (s.scope === "assumption") {
        if (view === "evaluator" && pins[s.id] !== undefined) pins[s.id] = v;
        else a[s.id] = v;
      } else inputs[s.id] = v;
    }
    const mm = view === "evaluator" && m.evaluator ? { ...m, evaluator: { ...m.evaluator, assumptions: pins } } : m;
    return headline(lib, mm, a, inputs, view);
  };

  return {
    central,
    jointLow: joint(false),
    jointHigh: joint(true),
    swings: swings.filter((s) => s.logSwing > 1e-9),
    pointInputs,
  };
}

function swing(id: string, label: string, scope: Swing["scope"], kind: Kind | undefined, low: number, high: number, atLow: number, atHigh: number): Swing {
  // Both ends on one side of zero (a net harm's both below): the ratio of their sizes.
  const logSwing = atLow * atHigh > 0 ? Math.abs(Math.log(atHigh / atLow)) : Math.abs(atHigh - atLow) > 0 ? Infinity : 0;
  return { id, label, scope, kind, low, high, atLow, atHigh, logSwing };
}

/** Rows the bottom line actually depends on. */
export function rowsFeeding(m: ResolvedModel): Set<string> {
  const seen = new Set<string>();
  const walk = (id: string) => {
    if (seen.has(id)) return;
    seen.add(id);
    m.byId.get(id)?.deps.forEach(walk);
  };
  if (m.output) walk(m.output.row);
  // Rows the unit's conversion reads (docs/normalization.md 2.5) feed the headline too.
  (m.conversionRows ?? []).forEach(walk);
  return seen;
}

export type Flag = { level: "warn" | "info"; short: string; text: string };

/** Older than this, an evaluator's analysis carries the stale-source caveat. */
export const STALE_YEARS = 1.5;

/** One significant figure: a caveat states a size, not a measurement. */
const roughly = (x: number) => Number(x.toPrecision(1)).toLocaleString("en-US");

/** The caveat every purely theoretical model carries (schema: `theoretical`), first in its list. */
export const THEORETICAL_TEXT = "Purely theoretical: an estimate of the idea, written before the charity existed, not of the charity's own results";

/** What the caveats read: the range shown, the share of the uncertainty from judgment calls and shared
 * assumptions (the page's breakdown, src/engine/uncertainty.ts), and how many inputs on the result's path
 * have no published range. src/engine/figures.ts `modelFlags` is the one caller the pages use. */
export type FlagInputs = { low: number; high: number; judgment: number; points: number };

export function flags(lib: Library, m: ResolvedModel, f: FlagInputs): Flag[] {
  const out: Flag[] = [];
  if (m.theoretical) out.push({ level: "warn", short: "purely theoretical", text: THEORETICAL_TEXT });
  // A range below zero (net harm) spans the ratio of its ends' sizes; one through zero runs from harm to good.
  const lo = Math.min(f.low, f.high), hi = Math.max(f.low, f.high);
  const spread = hi < 0 ? lo / hi : hi / lo;
  if (lo < 0 && hi > 0) out.push({ level: "warn", short: "wide range", text: "The plausible range runs from harm to good" });
  else if (spread > 100) out.push({ level: "warn", short: "wide range", text: `The plausible range spans about ${roughly(spread)}×` });
  if (f.judgment > 0.5) out.push({ level: "warn", short: "mostly judgment", text: `About ${Math.round(f.judgment * 10) * 10}% of the uncertainty comes from judgment calls and shared assumptions` });
  if (f.points) out.push({ level: "info", short: "point inputs", text: `${f.points} inputs on the result's path have no published range; the range gives them a default spread` });
  // Counted to the date the site's data is counted to, as the age discount is (model.ts estimateAge).
  const years = estimateAge(lib, m);
  if (years !== undefined && years > STALE_YEARS) {
    const age = years < 3 ? `about ${Math.round(years * 2) / 2} years` : `about ${Math.round(years)} years`;
    out.push({ level: "warn", short: "stale source", text: `The source analysis is ${age} old` });
  }
  return out;
}
