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

  it("fills charities from an intermediary's list, except where the charity's own file has a route through it", () => {
    const lists = [
      { intermediary: "gwwc", checked: "2026-11-01", source: "https://example.org/list", charities: { x: { url: "https://example.org/gwwc/x-list" }, y: [{ url: "https://example.org/gwwc/y", countries: ["NL"] }, { url: "https://example.org/gwwc/y-us", countries: ["US"], note: "US only" }] } },
      { intermediary: "ge", checked: "2026-12-01", source: "https://example.org/list", charities: { x: { url: "https://example.org/ge/x" } } },
    ];
    const own = [
      { charity: "x", checked: "2026-12-03", routes: [{ via: "gwwc", url: "https://example.org/gwwc/x", source: "https://example.org/s" }] },
      { charity: "y", checked: "2026-12-03", routes: [] },
    ];
    const { byCharity, errors, files } = loadGiving(im, own, new Set(["x", "y"]), new Map(), lists);
    expect(errors).toEqual([]);
    expect([...files]).toEqual(["x", "y"]);
    expect(byCharity.get("x")!.ways.map((w) => w.url)).toEqual(["https://example.org/gwwc/x", "https://example.org/ge/x"]);
    // A charity route naming only some of the intermediary's countries leaves the rest to the list.
    const partial = loadGiving(im, [{ charity: "x", checked: "2026-12-03", routes: [{ via: "gwwc", countries: ["GB"], url: "https://example.org/gwwc/x", source: "https://example.org/s" }] }], new Set(["x"]), new Map(), lists.slice(0, 1).map((l) => ({ ...l, charities: { x: l.charities.x } })));
    expect(partial.byCharity.get("x")!.ways.map((w) => [w.url, w.countries])).toEqual([["https://example.org/gwwc/x", ["GB"]], ["https://example.org/gwwc/x-list", ["US", "NL"]]]);
    expect(byCharity.get("x")!.checked).toBe("2026-12-01");
    expect(waysIn(byCharity.get("y"), "US").map((w) => w.note)).toEqual(["US only"]);
    expect(byCharity.get("y")!.checked).toBe("2026-11-01");
    // Each route keeps its own source and the date its own file was checked, for the page's table.
    expect(byCharity.get("x")!.ways.map((w) => [w.source, w.checked])).toEqual([["https://example.org/s", "2026-12-03"], ["https://example.org/list", "2026-12-01"]]);
  });

  it("refuses list entries for unknown charities and lists of unknown intermediaries", () => {
    const list = (intermediary: string, charity: string) => [{ intermediary, checked: "2026-12-03", source: "https://example.org/l", charities: { [charity]: { url: "https://example.org/x" } } }];
    expect(loadGiving(im, [], new Set(["x"]), new Map(), list("gwwc", "nobody")).errors[0]).toMatch(/unknown charity nobody/);
    expect(loadGiving(im, [], new Set(["x"]), new Map(), list("nobody", "x")).errors.join()).toMatch(/unknown intermediary nobody/);
  });

  it("keeps the reason a charity has no route, and only then", () => {
    const none = "A 501(c)(4): gifts are not deductible.";
    const g = loadGiving(im, [{ charity: "x", checked: "2026-12-03", routes: [], none }], new Set(["x"]), new Map());
    expect(g.byCharity.get("x")!.none).toBe(none);
    expect(load([{ via: "gwwc", url: "https://example.org", source: "https://example.org/s" }]).byCharity.get("x")!.none).toBeUndefined();
  });

  it("reads Cloudflare's codes: unknown (XX) and Tor (T1) are no country", () => {
    expect(countryCode("de")).toBe("DE");
    expect(countryCode("XX")).toBeUndefined();
    expect(countryCode("T1")).toBeUndefined();
    expect(countryCode(null)).toBeUndefined();
  });
});

describe("giving/ files", () => {
  it("cover every charity that is not an idea, each deductible somewhere or saying why not", () => {
    for (const c of lib.charities.values()) {
      if (isIdeaCharity(lib, c.id)) continue;
      const g = givingOf(c.id);
      expect(g, c.id).toBeDefined();
      expect(deductibleCountries(g).length > 0 || !!g!.none, c.id).toBe(true);
    }
    for (const id of givingCharities) expect(isIdeaCharity(lib, id), id).toBe(false);
  });
});
