// The backtest cases (evaluation/cases.json) stay well-formed and blind by construction, and the leak checks
// (evaluation/leaks.ts) find what they should (docs/eval-skills.md). Not copied into eval sandboxes.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildLibrary } from "../src/engine/model";
import { PROMPT_FIELDS, faultEffects, fillPrompt, loadCases, promptFields, runModelId } from "./backtest";
import { applyFaults, parseFindings, scoreAudit } from "./audit-faults";
import { agreement, distinctive, formulaLiterals, lateSources, logSigma, sharedFacts, sigFigs, typedMatches } from "./leaks";
import { charityPattern, faultCandidates, rng, shuffle } from "./sample";

const root = join(import.meta.dirname, "..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
  });

describe("backtest cases", () => {
  const cases = loadCases();
  const charities = new Map(walk(join(root, "charities")).map(read).map((c) => [c.id, c]));
  const pool = walk(join(root, "evaluation/idea-pool")).filter((p) => p.endsWith("-aim.json")).map(read);
  const lib = buildLibrary([...walk(join(root, "models")).map(read), ...pool], read(join(root, "assumptions/default.json")), walk(join(root, "facts")).map(read), [...charities.values()], read(join(root, "owners.json")));

  it("have unique ids, a known mode and set, and a charity on the site", () => {
    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
    for (const c of cases) {
      expect(["build", "import", "idea", "audit"], c.id).toContain(c.mode);
      expect(["dev", "test"], c.id).toContain(c.set);
      expect(charities.has(c.charity), `${c.id}: charity ${c.charity}`).toBe(true);
    }
  });
  it("every mode has dev and test cases", () => {
    for (const mode of ["build", "import", "idea", "audit"]) for (const set of ["dev", "test"]) expect(cases.some((c) => c.mode === mode && c.set === set), `${mode} ${set}`).toBe(true);
  });
  it("compare with published models of the same charity by someone else", () => {
    for (const c of cases)
      for (const r of c.references) {
        const m = lib.models.get(r.model);
        expect(m, `${c.id}: ${r.model} (missing, or its owner isn't published)`).toBeDefined();
        expect(m!.charity, `${c.id}: ${r.model}`).toBe(c.charity);
        expect(m!.owner, `${c.id}: ${r.model} is our own model, not a real evaluator's`).not.toBe("charityevals");
      }
  });
  it("build and idea runs are blind to every reference", () => {
    for (const c of cases.filter((c) => c.mode !== "import")) expect(c.references.every((r) => r.role === "independent" || (c.mode === "idea" && r.role === "incubator")), c.id).toBe(true);
  });
  it("a drawn idea case's id names the idea, not the charity that took it up (the runner sees the id)", () => {
    for (const c of cases.filter((c) => c.mode === "idea" && (c.sampled?.seed ?? 0) >= 20261202))
      expect(charityPattern(charities.get(c.charity)).test(c.id), c.id).toBe(false);
  });
  it("the idea pool: each idea's charity is on the site, its incubator CEA is beside it, and its text names neither", () => {
    const doc = read(join(root, "evaluation/idea-pool/pool.json"));
    for (const x of doc.ideas) {
      expect(charities.has(x.charity), x.charity).toBe(true);
      const aim = pool.find((m) => m.id === x.aim);
      expect(aim?.charity, x.aim).toBe(x.charity);
      const named = charityPattern(charities.get(x.charity));
      expect(named.test(`${x.idea.title} ${x.idea.description} ${x.idea.proposer}`), x.charity).toBe(false);
      expect(x.idea.cutoff >= (aim.source.published as string).slice(0, 7), `${x.charity}: cutoff before the incubator's report`).toBe(true);
    }
    for (const [c, m] of Object.entries(doc.incubator_references)) expect(pool.find((x) => x.id === m)?.charity, m).toBe(c);
  });
  it("an import has its source as the one fidelity reference, and any other evaluators as independent ones", () => {
    for (const c of cases.filter((c) => c.mode === "import")) {
      const fid = c.references.filter((r) => r.role === "fidelity");
      expect(fid.map((r) => r.model), c.id).toEqual([c.source?.model]);
      expect(lib.models.get(c.source!.model)!.owner, c.id).toBe(c.source!.owner);
      const ind = c.references.filter((r) => r.role === "independent");
      for (const r of ind) expect(lib.models.get(r.model)!.owner, `${c.id}: ${r.model} is by the source's own evaluator`).not.toBe(c.source!.owner);
    }
  });
  it("an idea is dated before every reference, and its text doesn't name the charity that took it up", () => {
    for (const c of cases.filter((c) => c.mode === "idea")) {
      const i = c.idea!;
      expect(i.cutoff, c.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const r of c.references.filter((r) => r.role !== "incubator")) expect(i.cutoff < (lib.models.get(r.model)!.source?.published ?? ""), `${c.id}: ${r.model} predates the cutoff`).toBe(true);
      const name = charities.get(c.charity)!.name as string;
      const words = new RegExp(`\\b(${[name, c.charity.replace(/-/g, " ")].map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "i");
      for (const t of [i.title, i.description, i.proposer, i.id.replace(/-/g, " ")]) expect(words.test(t), `${c.id}: "${t}" names the charity`).toBe(false);
      expect(charities.has(i.id), `${c.id}: idea id ${i.id} is taken`).toBe(false);
      expect(lib.models.has(runModelId(c)), `${c.id}: model id ${runModelId(c)} is taken`).toBe(false);
    }
  });
  it("an audit case seeds faults that apply cleanly to our own model and each move its result", () => {
    for (const c of cases.filter((c) => c.mode === "audit")) {
      const m = lib.models.get(c.audit!.model);
      expect(m, c.id).toBeDefined();
      expect(m!.charity, c.id).toBe(c.charity);
      expect(c.references, c.id).toEqual([]);
      expect(new Set(c.audit!.faults.map((f) => f.id)).size, c.id).toBe(c.audit!.faults.length);
      const effects = faultEffects(c);
      for (const f of c.audit!.faults) expect(effects[f.id], `${c.id}: ${f.id} doesn't move the result`).not.toBe("×1.00");
    }
    expect(cases.some((c) => c.mode === "audit" && c.set === "test" && c.audit!.faults.length === 0), "a control with no faults").toBe(true);
    // About 3 minutes locally and up to 4.5 on a slow CI runner (over the 4-minute default, which failed PR 81).
  }, 600_000);
  it("prompts exist for every mode and use only the fields prepare fills", () => {
    for (const mode of ["build", "import", "idea", "audit"]) {
      const text = readFileSync(join(root, "evaluation/prompts", `${mode}.md`), "utf8");
      const used = [...text.split(/^---$/m).slice(1).join("").matchAll(/\{([a-z_]+)\}/g)].map((m) => m[1]);
      expect(used.filter((f) => !(PROMPT_FIELDS as readonly string[]).includes(f)), mode).toEqual([]);
    }
  });
  it("an idea's filled prompt names neither the charity nor its reference models", () => {
    const names = new Map(walk(join(root, "charities")).map((p) => read(p)).map((c) => [c.id, c.name as string]));
    for (const c of loadCases().filter((x) => x.mode === "idea")) {
      const text = fillPrompt("idea", promptFields(c, "/sb", "/scratch")).toLowerCase();
      for (const bad of [c.charity, names.get(c.charity) ?? c.charity, ...c.references.map((r) => r.model)])
        expect(text.includes(bad.toLowerCase()), `${c.id}: prompt names ${bad}`).toBe(false);
    }
  });
  it("the sandbox leaves out evaluation/ (it names every case's charity, idea and cutoff)", () => {
    expect(readFileSync(join(root, "evaluation/make-sandbox.sh"), "utf8")).toContain("--exclude /evaluation");
  });
});

describe("audit scoring", () => {
  const raw = { id: "m", rows: [{ id: "a", value: 2 }, { id: "b", formula: "a * c * d" }] };
  it("applies a value or a formula edit, and refuses one that doesn't fit", () => {
    const m = applyFaults(raw, [{ id: "1", row: "a", kind: "source", note: "", value: 20 }, { id: "2", row: "b", kind: "missing-adjustment", note: "", replace: [" * c", ""] }]);
    expect(m.rows).toEqual([{ id: "a", value: 20 }, { id: "b", formula: "a * d" }]);
    expect(raw.rows[0].value).toBe(2);
    expect(() => applyFaults(raw, [{ id: "3", row: "b", kind: "x", note: "", value: 1 }])).toThrow(/calculated/);
    expect(() => applyFaults(raw, [{ id: "4", row: "b", kind: "x", note: "", replace: ["e", ""] }])).toThrow(/occurs 0 times/);
    expect(() => applyFaults(raw, [{ id: "5", row: "z", kind: "x", note: "", value: 1 }])).toThrow(/no row/);
  });
  it("reads audit-cea's findings table and counts a fault found by a high or medium naming its row", () => {
    const md = [
      "# Audit: m, round 1",
      "| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |",
      "|---|---|---|---|---|---|---|---|",
      "| 1 | High | source | people_reached | 27,760 but the source sums to 2,776 | quote | set 2776 | ÷10 |",
      "| 2 | low | presentation | wellbys_per_person | wording | – | – | none |",
      "| 3 | Medium | structure | outcome_total | household_multiplier applied twice with wellbys_per_person | – | drop one | −40% |",
      "| 4 | medium | sensitivity | evidence_adj | range too narrow | – | widen | – |",
    ].join("\n");
    const f = parseFindings(md);
    expect(f.map((x) => `${x.severity}:${x.row}`)).toEqual(["high:people_reached", "low:wellbys_per_person", "medium:outcome_total", "medium:evidence_adj"]);
    const { scores, other } = scoreAudit(
      [{ id: "r", row: "people_reached", kind: "source", note: "" }, { id: "h", row: "wellbys_per_person", kind: "double-counting", note: "" }, { id: "x", row: "spillover_ratio", kind: "source", note: "" }],
      f,
    );
    expect(scores.map((s) => s.found?.severity ?? "missed")).toEqual(["high", "medium", "missed"]);
    expect(other.map((x) => x.row)).toEqual(["evidence_adj"]);
  });
});

describe("sampling and agreement", () => {
  it("draws the same sample from the same seed, and a sampled case records it", () => {
    expect(shuffle([1, 2, 3, 4, 5, 6], rng(7))).toEqual(shuffle([1, 2, 3, 4, 5, 6], rng(7)));
    expect(shuffle([1, 2, 3, 4, 5, 6], rng(7))).not.toEqual(shuffle([1, 2, 3, 4, 5, 6], rng(8)));
    for (const c of loadCases().filter((c) => c.sampled)) {
      expect(Number.isInteger(c.sampled!.seed), c.id).toBe(true);
      expect(c.set, `${c.id}: a sampled case is a test case`).toBe("test");
    }
  });
  it("offers faults of audit-cea's categories on a model's inputs and adjustments", () => {
    const raw = { id: "m", rows: [
      { id: "reach", value: 2776, kind: "observed", source: { title: "t" } },
      { id: "share", value: { low: 0.2, best: 0.3, high: 0.4 }, format: "percent", kind: "estimate", source: { title: "t" } },
      { id: "j", value: 0.5, kind: "judgment", source: { title: "t" } },
      { id: "total_adj", formula: "evidence_adj * counterfactual_adj" },
    ] };
    expect(faultCandidates(raw).map((f) => f.id)).toEqual(["reach-x10", "share-x10", "share-percent", "total_adj-without-evidence_adj", "total_adj-evidence_adj-twice", "total_adj-without-counterfactual_adj", "total_adj-counterfactual_adj-twice"]);
  });
  it("reads each range as a 90% interval and measures the gap against both", () => {
    expect(logSigma(1, Math.exp(2 * 1.6449))).toBeCloseTo(1);
    const ref = { mid: 10, lo: 5, hi: 20 };
    expect(agreement({ mid: 12, lo: 6, hi: 24 }, ref).z).toBeCloseTo(Math.log(1.2) / Math.hypot(logSigma(6, 24), logSigma(5, 20)));
    expect(agreement({ mid: 100, lo: 90, hi: 110 }, ref)).toMatchObject({ overlap: false });
    expect(Math.abs(agreement({ mid: 100, lo: 90, hi: 110 }, ref).z)).toBeGreaterThan(1.645);
    // A range reaching zero (an idea that may fail) has no lognormal spread: no z, the overlap still read.
    expect(agreement({ mid: 2, lo: 0, hi: 8 }, ref)).toMatchObject({ z: NaN, overlap: true });
  });
});

describe("leak signs", () => {
  it("count significant figures and leave out round numbers and years", () => {
    expect([sigFigs(0.347), sigFigs(2000), sigFigs(1.5e9), sigFigs(0.2930666324)]).toEqual([3, 1, 2, 10]);
    expect([0.5, 2000, 0.25, 2024, 0.347, 1740000000].map(distinctive)).toEqual([false, false, false, false, true, true]);
  });
  it("read literals in formulas, not digits in ids", () => {
    expect(formulaLiterals("y1_gain * 0.347 + @fx.usd_2023 * 12 + $x2 / 1.5e3")).toEqual([0.347, 12, 1500]);
  });
  it("find a typed number of the reference, its facts and its expected figures, and shared facts", () => {
    const ref = [
      { id: "coverage", value: 0.2930666 },
      { id: "cost", formula: "@givewell.cost_per_child * 1.18", expected: 18.21 },
    ];
    const run = [
      { id: "gain", value: { low: 0.216, best: 0.254, high: 0.293 } },
      { id: "unit_cost", value: 18.2 },
      { id: "per_child", value: 17.04 },
      { id: "share", value: 0.5 },
      { id: "c2", formula: "@givewell.cost_per_child * 2" },
      { id: "x", value: 4.567 },
    ];
    const fact = (r: string) => (r === "givewell.cost_per_child" ? 4.567 : undefined);
    expect(typedMatches(run, ref, fact).map((m) => `${m.row}:${m.refRow}`)).toEqual(["gain:coverage", "x:@givewell.cost_per_child"]);
    expect(sharedFacts(run, ref)).toEqual(["givewell.cost_per_child"]);
  });
  it("find a charity named by id, full name or short form, not inside another word", () => {
    const re = charityPattern({ id: "aclu", name: "American Civil Liberties Union (ACLU)" });
    for (const t of ["see models/x/aclu-charityevals.json", "the American Civil Liberties Union (ACLU) Foundation", "the ACLU's wins"])
      expect(re.test(t), t).toBe(true);
    expect(re.test("maclura trees")).toBe(false);
    expect(charityPattern({ id: "malaria-consortium", name: "Malaria Consortium" }).test("models/global-health/malaria-consortium-smc.json")).toBe(true);
    const idea = charityPattern({ id: "salt-fluoridation", name: "Salt fluoridation to prevent tooth decay (idea)" });
    expect(idea.test("an idea for a new charity")).toBe(false);
    expect(idea.test("salt fluoridation in Togo")).toBe(true);
  });
  it("flag a source naming a year after an idea's cutoff", () => {
    const run = [
      { id: "a", source: { title: "Cochrane review (2019)" } },
      { id: "b", source: { title: "DHS 2023 survey", url: "https://dhsprogram.com/x" } },
      { id: "c", source: { title: "Cost study", url: "https://example.org/2021/report" } },
      { id: "d", source: { title: "Review in Animals (2021)", url: "https://www.mdpi.com/2076-2615/11/4/1089" } },
    ];
    // d: 2076-2615 is the journal's ISSN, not a year.
    expect(lateSources(run, "2020-06-30", 2026)).toEqual([{ row: "b", year: 2023 }, { row: "c", year: 2021 }, { row: "d", year: 2021 }]);
  });
});
