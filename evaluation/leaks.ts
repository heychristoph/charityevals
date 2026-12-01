// Leak checks for a backtest run (docs/eval-skills.md, "Leakage"): does the model under test carry the
// reference model's data? Three mechanical signs, none proof on its own:
//   - typed numbers: a number the run types (an input's value or range, a literal in a formula) that
//     equals a number of the reference model (an input, an `expected` or `published` figure, a fact it
//     reads) to 3 or more significant figures. Round numbers (0.5, 2,000) and years are left out: they
//     match by chance.
//   - shared facts: shared figures (`@file.row`) both models read. Allowed by the site's rules (every
//     model reads the shared figures), but the comparison is not independent on them.
//   - late sources (idea mode): a row whose source title, URL or note names a year after the cutoff.
// Pure functions over model rows, so the test can exercise them without a library.

export type Num = number | { low?: number; best: number; high?: number };
export type Row = {
  id: string;
  value?: Num;
  formula?: string;
  expected?: number;
  published?: Num;
  source?: { title?: string; url?: string; note?: string; cell?: string };
};
export type FactLookup = (ref: string) => Num | undefined;

/** Significant figures of x as written (0.347 → 3, 2000 → 1, 1.5e9 → 2). */
export function sigFigs(x: number): number {
  if (!Number.isFinite(x) || x === 0) return 0;
  const digits = Math.abs(x).toPrecision(12).replace(/e.*$/, "").replace(".", "").replace(/^0+/, "").replace(/0+$/, "");
  return Math.max(1, digits.length);
}

/** A number worth fingerprinting: 3+ significant figures and not a calendar year. */
export function distinctive(x: number): boolean {
  if (!Number.isFinite(x) || x === 0) return false;
  if (Number.isInteger(x) && x >= 1900 && x <= 2100) return false;
  return sigFigs(x) >= 3;
}

export const same = (a: number, b: number) => Math.abs(a - b) <= 5e-4 * Math.max(Math.abs(a), Math.abs(b));

const nums = (v: Num | undefined): number[] =>
  v === undefined ? [] : typeof v === "number" ? [v] : [v.low, v.best, v.high].filter((x): x is number => typeof x === "number");

/** Numeric literals in a formula (not digits inside ids like `y1_gain` or `@fx.usd_2023`). */
export function formulaLiterals(f: string | undefined): number[] {
  if (!f) return [];
  return [...f.matchAll(/(?<![A-Za-z0-9_.@$#])(\d+(?:\.\d+)?(?:e[+-]?\d+)?)(?![A-Za-z0-9_])/gi)].map((m) => Number(m[1]));
}

/** Shared figures a model reads: `@file.row`. */
export function factRefs(rows: Row[]): Set<string> {
  return new Set(rows.flatMap((r) => [...String(r.formula ?? "").matchAll(/@([a-z][a-z0-9_]*)\.([a-z0-9_]+)/g)].map((m) => `${m[1]}.${m[2]}`)));
}

export type Match = { row: string; value: number; refRow: string };

/** Numbers the run types that equal a distinctive number of the reference (its rows and the facts it reads). */
export function typedMatches(run: Row[], ref: Row[], fact: FactLookup = () => undefined): Match[] {
  const pool: { v: number; where: string }[] = [];
  for (const r of ref) {
    for (const v of [...nums(r.value), ...nums(r.published), ...(r.expected === undefined ? [] : [r.expected]), ...formulaLiterals(r.formula)])
      if (distinctive(v)) pool.push({ v, where: r.id });
  }
  for (const f of factRefs(ref)) for (const v of nums(fact(f))) if (distinctive(v)) pool.push({ v, where: `@${f}` });
  const out: Match[] = [];
  for (const r of run) {
    for (const v of [...nums(r.value), ...formulaLiterals(r.formula)]) {
      if (!distinctive(v)) continue;
      const hit = pool.find((p) => same(p.v, v));
      if (hit) out.push({ row: r.id, value: v, refRow: hit.where });
    }
  }
  return out;
}

/** Shared figures both read. */
export function sharedFacts(run: Row[], ref: Row[]): string[] {
  const a = factRefs(run);
  return [...factRefs(ref)].filter((f) => a.has(f)).sort();
}

/** Rows whose source names a year after the cutoff (YYYY-MM-DD): a heuristic for idea runs, which may
 * only use what was published by then. A retrieval date is not a publication date, so `retrieved` is
 * not read. */
export function lateSources(run: Row[], cutoff: string, now = new Date().getFullYear()): { row: string; year: number }[] {
  const y = Number(cutoff.slice(0, 4));
  const out: { row: string; year: number }[] = [];
  for (const r of run) {
    // ISSNs (2076-2615) are not years; nor is anything after this year.
    const text = [r.source?.title, r.source?.url, r.source?.note].filter(Boolean).join(" ").replace(/\b\d{4}-\d{3}[\dX]\b/g, " ");
    const years = [...text.matchAll(/(?<!\d)(19[5-9]\d|20\d\d)(?!\d)/g)].map((m) => Number(m[1]));
    const late = years.filter((x) => x > y && x <= now);
    if (late.length) out.push({ row: r.id, year: Math.max(...late) });
  }
  return out;
}

// --- Agreement under uncertainty ------------------------------------------------------------------------
// The reference is a model too, not the truth: each side's range is read as a 90% interval of a lognormal
// error around its central figure, and the gap between the two central figures is measured against both.

/** The spread (sigma of ln) a 90% interval implies; 0 for a point (no range); NaN for a range reaching zero
 * or harm (a chance of failing, say), which no lognormal describes: its z is then not given. */
export function logSigma(lo: number, hi: number): number {
  if (lo <= 0 && hi > 0) return NaN;
  return lo > 0 && hi > lo && Number.isFinite(hi) ? Math.log(hi / lo) / (2 * 1.6449) : 0;
}

/** ln(run ÷ reference) over the combined spread: |z| ≤ 1.64 means the two agree within their stated
 * uncertainty (90%); NaN when either range reaches zero (only `overlap` then). `overlap`: whether the
 * ranges touch at all. */
export function agreement(run: { mid: number; lo: number; hi: number }, ref: { mid: number; lo: number; hi: number }): { z: number; overlap: boolean } {
  const s = Math.hypot(logSigma(run.lo, run.hi), logSigma(ref.lo, ref.hi));
  const d = run.mid > 0 && ref.mid > 0 ? Math.log(run.mid / ref.mid) : NaN;
  const overlap = run.lo <= ref.hi && ref.lo <= run.hi;
  if (Number.isNaN(s)) return { z: NaN, overlap };
  return { z: s > 0 ? d / s : d === 0 ? 0 : Math.sign(d) * Infinity, overlap };
}
