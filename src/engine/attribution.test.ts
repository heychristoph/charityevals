// Credit only where it is due: an evaluator's label only on an import of its own published estimate, our
// own models (built on a template, ideas included) credited to charityevals under a label that can't be
// read as Ambitious Impact's, and every idea a short name on the Ideas page.
import { describe, expect, it } from "vitest";
import { lib } from "../lib/data";
import { attributionErrors, ideaName, IDEA_NAME_MAX } from "./attribution";
import type { ResolvedModel } from "./model";

const models = [...lib.models.values()];
const ours = models.find((m) => m.owner === "charityevals" && m.theoretical && m.template)!;
const aim = models.find((m) => m.owner === "ambitious-impact" && m.theoretical)!;

describe("attribution", () => {
  it("passes every model in the library", () => {
    expect(models.flatMap((m) => attributionErrors(lib, m))).toEqual([]);
  });

  it("credits Ambitious Impact only with imports of its own published estimates", () => {
    for (const m of models.filter((x) => x.owner === "ambitious-impact")) {
      expect(m.template, m.id).toBeUndefined();
      expect(m.source?.publisher, m.id).toMatch(/^Ambitious Impact/);
    }
    for (const m of models.filter((x) => x.template)) expect(m.owner, m.id).toBe("charityevals");
  });

  it("flags a model we built that is credited to an evaluator, and an evaluator's model with our source", () => {
    expect(attributionErrors(lib, { ...ours, owner: "ambitious-impact" } as ResolvedModel).join()).toMatch(/built on our .* template but owned by ambitious-impact/);
    expect(attributionErrors(lib, { ...ours, source: { ...ours.source!, publisher: "Ambitious Impact" } } as ResolvedModel).join()).toMatch(/credits Ambitious Impact/);
    expect(attributionErrors(lib, { ...aim, source: { ...aim.source!, publisher: "charityevals" } } as ResolvedModel).join()).toMatch(/owned by Ambitious Impact but its source.publisher is charityevals/);
  });

  it("gives no owner but Ambitious Impact a label that reads as AIM or CE (Charity Entrepreneurship)", () => {
    for (const o of lib.owners.values()) {
      if (o.id === "ambitious-impact") continue;
      for (const label of [o.short, o.mark]) expect(["AIM", "CE"], `${o.id}: ${label}`).not.toContain(label?.toUpperCase());
    }
  });

  it("names every idea in a few words", () => {
    for (const m of models.filter((x) => x.theoretical)) expect(ideaName(lib, m).length, m.id).toBeLessThanOrEqual(IDEA_NAME_MAX);
    const long = { ...ours, name: "Better animal welfare estimates: a new charity turning the guessed figures into open estimates (charityevals idea model, 2026)" } as ResolvedModel;
    expect(attributionErrors(lib, long).join()).toMatch(/give the idea a name of a few words/);
  });
});
