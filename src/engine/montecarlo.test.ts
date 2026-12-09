// The Monte Carlo of a model's result (src/engine/montecarlo.ts): inputs drawn as their sources state
// their ranges, the result's shape stored relative to the best guess.
import { describe, expect, it } from "vitest";
import { normInv } from "./expr";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { MAX_MEAN_MULTIPLE, buildLibrary, type Distribution } from "./model";
import { PREFLIGHT_WAIVERS } from "./preflight";
import waivers from "./normalization-waivers.json";
import { simulate } from "./montecarlo";

const assumptions = {
  groups: [{ id: "g", title: "G" }],
  rows: [{ id: "uov_per_daly", section: "g", label: "healthy year", value: 1, kind: "judgment", explainer: "x" }],
  units: { u: { label: "u", short: "u", to_common: "1" } },
  common: { unit: "u", benchmark: "m" },
};
const input = (id: string, value: object | number, extra: object = {}) => ({ id, label: id, value, kind: "observed", explainer: "Test input.", ...extra });
const model = (id: string, rows: object[]) => ({ id, name: id, kind: "charity", cause: "global-health", rows, output: { row: "out", unit: "u", label: "per $" } });

describe("monte carlo", () => {
  it("a product of two log-normal 90% ranges spreads as the root of their squares", () => {
    // ln(4)/1.645 and ln(9)/1.645 log-sds: the product's 5-95% half log-width is sqrt(ln4² + ln9²).
    const lib = buildLibrary([model("m", [input("a", { low: 1, best: 4, high: 16 }), input("b", { low: 1, best: 9, high: 81 }), { id: "out", label: "out", formula: "a * b" }])], assumptions);
    const d = simulate(lib, lib.models.get("m")!, 4000)!;
    const s = Math.hypot(Math.log(4), Math.log(9));
    expect(d.q[9]).toBeCloseTo(1, 1);
    expect(Math.log(d.q[18] / d.q[9])).toBeCloseTo(s, 0);
    expect(Math.log(d.q[9] / d.q[0])).toBeCloseTo(s, 0);
    expect(d.zero).toBe(0);
  });
  it("draws the inputs of an exploration's candidate ranked last at the best guesses (build-idea-cea I11)", () => {
    // c is last at the best guesses (weight 0 there), but its wide range ranks it first in many draws.
    const rows = (cRange: object | number) => [
      input("a", { low: 5, best: 10, high: 20 }),
      input("b", { low: 4, best: 8, high: 16 }),
      input("c", cRange),
      { id: "a_pick_weight", label: "a", formula: "if(a >= max(b, c), 0.7, if(a > min(b, c), 0.3, 0))" },
      { id: "b_pick_weight", label: "b", formula: "if(b > a, if(b >= c, 0.7, 0.3), if(b > c, 0.3, 0))" },
      { id: "c_pick_weight", label: "c", formula: "1 - a_pick_weight - b_pick_weight" },
      { id: "out", label: "out", formula: "a_pick_weight * a + b_pick_weight * b + c_pick_weight * c" },
    ];
    const lib = buildLibrary([model("m", rows({ low: 0.1, best: 1, high: 1000 })), model("fixed", rows(1))], assumptions);
    const drawn = simulate(lib, lib.models.get("m")!, 4000)!;
    const fixed = simulate(lib, lib.models.get("fixed")!, 4000)!;
    expect(drawn.q[18]).toBeGreaterThan(fixed.q[18] * 2);
  });
  it("on a page, an edited number is the reader's: fixed, not drawn", () => {
    const lib = buildLibrary([model("m", [input("a", { low: 1, best: 4, high: 16 }), input("b", { low: 1, best: 9, high: 81 }), { id: "out", label: "out", formula: "a * b" }])], assumptions);
    const m = lib.models.get("m")!;
    const d = simulate(lib, m, 4000, undefined, { a: 5 })!;
    expect(Math.log(d.q[18] / d.q[9])).toBeCloseTo(Math.log(9), 0);
  });
  it("reads a 25th-75th percentile range as such: wider at 5-95%", () => {
    const at = (interval?: number) => {
      const lib = buildLibrary([model("m", [input("a", { low: 2, best: 4, high: 8 }, interval ? { interval } : {}), { id: "out", label: "out", formula: "a" }])], assumptions);
      const d = simulate(lib, lib.models.get("m")!, 4000)!;
      return Math.log(d.q[18] / d.q[9]);
    };
    expect(at(0.5) / at()).toBeCloseTo(1.6448536 / normInv(0.75), 0);
  });
  it("never lets a negative share take away more than everything", () => {
    const lib = buildLibrary([model("m", [input("adj", { low: -0.9, best: -0.5, high: -0.1 }, { interval: 0.5, format: "percent" }), { id: "out", label: "out", formula: "10 * (1 + adj)" }])], assumptions);
    expect(simulate(lib, lib.models.get("m")!, 4000)!.zero).toBe(0);
  });

  it("draws a single event's chance as happens or doesn't: a 1-in-4 long shot is 0 below 75% and 4× its best guess above", () => {
    const lib = buildLibrary([model("m", [input("v", { low: 50, best: 100, high: 200 }), input("p", 0.25, { format: "percent", single_event: true }), { id: "out", label: "out", formula: "v * p" }])], assumptions);
    const d = simulate(lib, lib.models.get("m")!, 4000)!;
    expect(d.middle).toBeCloseTo(1, 1);
    expect(d.q[9]).toBeLessThan(1e-6);
    expect(d.q[13]).toBeLessThan(1e-6);
    expect(d.q[16] / d.middle!).toBeGreaterThan(3);
    expect(d.mean).toBeCloseTo(1.08, 0);
    expect(d.zero).toBeCloseTo(0.75, 1);
  });
  it("sees a rare long shot (1 in 400) in its draws, weighted back to its chance", () => {
    const lib = buildLibrary([model("m", [input("v", { low: 80, best: 100, high: 125 }), input("p", 0.0025, { format: "percent", single_event: true }), { id: "out", label: "out", formula: "v + p * 1000 * v" }])], assumptions);
    const d = simulate(lib, lib.models.get("m")!, 2000)!;
    // The average counts the long shot at its chance: about the best guess (100 + 250 at its chance).
    expect(d.mean).toBeGreaterThan(0.85);
    expect(d.mean).toBeLessThan(1.15);
    expect(d.rw![0]).toBeCloseTo(d.mean, 3);
    // The range is the rest's: the long shot sits above the 95th percentile.
    expect(d.q[18]).toBeLessThan(0.5);
    expect(d.zero).toBe(0);
  });
  it("a positive long shot never lowers the risk-weighted headline (the anchor leaves it out)", () => {
    // A skewed rest (its middle well below its best guess) and a long shot whose payoff varies on its own:
    // anchored on the middle with the long shot at its chance, this lowered the headline (by a sixth here).
    const skew = { low: 50, best: 100, high: 110 };
    const rows = (extra: string) => [input("x1", skew), input("x2", skew), input("x3", skew), input("x4", skew), input("w", { low: 80, best: 100, high: 125 }), input("p", 0.0025, { format: "percent", single_event: true }), { id: "v", label: "v", formula: "x1 * x2 * x3 * x4 / 1000000" }, { id: "out", label: "out", formula: `v${extra}` }];
    const lib = buildLibrary([model("a", rows("")), model("b", rows(" + p * 1000 * w"))], assumptions);
    // The headline at a setting is the best guess × rw / middle (model.ts riskNode); best guesses 100 and 350.
    const head = (id: string, best: number, i: number) => { const d = simulate(lib, lib.models.get(id)!, 4000)!; return (best * d.rw![i]) / (d.middle ?? d.q[9]); };
    for (const i of [0, 5, 10]) expect(head("b", 350, i)).toBeGreaterThan(head("a", 100, i) * 0.99);
    // At the default (a ≈ 1.5) a 1-in-400 chance counts at a small part of its odds: well under the best guess.
    expect(head("b", 350, 5)).toBeLessThan(200);
  });
  it("a long shot whose chance has a range settles: every draw where it happens is in the stratum", () => {
    // The chance is a formula over a wide input; stratified at its best guess, the draws with a higher chance
    // happened outside the stratum at about 40 times the weight, and the average swung from seed to seed.
    const rows = [input("v", { low: 80, best: 100, high: 125 }), input("r", { low: 0.0005, best: 0.0025, high: 0.0125 }, { format: "percent" }), { id: "p", label: "p", formula: "r", single_event: true }, { id: "out", label: "out", formula: "v + p * 100000 * v" }];
    const lib = buildLibrary(["s1", "s2", "s3", "s4"].map((id) => model(id, rows)), assumptions);
    const means = ["s1", "s2", "s3", "s4"].map((id) => simulate(lib, lib.models.get(id)!, 10000)!.mean);
    expect(Math.max(...means) / Math.min(...means)).toBeLessThan(1.15);
  });
  it("a long shot that needs a likely success first (one key) is anchored with the success kept", () => {
    // The success (70%) and the long shot (0.35%, only if it succeeds) share a draw. The part that needs the
    // success is skewed (its middle below its best guess), the part that doesn't isn't: missing the success
    // too in the anchor would set the middle on the failures alone, not where the model without it sets it.
    const ev = { format: "percent", single_event: { with: "org" } };
    const rest = [input("x", { low: 90, best: 100, high: 110 }), input("y", { low: 10, best: 100, high: 110 }), input("w", { low: 80, best: 100, high: 125 }), input("s", 0.7, ev)];
    const shot = { id: "p", label: "p", formula: "s * 0.005", single_event: { with: "org" } };
    const lib = buildLibrary([model("a", [...rest, { id: "out", label: "out", formula: "x / 4 + 0.75 * s * y" }]), model("b", [...rest, shot, { id: "out", label: "out", formula: "x / 4 + 0.75 * s * y + p * 10000 * w" }])], assumptions);
    const a = simulate(lib, lib.models.get("a")!, 4000)!.middle!, b = simulate(lib, lib.models.get("b")!, 4000)!.middle!;
    expect(a).toBeLessThan(0.95);
    expect(b / a).toBeGreaterThan(0.97);
    expect(b / a).toBeLessThan(1.03);
  });
  it("events sharing a key happen together: with the charity at least whenever without it", () => {
    const ev = { format: "percent", single_event: { with: "law" } };
    const lib = buildLibrary([model("m", [input("with", 0.3, ev), input("without", 0.1, ev), { id: "out", label: "out", formula: "with - without" }])], assumptions);
    const d = simulate(lib, lib.models.get("m")!, 4000)!;
    expect(d.q[0]).toBeGreaterThan(-1e-6);
    expect(d.zero).toBeCloseTo(0.8, 1);
  });
  it("exactly one of a key's scenarios happens", () => {
    const sc = { format: "percent", single_event: { one_of: "s" } };
    const lib = buildLibrary([model("m", [input("a", 0.5, sc), input("b", 0.3, sc), input("c", 0.2, sc), { id: "out", label: "out", formula: "a + b + c" }])], assumptions);
    const d = simulate(lib, lib.models.get("m")!, 2000)!;
    expect(d.q[0]).toBeCloseTo(1, 5);
    expect(d.q[18]).toBeCloseTo(1, 5);
  });
  it("draws one series together (drawn_with), so a trend from its differences doesn't swing", () => {
    const lib = buildLibrary([model("m", [input("y2016", 100), input("y2019", 97, { drawn_with: "y2016" }), { id: "out", label: "out", formula: "y2019 / y2016" }])], assumptions);
    const d = simulate(lib, lib.models.get("m")!, 2000);
    expect(d === undefined || (Math.abs(d.q[0] - 1) < 1e-9 && Math.abs(d.q[18] - 1) < 1e-9)).toBe(true);
  });
  it("draws two shared facts together where one is drawn_with the other, in the model that reads them", () => {
    const facts = [{ id: "f", label: "F", rows: [input("a", { low: 50, best: 100, high: 200 }), input("b", { low: 50, best: 100, high: 200 }, { drawn_with: "a" })] }];
    const lib = buildLibrary([model("m", [{ id: "out", label: "out", formula: "@f.b / @f.a" }])], assumptions, facts);
    const d = simulate(lib, lib.models.get("m")!, 2000);
    expect(d === undefined || (Math.abs(d.q[0] - 1) < 1e-9 && Math.abs(d.q[18] - 1) < 1e-9)).toBe(true);
    // Without the link, the same ratio spreads.
    const free = [{ id: "f", label: "F", rows: [input("a", { low: 50, best: 100, high: 200 }), input("b", { low: 50, best: 100, high: 200 })] }];
    const lib2 = buildLibrary([model("m", [{ id: "out", label: "out", formula: "@f.b / @f.a" }])], assumptions, free);
    const d2 = simulate(lib2, lib2.models.get("m")!, 2000)!;
    expect(d2.q[18] / d2.q[0]).toBeGreaterThan(2);
  });
  it("draws a negative number as an adjustment added to 1 only where it is a percentage", () => {
    const lib = buildLibrary([model("m", [input("slope", -0.03), input("x", 10), { id: "out", label: "out", formula: "x * exp(slope * 10)" }])], assumptions);
    const d = simulate(lib, lib.models.get("m")!, 2000)!;
    expect(d.q[18] / d.q[9]).toBeLessThan(2);
  });
  it("marks a simulation unstable where a draw or two swamp the average, so the risk setting can't read it", () => {
    // Toys for Tots, December 2026: a cost net of donated goods (two large figures drawn apart) near zero
    // made the years to spend a gift a large negative power, and one draw in a thousand 10^38× the best guess.
    const rows = [input("total", 100), input("donated", 80), { id: "years", label: "years", formula: "20 / (total - donated)" }, { id: "out", label: "out", formula: "2 ^ (20 * years) / 2 ^ 20" }];
    const apart = buildLibrary([model("m", rows)], assumptions);
    const d = simulate(apart, apart.models.get("m")!, 1000)!;
    expect(Math.abs(d.mean) > MAX_MEAN_MULTIPLE || !Number.isFinite(d.mean)).toBe(true);
    expect(d.unstable).toBe(true);
    // Drawn together (one set of accounts), the remainder keeps its sign and the simulation is sound.
    const together = buildLibrary([model("m", rows.map((r) => (r.id === "donated" ? { ...r, drawn_with: "total" } : r)))], assumptions);
    const t = simulate(together, together.models.get("m")!, 1000)!;
    expect(t.unstable).toBeUndefined();
    expect(Math.abs(t.mean)).toBeLessThan(MAX_MEAN_MULTIPLE);
  });
  it("stores no shape for a model whose average, or any risk-weighted result, is absurd", () => {
    // generated/distributions.json, as the build writes it: every risk setting reads one of these.
    const stored: Record<string, Distribution> = JSON.parse(readFileSync(join(import.meta.dirname, "../../generated/distributions.json"), "utf8"));
    const absurd = Object.entries(stored).filter(([, d]) => !d.additive && !d.unstable && ![d.mean, ...(d.rw ?? [])].every((x) => Math.abs(x) <= MAX_MEAN_MULTIPLE)).map(([id]) => id);
    expect(absurd).toEqual([]);
    // An unstable simulation counts at its best guess: a model's to fix (scripts/simulation-check.ts), or to
    // waive where its spread is honest.
    const waived = Object.keys((waivers as Record<string, Record<string, string>>)[PREFLIGHT_WAIVERS.simulation] ?? {});
    expect(Object.entries(stored).filter(([id, d]) => d.unstable && !waived.includes(id)).map(([id]) => id)).toEqual([]);
  });
});
