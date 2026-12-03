/** The one log scale every comparison uses: a millionth to 1,000 years of healthy life per $1,000
 * (animal charities at the default chicken weight, about 430 per person, mostly sit below 1). Fixed, so a bar means
 * the same length on every page. Values outside are clamped and marked. */
export const DOMAIN: [number, number] = [1e-6, 1000];
export const TICKS = [1e-6, 1e-5, 1e-4, 1e-3, 0.01, 0.1, 1, 10, 100, 1000];

/** A log scale can't show zero or harm, so the left of every track is a zone for results at or below
 * zero, ZONE % wide; after a GAP (the axis break) the log scale runs over the rest. */
export const ZONE = 6;
export const GAP = 2;
/** Where the log scale starts, in % of the track. */
export const START = ZONE + GAP;

/** Where a value sits: at or below zero, the middle of the zone; else on the log scale, clamped to it. */
export function xFor(v: number, width: number, domain = DOMAIN): number {
  if (v <= 0) return ((ZONE / 2) * width) / 100;
  const [a, b] = domain.map(Math.log10);
  const t = (Math.log10(Math.min(Math.max(v, domain[0]), domain[1])) - a) / (b - a);
  return ((START + t * (100 - START)) * width) / 100;
}

/** CSS for a bar spanning [lo%, hi%] of its track, as a clip-path. Written the way browsers
 * normalise it, so server-rendered and hydrated markup match exactly. */
export function clipSpan(lo: number, hi: number, radius: string): string {
  const r = (v: number) => `${Number(v.toFixed(1))}%`;
  return `inset(0px ${r(100 - hi)} 0px ${r(lo)} round ${radius})`;
}

/** Left offset as a rounded percentage string. */
export const pctStr = (v: number) => `${Number(v.toFixed(1))}%`;

export function tickLabel(t: number): string {
  if (t >= 1000) return `${t / 1000}k`;
  if (t >= 0.01) return `${t}`;
  return `10${String(Math.round(Math.log10(t))).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d])}`;
}
