// The page's rows are the rankings' figures for every charity with a Form 990.
import { describe, expect, it } from "vitest";
import { lib } from "./data";
import { assumptionValues } from "../engine/model";
import { rankingsAt } from "./use-results";
import { payCsv, payData } from "./pay-data";
import { counted } from "./pay-and-results";

describe("pay and overhead data", () => {
  const d = payData();
  it("has a row for every charity on the rankings with a Form 990, with the rankings' figure", () => {
    const results = new Map(rankingsAt(assumptionValues(lib.assumptions)).results.map((r) => [r.charity.id, r]));
    const filers = [...lib.charities.values()].filter((c) => c.form_990);
    expect(d.rows.length + d.unranked).toBe(filers.length);
    for (const r of d.rows) expect(r.central).toBe(results.get(r.id)!.central);
    expect(d.rows.every((r) => r.href.startsWith("/"))).toBe(true);
  });

  it("works out both shares' correlations over the charities with a positive estimate", () => {
    expect(d.all.programmeShare?.n).toBe(counted(d.rows).length);
    expect(d.all.payShare?.n).toBe(counted(d.rows).filter((r) => r.pay !== undefined).length);
  });

  it("writes one CSV line per row", () => {
    expect(payCsv().trim().split("\n")).toHaveLength(d.rows.length + 1);
  });
});
