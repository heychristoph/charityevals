import { describe, expect, it } from "vitest";
import { causesWithEnough, correlate, direction, headlineOf, overheadOf, payRows, ranks, rhoText, spearman, study } from "./pay-and-results";
import type { Form990 } from "./form-990";

const form = (total: number, programme: number, pay?: number): Form990 => ({
  ein: "12-3456789",
  filer: "X",
  tax_year: 2024,
  period_end: "2024-12-31",
  object_id: "202512345678901234",
  url: "https://projects.propublica.org/nonprofits/organizations/123456789/202512345678901234/full",
  xml: "https://apps.irs.gov/pub/epostcard/990/xml/2025/x.zip",
  total,
  programme,
  management: total - programme,
  fundraising: 0,
  ...(pay !== undefined && { top_pay: { name: "A", title: "CEO", from_org: pay, from_related: 0, other: 0, total: pay } }),
  retrieved: "2026-12-18",
}) as Form990;

describe("rank correlation", () => {
  it("ranks with ties averaged", () => {
    expect(ranks([10, 30, 20, 20])).toEqual([1, 4, 2.5, 2.5]);
  });

  it("is 1 for any increasing relation and −1 for a decreasing one", () => {
    const x = [1, 2, 3, 4, 5, 6];
    expect(spearman(x, x.map((v) => Math.exp(v)))).toBeCloseTo(1);
    expect(spearman(x, x.map((v) => -(v ** 3)))).toBeCloseTo(-1);
  });

  it("matches a known value with ties (scipy.stats.spearmanr)", () => {
    // spearmanr([1,2,2,3,4], [2,1,4,3,5]).statistic = 0.6668859288553503
    expect(spearman([1, 2, 2, 3, 4], [2, 1, 4, 3, 5])).toBeCloseTo(0.6668859288553503, 12);
  });

  it("gives an interval around ρ that is the same on every run", () => {
    const x = Array.from({ length: 40 }, (_, i) => i);
    const y = x.map((v) => v + 15 * Math.sin(v * 7));
    const a = correlate(x, y)!, b = correlate(x, y)!;
    expect(a).toEqual(b);
    expect(a.n).toBe(40);
    expect(a.low).toBeLessThanOrEqual(a.rho);
    expect(a.high).toBeGreaterThanOrEqual(a.rho);
    expect(a.low).toBeGreaterThan(0);
  });

  it("gives nothing below the minimum count or for a constant side", () => {
    expect(correlate([1, 2, 3], [1, 2, 3])).toBeUndefined();
    expect(correlate([1, 1, 1, 1, 1, 1, 1, 1], [1, 2, 3, 4, 5, 6, 7, 8])).toBeUndefined();
  });

  it("calls a link only when the interval leaves out zero", () => {
    expect(direction({ n: 50, rho: 0.4, low: 0.2, high: 0.6 })).toBe("up");
    expect(direction({ n: 50, rho: -0.4, low: -0.6, high: -0.1 })).toBe("down");
    expect(direction({ n: 50, rho: 0.2, low: -0.1, high: 0.4 })).toBe("none");
    const none = { n: 50, rho: 0.2, low: -0.1, high: 0.4 }, up = { n: 50, rho: 0.4, low: 0.2, high: 0.6 };
    expect(overheadOf({ programmeShare: none } as never)).toBe("Charities that spend more on programmes and less on overhead show no clear difference in the good they do");
    expect(headlineOf([], { payShare: none } as never)).toMatch(/no clear link/);
    expect(headlineOf([], { payShare: { n: 95, rho: 0.03, low: -0.19, high: 0.25 } } as never)).toMatch(/almost nothing/);
    expect(overheadOf({ programmeShare: up } as never)).toMatch(/do somewhat more good per dollar/);
    expect(rhoText(-0.321)).toBe("−0.32");
    expect(rhoText(-0.001)).toBe("0.00");
  });
});

describe("rows and the study", () => {
  const charities = Array.from({ length: 12 }, (_, i) => ({ id: `c${i}`, name: `C${i}`, cause: i < 10 ? "global-health" : "climate", form_990: form(1_000_000, 500_000 + i * 40_000, i === 0 ? undefined : 50_000 + ((i * 7) % 12) * 1000) }));
  const figure = (id: string) => (id === "c11" ? { central: -0.1, low: -0.3, high: 0.2 } : id === "c5" ? undefined : { central: Number(id.slice(1)) + 1, low: 0.5, high: 20 });
  const rows = payRows(charities, figure, (id) => `/${id}`);

  it("keeps charities with a filing and a figure, with their shares", () => {
    expect(rows).toHaveLength(11);
    const r = rows.find((x) => x.id === "c2")!;
    expect(r.programmeShare).toBeCloseTo(0.58);
    expect(r.payShare).toBeCloseTo(r.pay! / 1_000_000);
    expect(rows.find((x) => x.id === "c0")!.pay).toBeUndefined();
  });

  it("counts only positive estimates, and pay only where the filing names a chief executive", () => {
    const s = study(rows);
    expect(s.programmeShare!.n).toBe(10);
    expect(s.payShare!.n).toBe(9);
    expect(s.programmeShare!.rho).toBeCloseTo(1);
    expect(causesWithEnough(rows, 9)).toEqual(["global-health"]);
    expect(causesWithEnough(rows)).toEqual([]);
    expect(headlineOf(rows, s)).toMatch(/^Across 10 US charities, /);
    expect(overheadOf(s)).toMatch(/^Charities that spend more of their budget on programmes rather than overhead do clearly more good/);
    for (const t of [headlineOf(rows, s), overheadOf(s)]) expect(t).not.toMatch(/correlat|ρ|interval|estimate|significan/i);
  });
});
