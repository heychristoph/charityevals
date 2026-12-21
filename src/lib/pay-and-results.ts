// CEO pay and overhead against cost-effectiveness (/data/pay-and-overhead): every charity with a Form 990
// (charities/<id>.json `form_990`) and a figure on the rankings, and how the two relate, as rank correlations
// with bootstrap intervals. Pure functions on plain rows, worked out at build time from whatever the data
// say that day: the page's headline is written from these numbers, never fixed in advance.
import type { Form990 } from "./form-990";

/** One charity's row: its filing and its figure as the rankings show it at the default values. */
export interface PayRow {
  id: string;
  name: string;
  cause: string;
  href: string;
  form: Form990;
  /** The top executive's pay as filed; undefined where the filing names no chief executive. */
  pay?: number;
  payShare?: number;
  programmeShare: number;
  total: number;
  central: number;
  low: number;
  high: number;
}

export interface FigureLike {
  central: number;
  low: number;
  high: number;
}

/** The rows from charities (each with its filing) and their figures; charities without both are left out. */
export function payRows(
  charities: { id: string; name: string; cause: string; form_990?: Form990 }[],
  figureOf: (id: string) => FigureLike | undefined,
  hrefOf: (id: string) => string,
): PayRow[] {
  return charities.flatMap((c) => {
    const form = c.form_990;
    const f = figureOf(c.id);
    if (!form || !f || !Number.isFinite(f.central)) return [];
    const pay = form.top_pay?.total;
    return [{
      id: c.id,
      name: c.name,
      cause: c.cause,
      href: hrefOf(c.id),
      form,
      pay,
      payShare: pay === undefined ? undefined : pay / form.total,
      programmeShare: form.programme / form.total,
      total: form.total,
      central: f.central,
      low: Math.min(f.low, f.high),
      high: Math.max(f.low, f.high),
    }];
  });
}

/** Ranks from 1, ties sharing the mean of their places. */
export function ranks(xs: number[]): number[] {
  const order = xs.map((x, i) => [x, i] as const).sort((a, b) => a[0] - b[0]);
  const out = new Array<number>(xs.length);
  for (let i = 0; i < order.length; ) {
    let j = i;
    while (j + 1 < order.length && order[j + 1][0] === order[i][0]) j++;
    for (let k = i; k <= j; k++) out[order[k][1]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return out;
}

function pearson(a: number[], b: number[]): number {
  const n = a.length;
  const ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n;
  let c = 0, va = 0, vb = 0;
  for (let i = 0; i < n; i++) {
    c += (a[i] - ma) * (b[i] - mb);
    va += (a[i] - ma) ** 2;
    vb += (b[i] - mb) ** 2;
  }
  return va && vb ? c / Math.sqrt(va * vb) : NaN;
}

/** Spearman's rank correlation: Pearson's on the ranks (ties averaged). NaN where either side is constant. */
export function spearman(xs: number[], ys: number[]): number {
  return pearson(ranks(xs), ranks(ys));
}

/** A small seeded generator (mulberry32), so every build draws the same resamples from the same data. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Correlation {
  n: number;
  rho: number;
  /** The 95% percentile bootstrap interval: charities resampled with replacement. */
  low: number;
  high: number;
}

/** Spearman's ρ with a 95% bootstrap interval (`resamples` draws of the charities, with replacement;
 * a draw where either side is constant is skipped). Undefined below `min` pairs. */
export function correlate(xs: number[], ys: number[], { resamples = 2000, seed = 990, min = 8 } = {}): Correlation | undefined {
  const n = xs.length;
  if (n < min) return undefined;
  const rho = spearman(xs, ys);
  if (!Number.isFinite(rho)) return undefined;
  const rand = seeded(seed);
  const draws: number[] = [];
  const a = new Array<number>(n), b = new Array<number>(n);
  for (let r = 0; r < resamples; r++) {
    for (let i = 0; i < n; i++) {
      const k = Math.floor(rand() * n);
      a[i] = xs[k];
      b[i] = ys[k];
    }
    const s = spearman(a, b);
    if (Number.isFinite(s)) draws.push(s);
  }
  draws.sort((p, q) => p - q);
  const at = (q: number) => draws[Math.min(draws.length - 1, Math.max(0, Math.round(q * (draws.length - 1))))];
  return { n, rho, low: at(0.025), high: at(0.975) };
}

/** What each correlation pairs the estimate with. */
export const MEASURES = [
  { id: "payShare", label: "CEO pay as a share of spending", short: "CEO pay share", of: (r: PayRow) => r.payShare },
  { id: "programmeShare", label: "Programme share of spending", short: "programme share", of: (r: PayRow) => r.programmeShare },
  { id: "pay", label: "CEO pay in dollars", short: "CEO pay", of: (r: PayRow) => r.pay },
  { id: "total", label: "Total spending", short: "total spending", of: (r: PayRow) => r.total },
] as const;
export type MeasureId = (typeof MEASURES)[number]["id"];

/** Rows that count in the correlations: a positive estimate (the chart's log scale has no zero or harm). */
export const counted = (rows: PayRow[]) => rows.filter((r) => r.central > 0);

/** Each measure against the estimate, in `rows` (counted ones only). */
export function study(rows: PayRow[]): Record<MeasureId, Correlation | undefined> {
  const pos = counted(rows);
  return Object.fromEntries(
    MEASURES.map((m) => {
      const pairs = pos.flatMap((r) => { const x = m.of(r); return x === undefined ? [] : [[x, r.central] as const]; });
      return [m.id, correlate(pairs.map((p) => p[0]), pairs.map((p) => p[1]))];
    }),
  ) as Record<MeasureId, Correlation | undefined>;
}

/** Causes with at least `min` counted charities, largest first: the within-cause comparisons. */
export function causesWithEnough(rows: PayRow[], min = 10): string[] {
  const counts = new Map<string, number>();
  for (const r of counted(rows)) counts.set(r.cause, (counts.get(r.cause) ?? 0) + 1);
  return [...counts].filter(([, n]) => n >= min).sort((a, b) => b[1] - a[1]).map(([c]) => c);
}

/** Whether the interval leaves out zero, and which way. */
export function direction(c: Correlation | undefined): "up" | "down" | "none" {
  if (!c) return "none";
  if (c.low > 0) return "up";
  if (c.high < 0) return "down";
  return "none";
}

/** The size of a correlation in words, by the usual rough bands. */
export function strength(rho: number): string {
  const a = Math.abs(rho);
  return a < 0.1 ? "negligible" : a < 0.3 ? "weak" : a < 0.5 ? "moderate" : "strong";
}

/** The page's answer for a donor worried about CEO pay, in plain words: what the CEO's share of spending says
 * about the good a gift does. No statistics terms: the method section below the chart has those. */
export function headlineOf(rows: PayRow[], s: Record<MeasureId, Correlation | undefined>): string {
  const n = counted(rows).length;
  const d = direction(s.payShare);
  // "Almost nothing" only where the link is both unclear and near zero; an unclear but sizeable one is just unclear.
  if (d === "none")
    return s.payShare && Math.abs(s.payShare.rho) < 0.1 && s.payShare.n >= 30
      ? `Across ${n} US charities, the share of its budget a charity pays its CEO tells you almost nothing about how much good your donation does`
      : `Across ${n} US charities, there is no clear link between the share of its budget a charity pays its CEO and how much good your donation does`;
  return `Across ${n} US charities, those that spend more of their budget on CEO pay tend to do ${d === "up" ? "more" : "less"} good per dollar, though with many exceptions`;
}

/** The same in plain words for overhead: whether charities that spend more on programmes do more good. */
export function overheadOf(s: Record<MeasureId, Correlation | undefined>): string {
  const c = s.programmeShare;
  const d = direction(c);
  if (d === "none") return "Charities that spend more on programmes and less on overhead show no clear difference in the good they do";
  const how = c && Math.abs(c.rho) >= 0.5 ? "clearly" : "somewhat";
  return d === "up"
    ? `Charities that spend more of their budget on programmes rather than overhead do ${how} more good per dollar, but with many exceptions`
    : `Charities that spend more of their budget on programmes rather than overhead do ${how} less good per dollar, with many exceptions`;
}

/** ρ as the page writes it: two decimals, a true minus sign. */
export function rhoText(x: number): string {
  const t = Math.abs(x).toFixed(2);
  return x < 0 && t !== "0.00" ? `−${t}` : t;
}
