// The Ideas page lists every purely theoretical model (schema `theoretical`), whoever made it, a row each,
// with the figure its own page shows; none of them is on the rankings.
import { describe, expect, it } from "vitest";
import { lib, modelUrl, charityHref, primaryOf } from "./data";
import { assumptionValues } from "../engine/model";
import { modelFigure } from "../engine/figures";
import { ideaResults, rankingsAt } from "./use-results";

describe("the Ideas page", () => {
  const av = assumptionValues(lib.assumptions);
  const site = rankingsAt(av);
  const ideas = ideaResults(site);
  const theoretical = [...lib.models.values()].filter((m) => m.theoretical);

  it("lists every theoretical model once, Ambitious Impact's included, best first", () => {
    expect(theoretical.length).toBeGreaterThan(0);
    expect(ideas.map((r) => r.model.id).sort()).toEqual(theoretical.map((m) => m.id).sort());
    for (const m of lib.models.values()) if (m.owner === "ambitious-impact") expect(ideas.some((r) => r.model === m), m.id).toBe(true);
    expect(ideas.map((r) => r.central)).toEqual([...ideas.map((r) => r.central)].sort((a, b) => b - a));
  });

  it("gives each idea its model page's figure, its owner and a link to the model", () => {
    for (const r of ideas) {
      const f = modelFigure(lib, r.model, av);
      expect(r.central, r.model.id).toBeCloseTo(f.central, 9);
      expect(r.evaluators.map((e) => e.owner)).toEqual([r.model.owner]);
      expect(modelUrl(lib, r.model)).toMatch(/^\/[a-z0-9-]+/);
      expect(r.idea).not.toMatch(/\(|^\s*$/);
    }
  });

  it("keeps the ideas off the rankings", () => {
    // A charity that took an idea up can rank on a model of its actual work; the idea's estimate never counts.
    const ranked = new Set(site.results.flatMap((r) => r.evaluators.flatMap((e) => e.programs.map((p) => p.result.model.id))));
    for (const r of ideas) expect(ranked.has(r.model.id), r.model.id).toBe(false);
    for (const r of site.results) for (const e of r.evaluators) for (const p of e.programs) expect(p.result.model.theoretical, p.result.model.id).toBeFalsy();
  });

  it("links the charity that runs an idea: its page here if it has a model of its actual work, else its website (a charity that shut down may have none: its name, unlinked)", () => {
    for (const r of ideas) {
      if (!r.model.theoretical?.runs) continue;
      const own = primaryOf(lib, r.charity.id);
      const href = charityHref(lib, r.charity.id);
      if (own && !own.theoretical) expect(href, r.charity.id).toBe(`/${r.charity.id}`);
      else expect(href, r.charity.id).toBe(r.charity.website);
    }
  });
});
