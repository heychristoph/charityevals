import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assumptionsKeyOf, codeFiles, modelHistory, modelsNeeded, runnableCode, type ModelInfo } from "./history";
import { buildLibrary } from "../engine/model";

const repo = join(import.meta.dirname, "../..");

describe("model history", () => {
  it("recomputes the bottom line at each commit and lists changed rows", () => {
    const dir = mkdtempSync(join(tmpdir(), "ce-history-"));
    cpSync(join(repo, "assumptions"), join(dir, "assumptions"), { recursive: true });
    // Only the facts these two models read; the generated GiveWell facts would just slow git down.
    for (const f of ["kenya.json", "malawi.json", "sad_factors.json", "aim_sads.json", "welfare_ranges.json", "meta.json", "reform_speedup.json", "next_dollar.json", "coalition_credit.json", "compliance_costs.json", "cpi.json", "fx.json", "public_funds.json", "survey_consumption.json", "staff_pay.json"]) cpSync(join(repo, "facts", f), join(dir, "facts", f));
    for (const f of ["animal-welfare/sinergia-animal.json", "global-health/givedirectly.json"])
      cpSync(join(repo, "models", f), join(dir, "models", f));
    const g = (...args: string[]) =>
      execFileSync("git", args, { cwd: dir, env: { ...process.env, GIT_AUTHOR_NAME: "T", GIT_AUTHOR_EMAIL: "t@example.com", GIT_COMMITTER_NAME: "T", GIT_COMMITTER_EMAIL: "t@example.com" } });
    g("init", "-q");
    g("add", ".");
    g("commit", "-qm", "Import Sinergia");

    const path = "models/animal-welfare/sinergia-animal.json";
    const file = JSON.parse(readFileSync(join(dir, path), "utf8"));
    file.rows.find((r: { id: string }) => r.id === "cf_years_until_effect").value = { low: 2, best: 6, high: 7 };
    writeFileSync(join(dir, path), JSON.stringify(file));
    g("commit", "-qam", "Longer wait for cage-free");

    const lib = buildLibrary([file], JSON.parse(readFileSync(join(dir, "assumptions/default.json"), "utf8")));
    const model = lib.models.get("sinergia-animal")!;
    const h = modelHistory(dir, model, [path]);

    expect(h.map((e) => e.subject)).toEqual(["Import Sinergia", "Longer wait for cage-free"]);
    expect(h[0].note).toMatch(/First version/);
    expect(h[1].changes.map((c) => c.id)).toEqual(["cf_years_until_effect"]);
    expect(h[1].changes[0]).toMatchObject({ before: "4", after: "6", kind: "value" });
    expect(h[1].ours!).toBeLessThan(h[0].ours!);
  }, 30_000); // runs git a dozen times; slow when other test files run alongside
});

describe("the history cache key", () => {
  it("ignores comments and types in the engine, but not a change to what runs", () => {
    const base = runnableCode("/** doc */ export type X = { a: number };\nexport function f(x: number): number { return x + 1; }");
    expect(runnableCode("// note\nexport type X = { a: number; b?: string };\nexport function f(x: number) { /* c */ return x + 1; }")).toBe(base);
    expect(runnableCode("export function f(x: number): number { return x + 2; }")).not.toBe(base);
  });

  it("ignores the assumptions' wording, order and groups, but not a value", () => {
    const rows = [
      { id: "a", label: "A", explainer: "Why", section: "people", value: { low: 1, best: 2, high: 4 } },
      { id: "b", label: "B", value: 0, shown_when: "a", control: "country" },
    ];
    const base = assumptionsKeyOf({ rows, groups: [{ id: "people", title: "People" }], presets: [] });
    expect(assumptionsKeyOf({ rows: [{ ...rows[1], label: "Where" }, { ...rows[0], explainer: "Other words" }], groups: [] })).toBe(base);
    expect(assumptionsKeyOf({ rows: [{ ...rows[0], value: { low: 1, best: 3, high: 4 } }, rows[1]] })).not.toBe(base);
  });
});

describe("the models a past commit's library holds", () => {
  const infos: ModelInfo[] = [
    { id: "a", refs: [], charity: "ca" },
    { id: "a-kenya", extends: "a", refs: [] },
    { id: "b", refs: ["a"], charity: "cb" },
    { id: "meta", refs: ["givewell:ca", "spending:cb"], charity: "cm" },
    { id: "fund", refs: ["cause:health"], charity: "cf" },
    { id: "c", refs: [], charity: "cc" },
    { id: "bench", refs: [], charity: "cbench" },
  ];
  const need = (...ids: string[]) => [...modelsNeeded(infos, ids, { health: { members: [{ charity: "cb" }] } }, "bench")!].sort();

  it("are the models asked for, whom they extend and the models they read, and the benchmark", () => {
    expect(need("a")).toEqual(["a", "bench"]);
    expect(need("a-kenya")).toEqual(["a", "a-kenya", "bench"]);
    expect(need("b")).toEqual(["a", "b", "bench"]);
  });

  it("hold every model of a charity read as a figure, with its location variants", () => {
    expect(need("meta")).toEqual(["a", "a-kenya", "bench", "meta"]);
    expect(need("fund")).toEqual(["a", "b", "bench", "fund"]);
  });

  it("are the whole library when a file has no id", () => {
    expect(modelsNeeded([...infos, { refs: [] }], ["a"])).toBeUndefined();
  });
});

describe("the code the history cache is keyed on", () => {
  it("is what a history entry runs, not the engine's checks and simulations", () => {
    const files = codeFiles(repo).map((f) => f.slice(repo.length + 1));
    expect(files).toEqual(expect.arrayContaining(["src/lib/history.ts", "src/engine/model.ts", "src/engine/expr.ts", "src/lib/format.ts"]));
    for (const f of ["src/engine/preflight.ts", "src/engine/montecarlo.ts", "src/engine/site-links.ts", "src/engine/lint.ts"]) expect(files).not.toContain(f);
  });
});
