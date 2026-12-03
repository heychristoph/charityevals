import { describe, expect, it } from "vitest";
import { countryCode, deductibleCountries, loadGiving, waysIn } from "./giving";
import { givingCharities, givingOf } from "./giving-data";
import { lib } from "./data";
import { isIdeaCharity } from "../engine/model";

const im = {
  gwwc: { name: "Giving What We Can", url: "https://example.org/gwwc", kind: "effective-giving", countries: ["US", "GB", "NL"], note: "No fee.", source: "https://example.org/s" },
  ge: { name: "Giving Europe", url: "https://example.org/ge", kind: "network", countries: ["BE", "ES"], source: "https://example.org/s" },
};
const load = (routes: unknown[]) => loadGiving(im, [{ charity: "x", checked: "2026-12-03", routes }], new Set(["x"]), new Map([["x", "Charity X"]]));

describe("giving routes", () => {
  it("puts the charity's own entity first, then effective-giving organisations, networks last", () => {
    const { byCharity, errors } = load([
      { via: "ge", url: "https://example.org/ge/x", source: "https://example.org/s" },
      { via: "gwwc", url: "https://example.org/gwwc/x", source: "https://example.org/s" },
      { via: "charity", countries: ["GB"], label: "Charity X UK", url: "https://example.org/x-uk", source: "https://example.org/s" },
    ]);
    expect(errors).toEqual([]);
    const g = byCharity.get("x");
    expect(waysIn(g, "GB").map((w) => w.name)).toEqual(["Charity X UK", "Giving What We Can"]);
    expect(waysIn(g, "ES").map((w) => w.via)).toEqual(["ge"]);
    expect(waysIn(g, "BR")).toEqual([]);
    expect(waysIn(g, undefined)).toEqual([]);
    expect(deductibleCountries(g)).toEqual(["BE", "ES", "GB", "NL", "US"]);
    // The intermediary's own note (a fee, a cap) travels with every route through it.
    expect(waysIn(g, "US")[0].about).toBe("No fee.");
  });

  it("lets a route name its own countries in place of the intermediary's", () => {
    const g = load([{ via: "gwwc", countries: ["NL"], url: "https://example.org/gwwc/x", source: "https://example.org/s" }]).byCharity.get("x");
    expect(deductibleCountries(g)).toEqual(["NL"]);
  });

  it("refuses unknown intermediaries, own routes without countries and made-up country codes", () => {
    expect(load([{ via: "nobody", url: "https://example.org", source: "https://example.org/s" }]).errors[0]).toMatch(/unknown intermediary nobody/);
    expect(load([{ via: "charity", url: "https://example.org", source: "https://example.org/s" }]).errors[0]).toMatch(/names its countries/);
    expect(load([{ via: "gwwc", countries: ["UK"], url: "https://example.org", source: "https://example.org/s" }]).errors[0]).toMatch(/country code/);
  });

  it("reads Cloudflare's codes: unknown (XX) and Tor (T1) are no country", () => {
    expect(countryCode("de")).toBe("DE");
    expect(countryCode("XX")).toBeUndefined();
    expect(countryCode("T1")).toBeUndefined();
    expect(countryCode(null)).toBeUndefined();
  });
});

describe("giving/ files", () => {
  it("cover real charities that are not ideas, each deductible somewhere", () => {
    expect(givingCharities.length).toBeGreaterThan(0);
    for (const id of givingCharities) {
      expect(lib.charities.has(id), id).toBe(true);
      expect(isIdeaCharity(lib, id), id).toBe(false);
      expect(deductibleCountries(givingOf(id)).length, id).toBeGreaterThan(0);
    }
  });
});
