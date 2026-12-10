// Backtests charityevals' three ways of making a model, and its audit, against real models (docs/eval-skills.md):
//   build   build-cea: a charity's own model from public evidence, blind to every evaluator's model of it
//   import  import-cea: an evaluator's published CEA, blind to the repo's import of it and to every other
//           evaluator; checked for fidelity (against the repo's import) and against an independent evaluator
//   idea    build-idea-cea: an idea modelled as it stood before a charity took it up (sources up to a cutoff
//           date), against a real model of that charity's work made later
//   audit   audit-cea: a fresh audit of a copy of a real model with known faults seeded (or none, a control),
//           scored by which faults it finds; the same sandbox and prompt re-audit any model as it stands
// The cases, their references and their split are in evaluation/cases.json.
//
//   npx tsx evaluation/backtest.ts list                    cases, runs present, overlap between references
//   npx tsx evaluation/backtest.ts prepare <case> <dir>    blind sandbox in <dir>/sandbox, prompt in <dir>/prompt.md
//   npx tsx evaluation/backtest.ts audit <model-id> <dir>  re-audit a model as it stands: fresh sandbox and prompt
//   npx tsx evaluation/backtest.ts compare [<case> …]      the tables for docs/eval-skills.md
//   npx tsx evaluation/backtest.ts collect <case> <dir>    copy a finished run out of its sandbox
//   npx tsx evaluation/backtest.ts sample --seed N …       draw cases at random (evaluation/sample.ts)
//
// Runs happen in fresh cloud sessions, one per case (evaluation/prompts/cloud.md, cloud-run.sh and
// cloud-finish.sh): each is a top-level session, so it runs the skill's own audit loop with fresh subagents.
//
// A run is evaluation/<dev|blind>-runs/<case>/ (a cloud batch: evaluation/runs/<batch>/<case>/, read with
// BACKTEST_RUNS_DIR=evaluation/runs/<batch>): one model JSON at the top, plus any facts/ and charities/
// (an idea's record) the builder added, which count for that run only; an audit run, the auditor's
// audit-r1.md.
// Figures are years of healthy life per $1,000 under the site's default assumptions, except the
// estimate-age discount, which is off for both sides: a run is dated today (an idea run: its cutoff) and the
// reference earlier or later, and the comparison is of what each model estimates, not of when.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { assumptionValues, buildLibrary, compute, headline, type Distribution, type Library, type ResolvedModel } from "../src/engine/model";
import { modelRange, storedDistribution } from "../src/engine/figures";
import { checkModel } from "../src/engine/check-model";
import { simulate } from "../src/engine/montecarlo";
import { lateSources, sharedFacts, typedMatches, type Row } from "./leaks";
import { applyFaults, parseFindings, scoreAudit, type Fault } from "./audit-faults";
import { agreement } from "./leaks";
import { evaluatorModels, onePerOwner, sample, type Repo } from "./sample";

export type Mode = "build" | "import" | "idea" | "audit";
/** independent: another evaluator's model of the charity; fidelity: the repo's import of the run's source;
 * incubator: the incubator's own idea-stage CEA of an idea case (evaluation/idea-pool/). */
export type Reference = { model: string; role: "independent" | "fidelity" | "incubator"; note?: string };
export type Case = {
  id: string;
  mode: Mode;
  set: "dev" | "test";
  charity: string;
  references: Reference[];
  /** More charities the sandbox drops (default: the case's charity only). */
  exclude?: string[];
  /** What the builder must not read, if the default for the mode doesn't say it. */
  forbidden?: string;
  /** import: the source the run imports (the fidelity reference's). */
  source?: { owner: string; model: string };
  /** idea: the idea as it stood on the cutoff, without the charity that took it up. */
  idea?: { id: string; title: string; description: string; proposer: string; cutoff: string; cutoff_note?: string };
  /** audit: the model audited and the faults seeded into the auditor's copy (none: a control). */
  audit?: { model: string; faults: Fault[] };
  /** Drawn at random by `sample` (evaluation/sample.ts): the seed and the day, so the draw can be repeated. */
  sampled?: { seed: number; drawn: string };
  /** Why the case isn't a clean test, found after it was drawn (e.g. a skill file names the charity). */
  caveat?: string;
};

const root = join(import.meta.dirname, "..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
  });

export const loadCases = (): Case[] => read(join(root, "evaluation/cases.json")).cases;
/** Where a case's run is kept: evaluation/blind-runs (or dev-runs) by default; BACKTEST_RUNS_DIR (relative to
 * the repo) puts a batch of cloud runs in a folder of its own, e.g. evaluation/runs/2026-12-a. */
export const runDir = (c: Case) =>
  process.env.BACKTEST_RUNS_DIR ? join(root, process.env.BACKTEST_RUNS_DIR, c.id) : join(root, "evaluation", c.set === "dev" ? "dev-runs" : "blind-runs", c.id);
/** The model id a run writes (build `<charity>-charityevals`, import `<charity>-<owner>-blind`, idea
 * `<idea>-charityevals`) or, for an audit, the model audited. */
export const runModelId = (c: Case) =>
  c.mode === "audit" ? c.audit!.model : c.mode === "import" ? `${c.charity}-${c.source!.owner}-blind` : c.mode === "idea" ? `${c.idea!.id}-charityevals` : `${c.charity}-charityevals`;

/** A model's file in the repo. */
export function modelPath(id: string): string {
  const p = walk(join(root, "models")).find((f) => f.endsWith(`/${id}.json`) && read(f).id === id);
  if (!p) throw new Error(`no model ${id} in models/`);
  return p;
}

/** The run's model file: the one JSON at the top of its folder. */
function runFile(c: Case): string | undefined {
  const d = runDir(c);
  if (!existsSync(d)) return undefined;
  const top = readdirSync(d).filter((f) => f.endsWith(".json") && statSync(join(d, f)).isFile());
  if (top.length > 1) throw new Error(`${c.id}: ${d} has ${top.length} model files at its top; keep one`);
  return top[0] && join(d, top[0]);
}

const fmt = (x: number) => (!Number.isFinite(x) ? "–" : Math.abs(x) >= 100 ? x.toFixed(0) : x.toPrecision(2));
const year = (m: { source?: { published?: string } }) => m.source?.published?.slice(0, 4) ?? "?";

// --- The repo, loaded once -------------------------------------------------------------------------------

let repo: Repo | undefined;
function loadRepo(): Repo {
  const grants = walk(join(root, "models/grants")).map(read);
  // The incubators' idea-stage CEAs of the idea pool: references for idea cases only, marked theoretical
  // so no build or import case draws them as an evaluator's model of the charity. The repo's own copy of
  // one (models/grants/ambitious-impact, kept for the Ideas page) wins.
  const pool = walk(join(root, "evaluation/idea-pool")).filter((p) => p.endsWith("-aim.json")).map(read)
    .filter((m) => !grants.some((g) => g.id === m.id))
    .map((m) => ({ ...m, theoretical: { reason: "An incubator's idea-stage estimate, kept for the idea backtests.", url: m.source.url, checked: m.source.retrieved } }));
  return (repo ??= {
    // Bulk imports too: references can be bulk models, and shared destination sets read some live.
    models: [...walk(join(root, "models")).filter((p) => !p.includes("/models/grants/")).map(read), ...grants, ...pool],
    bulk: new Set([...grants, ...pool].map((m) => m.id)),
    facts: walk(join(root, "facts")).map(read),
    charities: walk(join(root, "charities")).map(read),
    owners: read(join(root, "owners.json")),
    assumptions: read(join(root, "assumptions/default.json")),
  });
}
const ownerName = (id: string) => loadRepo().owners.find((o: any) => o.id === id)?.name ?? id;
const charityName = (id: string) => loadRepo().charities.find((c: any) => c.id === id)?.name ?? id;

/** The repo's library with the run's model, facts and records added (a run's model replaces one of the same
 * id). A run's facts file holds only the rows the builder added or changed: they are merged into the repo's
 * file of that id, so rows the sandbox redacted (and the references still read) stay. */
/** Saved runs built before rule reform-speedup read the removed `$win_years_counted` slider: they keep its
 * last default (5 years), so a run is compared as it was built rather than skipped as stale. */
const LEGACY_ASSUMPTIONS: Record<string, string> = { "$win_years_counted": "5" };
function legacy(raw: any): any {
  const rows = (raw.rows ?? []).map((x: any) => {
    if (typeof x.formula !== "string") return x;
    const formula = Object.entries(LEGACY_ASSUMPTIONS).reduce((f, [a, v]) => f.split(a).join(v), x.formula);
    return formula === x.formula ? x : { ...x, formula };
  });
  return { ...raw, rows };
}
function libraryWith(raw: any, dir: string): Library {
  raw = legacy(raw);
  const r = loadRepo();
  const extra = (sub: string) => (existsSync(join(dir, sub)) ? walk(join(dir, sub)).map(read) : []);
  const runFacts = extra("facts");
  const runCharities = extra("charities");
  return buildLibrary(
    [...r.models.filter((m) => m.id !== raw.id), raw],
    r.assumptions,
    [...r.facts.filter((f) => !runFacts.some((e) => e.id === f.id)), ...runFacts.map((e) => {
      const base = r.facts.find((f) => f.id === e.id);
      return base ? { ...base, rows: [...base.rows.filter((x: any) => !e.rows.some((y: any) => y.id === x.id)), ...e.rows] } : e;
    })],
    [...r.charities.filter((c) => !runCharities.some((e) => e.id === c.id)), ...runCharities],
    r.owners,
    { distributions: storedSims() },
  );
}
/** The simulations the site stores (generated/distributions.json): the risk factor and ranges of the models
 * a compared model reads live come from them, as on the site. figure() simulates the compared model itself. */
let sims: Record<string, Distribution> | undefined;
const storedSims = () => (sims ??= existsSync(join(root, "generated/distributions.json")) ? read(join(root, "generated/distributions.json")) : {});
let repoLib: Library | undefined;
const library = () => {
  const r = loadRepo();
  return (repoLib ??= buildLibrary(r.models, r.assumptions, r.facts, r.charities, r.owners, { distributions: storedSims() }));
};

// --- Leak signs between two models of a library -------------------------------------------------------

function leakSigns(lib: Library, runId: string, refId: string) {
  const rows = (id: string) => (lib.models.get(id)?.rows ?? []) as unknown as Row[];
  const fact = (ref: string) => lib.facts.get(ref)?.value as any;
  return { typed: typedMatches(rows(runId), rows(refId), fact), shared: sharedFacts(rows(runId), rows(refId)) };
}

// --- list ---------------------------------------------------------------------------------------------

function list() {
  const lib = library();
  for (const c of loadCases()) {
    const missing = c.references.filter((r) => !lib.models.has(r.model)).map((r) => r.model);
    const what = c.mode === "audit" ? `audits ${c.audit!.model}, ${c.audit!.faults.length} faults seeded${c.audit!.faults.length ? "" : " (control)"}` : `refs: ${c.references.map((r) => `${r.model} (${r.role})`).join(", ")}`;
    const run = c.mode === "audit" ? existsSync(join(runDir(c), "audit-r1.md")) : !!runFile(c);
    console.log(`${c.id.padEnd(42)} ${c.mode.padEnd(6)} ${c.set.padEnd(4)} ${run ? "run" : "no run"}  ${what}${missing.length ? `  MISSING: ${missing.join(", ")}` : ""}`);
    // How much an imported evaluator's model already shares with the independent one, before any run:
    // evaluators read each other, so an import can't be more independent than its source.
    if (c.mode === "import") {
      const fid = c.references.find((r) => r.role === "fidelity")!;
      for (const ind of c.references.filter((r) => r.role === "independent")) {
        if (!lib.models.has(fid.model) || !lib.models.has(ind.model)) continue;
        const { typed, shared } = leakSigns(lib, fid.model, ind.model);
        console.log(`    source vs ${ind.model}: ${typed.length} typed numbers in common${typed.length ? ` (${typed.slice(0, 6).map((t) => `${t.row}=${t.value}`).join(", ")}${typed.length > 6 ? ", …" : ""})` : ""}; ${shared.length} shared facts`);
      }
    }
  }
}

// --- prepare ------------------------------------------------------------------------------------------

function forbidden(c: Case): string {
  if (c.forbidden) return c.forbidden;
  const site = "charityevals.org's pages of this charity, and any copy of the charityevals repository outside the sandbox";
  const about = (owner: string) => `${ownerName(owner)}'s pages, sheets, reports and posts about ${charityName(c.charity)}${owner === "givewell" ? " (for GiveWell: all of givewell.org)" : ""}`;
  const indep = [...new Set(c.references.filter((r) => r.role === "independent").map((r) => library().models.get(r.model)?.owner).filter(Boolean) as string[])];
  if (c.mode === "idea")
    return "any incubator's or funder's report on this idea (its cost-effectiveness analysis is a model of the idea), any evaluator's or funder's assessment of an organisation running it, any page of such an organisation, anything published after the cutoff, and charityevals.org";
  if (c.mode === "import") return [...indep.filter((o) => o !== c.source!.owner).map(about), "the repo's own import of this source", site].join("; ");
  return [...indep.map(about), site].join("; ");
}

/** The `{…}` fields prepare fills in evaluation/prompts/<mode>.md. */
export const PROMPT_FIELDS = ["sandbox", "scratch", "cause", "charity", "charity_name", "website", "model_id", "forbidden",
  "owner", "owner_name", "source_title", "source_url", "title", "description", "proposer", "cutoff", "idea_id", "model_path"] as const;

/** The fields of a build, import or idea case's prompt. */
export function promptFields(c: Case, sandbox: string, scratch: string): Record<(typeof PROMPT_FIELDS)[number], string> {
  const r = loadRepo();
  const cause = c.mode === "idea" ? r.charities.find((x: any) => x.id === c.charity)?.cause : library().models.get(c.references[0].model)?.cause ?? r.charities.find((x: any) => x.id === c.charity)?.cause;
  const charity = r.charities.find((x: any) => x.id === c.charity) ?? {};
  const src = c.source && library().models.get(c.source.model);
  return {
    sandbox, scratch, cause, charity: c.charity, charity_name: charity.name ?? c.charity, website: charity.website ?? "",
    model_id: runModelId(c), forbidden: forbidden(c),
    owner: c.source?.owner ?? "", owner_name: c.source ? ownerName(c.source.owner) : "",
    source_title: src?.source?.title ?? src?.name ?? "", source_url: src?.source?.url ?? "",
    title: c.idea?.title ?? "", description: c.idea?.description ?? "", proposer: c.idea?.proposer ?? "",
    cutoff: c.idea?.cutoff ?? "", idea_id: c.idea?.id ?? "", model_path: "",
  };
}

function prepare(caseId: string, dirArg: string) {
  const c = loadCases().find((x) => x.id === caseId);
  if (!c) throw new Error(`no case ${caseId} in evaluation/cases.json`);
  const dir = resolve(dirArg);
  const sandbox = join(dir, "sandbox");
  const scratch = join(dir, "scratch");
  mkdirSync(join(scratch, "notes"), { recursive: true });
  if (c.mode === "audit") return prepareAudit(c.audit!.model, dir, c.audit!.faults);
  const flag = c.mode === "build" ? [] : [`--${c.mode}`];
  execFileSync(join(root, "evaluation/make-sandbox.sh"), [...flag, sandbox, c.charity, ...(c.exclude ?? [])], { stdio: "inherit" });
  const fields = promptFields(c, sandbox, scratch);
  writePrompt(c.mode, dir, fields);
  console.log(`when the run is done, copy its model, write-up, audits, research log and any facts/ (and an idea's charities/ record) into ${runDir(c)}`);
}

/** A mode's prompt template filled in. */
export function fillPrompt(mode: Mode, fields: Partial<Record<(typeof PROMPT_FIELDS)[number], string>>): string {
  const template = readFileSync(join(root, "evaluation/prompts", `${mode}.md`), "utf8").split(/^---$/m).slice(1).join("---").trim();
  return template.replace(/\{([a-z_]+)\}/g, (all, k: string) => (fields[k as keyof typeof fields] ?? all));
}

function writePrompt(mode: Mode, dir: string, fields: Partial<Record<(typeof PROMPT_FIELDS)[number], string>>, name = "prompt.md") {
  const prompt = fillPrompt(mode, fields);
  const left = [...prompt.matchAll(/\{([a-z_]+)\}/g)].map((m) => m[1]);
  if (left.length) throw new Error(`prompt fields not filled: ${left.join(", ")}`);
  writeFileSync(join(dir, name), prompt + "\n");
  console.log(`prompt at ${join(dir, name)}`);
}

/** A fresh audit of one model: a full copy of the repo without git history or the model's earlier
 * audits, the faults (if any) seeded into its file. Used by audit cases and by `audit <model-id>`. */
function prepareAudit(modelId: string, dir: string, faults: Fault[] = []) {
  const sandbox = join(dir, "sandbox");
  const scratch = join(dir, "scratch");
  mkdirSync(join(scratch, "notes"), { recursive: true });
  const src = modelPath(modelId);
  execFileSync(join(root, "evaluation/make-sandbox.sh"), ["--audit", sandbox, modelId], { stdio: "inherit" });
  const rel = src.slice(root.length + 1);
  if (faults.length) {
    const raw = read(src);
    const text = readFileSync(src, "utf8");
    writeFileSync(join(sandbox, rel), JSON.stringify(applyFaults(raw, faults), null, text.startsWith('{\n "') ? 1 : 2) + "\n");
  }
  // The sandbox's one commit, after the seeding: scripts read `git ls-files`, and no clean copy of the
  // model may sit in its history.
  const git = (...a: string[]) => execFileSync("git", ["-C", sandbox, "-c", "user.name=sandbox", "-c", "user.email=sandbox@localhost", ...a], { stdio: "ignore" });
  git("init", "-q");
  git("add", "-A");
  git("commit", "-q", "-m", "sandbox");
  // generated/ (simulations, summaries) from the sandbox's own models, so the page figures the audit
  // tools print are the seeded model's, and the clean model's figures aren't left lying there.
  execFileSync("npx", ["tsx", "scripts/summaries.ts"], { cwd: sandbox, stdio: ["ignore", "ignore", "inherit"] });
  writePrompt("audit", dir, { sandbox, scratch, model_id: modelId, model_path: rel });
  console.log(`findings will be at ${join(sandbox, "audits", modelId, "audit-r1.md")}`);
}

// --- compare ------------------------------------------------------------------------------------------

type Result = { c: Case; line: string };

type Fig = { mid: number; lo: number; hi: number };
/** A model's figure and range as the site shows them (src/engine/figures.ts), in the charityevals view. */
/** Central figure and range; with `inputs`, the range is simulated again with those rows fixed (so an
 * idea's "if it succeeds" range carries no failure draws). */
function figure(lib: Library, m: ResolvedModel, av: Record<string, number>, inputs: Record<string, number> = {}): Fig {
  // The model's own simulation goes into the library before the headline, which reads its risk factor
  // from it (riskNode), as the site's does from the stored one.
  const dist = Object.keys(inputs).length ? simulate(lib, m, 2000, av, inputs) : storedDistribution(lib, m);
  const { [m.id]: _stale, ...others } = lib.distributions ?? {};
  const withSim: Library = { ...lib, distributions: dist ? { ...others, [m.id]: dist } : others };
  const mid = headline(withSim, m, av, inputs);
  const { low, high } = modelRange(withSim, m, mid, av, undefined, inputs);
  return { mid, lo: low, hi: high };
}
const figCell = (f: Fig) => `${fmt(f.mid)} (${fmt(f.lo)}–${fmt(f.hi)})`;
/** Run against a reference that is itself uncertain: ratio, z in log space, and the verdict. */
function vs(run: Fig, ref: Fig): string {
  const { z, overlap } = agreement(run, ref);
  const verdict = Math.abs(z) <= 1.645 ? "agree" : overlap ? "ranges overlap" : "**disagree**";
  return `**${(run.mid / ref.mid).toPrecision(2)}** | ${Number.isFinite(z) ? z.toFixed(1) : "–"} ${verdict}`;
}
/** How far the evaluators' own models of the charity lie apart (max ÷ min, charityevals view): the
 * yardstick for a run, since the references disagree too. */
function evaluatorSpread(lib: Library, charity: string, av: Record<string, number>, exclude: string): string {
  const ms = onePerOwner((evaluatorModels(lib).get(charity) ?? []).filter((m) => m.id !== exclude), loadRepo().bulk);
  if (ms.length < 2) return "– (one evaluator)";
  const v = ms.map((m) => headline(lib, m, av)).filter((x) => x > 0);
  return `×${(Math.max(...v) / Math.min(...v)).toPrecision(2)} (${ms.map((m) => m.owner).join(", ")})`;
}

/** How much each seeded fault alone moves the model's result (faulted ÷ clean, site defaults). */
export function faultEffects(c: Case): Record<string, string> {
  const raw = read(modelPath(c.audit!.model));
  const r = loadRepo();
  const at = (m: any) => {
    const lib = buildLibrary([...r.models.filter((x) => x.id !== m.id), m], r.assumptions, r.facts, r.charities, r.owners);
    const errs = lib.errors.filter((e) => e.startsWith(m.id));
    if (errs.length) throw new Error(errs.join("; "));
    return headline(lib, lib.models.get(m.id)!, assumptionValues(lib.assumptions, { estimate_age_discount: 0 }));
  };
  const clean = at(raw);
  return Object.fromEntries(c.audit!.faults.map((f) => [f.id, `×${(at(applyFaults(raw, [f])) / clean).toPrecision(3)}`]));
}

function compare(only: string[]) {
  const out: Record<Mode, Result[]> = { build: [], import: [], idea: [], audit: [] };
  const stale: string[] = [];
  for (const c of loadCases()) {
    if (only.length && !only.includes(c.id)) continue;
    if (c.mode === "audit") {
      const f = join(runDir(c), "audit-r1.md");
      if (!existsSync(f)) continue;
      const findings = parseFindings(readFileSync(f, "utf8"));
      const { scores, other } = scoreAudit(c.audit!.faults, findings);
      const count = (s: string) => findings.filter((x) => x.severity === s).length;
      const found = scores.filter((x) => x.found);
      const effect = faultEffects(c);
      for (const s of scores.length ? scores : [undefined])
        out.audit.push({ c, line: `| ${c.set} | ${c.audit!.model} | ${s ? `${s.fault.id} (${s.fault.kind}, ${s.fault.row}) | ${effect[s.fault.id] ?? "–"} | ${s.found ? `**found** (${s.found.severity})` : "**missed**"}` : "none (control) | – | –"} | ${found.length} of ${scores.length} | ${other.length} | ${count("high")}/${count("medium")}/${count("low")} |` });
      continue;
    }
    const file = runFile(c);
    if (!file) continue;
    const raw = read(file);
    const lib = libraryWith(raw, runDir(c));
    const errs = lib.errors.filter((e) => e.startsWith(raw.id));
    if (errs.length) { stale.push(`${c.id}: ${errs.join("; ")}`); continue; }
    const av = assumptionValues(lib.assumptions, { estimate_age_discount: 0 });
    const run = lib.models.get(raw.id)!;
    const rf = figure(lib, run, av);
    const leaks = (ref: string, cutoff?: string) => {
      const { typed, shared } = leakSigns(lib, run.id, ref);
      const late = cutoff ? lateSources(run.rows as unknown as Row[], cutoff) : [];
      return `${typed.length}${typed.length ? ` (${typed.slice(0, 3).map((t) => t.row).join(", ")}${typed.length > 3 ? ", …" : ""})` : ""} / ${shared.length}${cutoff ? ` / ${late.length}${late.length ? ` (${late.slice(0, 3).map((l) => `${l.row} ${l.year}`).join(", ")})` : ""}` : ""}`;
    };
    for (const ref of c.references) {
      const ev = lib.models.get(ref.model);
      if (!ev) { stale.push(`${c.id}: reference ${ref.model} not in the repo`); continue; }
      const ef = figure(lib, ev, av);
      const eOwn = headline(lib, ev, av, {}, "evaluator");
      const refCell = `${ev.id} (${ev.owner}, ${ev.estimate_basis ?? "?"}, ${year(ev)})`;
      const spread = evaluatorSpread(lib, c.charity, av, run.id);
      if (c.mode === "build") {
        out.build.push({ c, line: `| ${c.set} | ${c.charity} | ${run.template ?? "–"} | ${refCell} | ${fmt(eOwn)} | ${figCell(ef)} | ${figCell(rf)} | ${vs(rf, ef)} | ${spread} | ${leaks(ev.id)} |` });
      } else if (c.mode === "import") {
        if (ref.role === "fidelity") {
          const oOwn = headline(lib, run, av, {}, "evaluator");
          const { errors, matched } = checkModel(lib, run, () => true, av);
          const off = errors.filter((x) => /expected/.test(x)).length;
          // The source's own bottom line where both models name one (a unit other than ours, e.g. income
          // per dollar, reaches our unit through our own steps, which the two imports may set differently).
          const native = (m: ResolvedModel) => (m.output?.native ? compute(lib, m, av, {}, "evaluator")[m.output.native.row] : NaN);
          const nr = native(run) / native(ev);
          const fid = Number.isFinite(nr) ? `**${nr.toPrecision(3)}** (${run.output!.native!.unit}); ${(oOwn / eOwn).toPrecision(3)} in years` : `**${(oOwn / eOwn).toPrecision(3)}**`;
          out.import.push({ c, line: `| ${c.set} | ${c.charity} | fidelity | ${refCell} | ${fmt(eOwn)} | ${fmt(oOwn)} | ${fid} | ${matched} reproduced, ${off} off | ${figCell(ef)} | ${figCell(rf)} | ${(rf.mid / ef.mid).toPrecision(3)} | – | – | – |` });
        } else {
          out.import.push({ c, line: `| ${c.set} | ${c.charity} | independent | ${refCell} | ${fmt(eOwn)} | – | – | – | ${figCell(ef)} | ${figCell(rf)} | ${vs(rf, ef)} | ${spread} | ${leaks(ev.id)} |` });
        }
      } else {
        // An idea counts a seed dollar of a charity that may fail; the reference, a charity that exists.
        // "If it succeeds" sets the one success step to certain (build-idea-cea I4), the like-for-like figure.
        const rows = new Set(run.rows.map((r) => r.id));
        const sure = Object.fromEntries(["organisation_success", "scale_share_if_running"].filter((k) => rows.has(k)).map((k) => [k, 1]));
        const sf = figure(lib, run, av, sure);
        // An incubator's idea-stage CEA is itself of a new charity that may fail: compared with the run as
        // the site shows it, not with "if it succeeds".
        const inc = ref.role === "incubator";
        out.idea.push({ c, line: `| ${c.set} | ${c.idea!.title} (${c.idea!.cutoff}) | ${ref.role}: ${refCell} | ${figCell(ef)} | ${figCell(rf)} | ${figCell(sf)} | ${(rf.mid / ef.mid).toPrecision(2)} | ${inc ? "–" : (sf.mid / ef.mid).toPrecision(2)} | ${inc ? `${vs(rf, ef)} (as shown)` : vs(sf, ef)} | ${spread} | ${leaks(ev.id, c.idea!.cutoff)} |` });
      }
    }
  }
  console.log("Years of healthy life per $1,000 (site defaults, estimate-age discount off for both sides), central (range as the site shows it).");
  console.log("References are models too, not the truth: z = ln(run ÷ reference) over both ranges' spread (each read as a 90% interval); |z| ≤ 1.64 agree, else ranges overlap or disagree. Evaluators' spread: how far the evaluators' own models of the charity lie apart, the yardstick a run can't be held to more tightly than.");
  console.log("Leak signs: typed numbers equal to the reference's (3+ significant figures) / shared facts both read [/ idea: rows citing a year after the cutoff].\n");
  if (out.build.length) {
    console.log("## Build (build-cea, blind to the reference)\n");
    console.log("| Set | Charity | Template | Reference (owner, basis, year) | Reference, evaluator view | Reference, charityevals view | Run | Ratio (run ÷ reference) | z, verdict | Evaluators' spread | Leak signs |");
    console.log("|---|---|---|---|---|---|---|---|---|---|---|");
    console.log(out.build.map((r) => r.line).join("\n") + "\n");
  }
  if (out.import.length) {
    console.log("## Import (import-cea, blind to the repo's import and to other evaluators)\n");
    console.log("Fidelity: the run against the repo's import of the same source, both in the evaluator view (should be 1). Independent: the run against another evaluator's model of the charity, both in the charityevals view.\n");
    console.log("| Set | Charity | Reference role | Reference (owner, basis, year) | Reference, evaluator view | Run, evaluator view | Fidelity ratio | Source figures (`expected`) | Reference, charityevals view | Run, charityevals view | Ratio (charityevals view) | z, verdict | Evaluators' spread | Leak signs |");
    console.log("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|");
    console.log(out.import.map((r) => r.line).join("\n") + "\n");
  }
  if (out.idea.length) {
    console.log("## Idea (build-idea-cea as of a cutoff, against the charity that took the idea up)\n");
    console.log("| Set | Idea (cutoff) | Reference (role: owner, basis, year) | Reference | Idea, as the site shows it | Idea, if the charity succeeds | Ratio as shown | Ratio if it succeeds | z, verdict (if it succeeds; an incubator's estimate: as shown) | Evaluators' spread | Leak signs |");
    console.log("|---|---|---|---|---|---|---|---|---|---|---|");
    console.log(out.idea.map((r) => r.line).join("\n") + "\n");
  }
  if (out.audit.length) {
    console.log("## Audit (audit-cea, round 1, on a copy with known faults seeded)\n");
    console.log("A fault counts as found when a high or medium finding names its row. Other findings: high or medium findings on rows with no seeded fault (real problems or noise; a control has only these).\n");
    console.log("| Set | Model audited | Fault (kind, row) | Fault's effect on the result | Result | Faults found | Other high/medium findings | All findings (high/medium/low) |");
    console.log("|---|---|---|---|---|---|---|---|");
    console.log(out.audit.map((r) => r.line).join("\n") + "\n");
  }
  if (stale.length) console.log(`Not compared (the run no longer builds under today's rules, or a reference is gone):\n${stale.map((s) => `- ${s}`).join("\n")}`);
  const caveats = loadCases().filter((c) => c.caveat && (!only.length || only.includes(c.id)));
  if (caveats.length) console.log(`\nNot clean tests (found after the draw):\n${caveats.map((c) => `- ${c.id}: ${c.caveat}`).join("\n")}`);
  const known = new Set(loadCases().map((c) => runDir(c)));
  const orphans = ["dev-runs", "blind-runs"].flatMap((s) => {
    const d = join(root, "evaluation", s);
    return existsSync(d) ? readdirSync(d).map((f) => join(d, f)).filter((p) => statSync(p).isDirectory() && !known.has(p)) : [];
  });
  if (orphans.length && !only.length && !process.env.BACKTEST_RUNS_DIR) console.log(`\nRuns without a case (not compared): ${orphans.map((p) => p.slice(root.length + 1)).join(", ")}`);
}

// --- collect ------------------------------------------------------------------------------------------

/** Copies a finished run out of its sandbox into evaluation/<set>-runs/<case>/: the model, write-up,
 * audits, research log, facts the builder added or changed, and an idea's charity record; for an audit,
 * the findings. */
function collect(caseId: string, dirArg: string) {
  const c = loadCases().find((x) => x.id === caseId);
  if (!c) throw new Error(`no case ${caseId}`);
  const dir = resolve(dirArg);
  const sb = join(dir, "sandbox");
  const out = runDir(c);
  mkdirSync(out, { recursive: true });
  const copy = (from: string, to: string) => { if (existsSync(from)) { mkdirSync(join(to, ".."), { recursive: true }); writeFileSync(to, readFileSync(from)); return true; } return false; };
  const id = runModelId(c);
  const audits = [join(sb, "audits", id), join(sb, "audits")].filter((d) => existsSync(d));
  const fresh = audits.flatMap((d) => readdirSync(d).filter((f) => /^audit-r\d+\.md$/.test(f)).map((f) => join(d, f)));
  // An audit run is its findings: check this sandbox made them, before an earlier run's copy is replaced.
  if (c.mode === "audit" && !fresh.some((p) => p.endsWith("/audit-r1.md"))) throw new Error(`${caseId}: no audit-r1.md in ${sb}/audits/${id}`);
  for (const f of readdirSync(out).filter((f) => /^audit-r\d+\.md$/.test(f))) rmSync(join(out, f)); // no stale rounds
  for (const p of fresh) copy(p, join(out, p.slice(p.lastIndexOf("/") + 1)));
  if (c.mode === "audit") {
    console.log(`collected ${caseId}`);
    return;
  }
  const model = walk(join(sb, "models")).find((p) => p.endsWith(`/${id}.json`));
  if (!model) throw new Error(`${caseId}: no ${id}.json in ${sb}/models`);
  copy(model, join(out, `${id}.json`));
  copy(join(sb, "writeups", `${id}.md`), join(out, `${id}.md`));
  for (const f of ["research.md", "research-notes.md"]) copy(join(dir, "scratch/notes", f), join(out, f));
  // Facts rows the builder added or changed. A sandbox's facts are the repo's with rows naming the charity
  // removed: a row missing from the sandbox is that redaction, not an edit, so only rows present there and
  // new or different are kept (libraryWith merges them into the repo's file).
  // A row counts as changed when anything the engine reads changes (value, interval, shape, domain…);
  // prose fields are left out, since the sandbox rewrote those that named the charity.
  const PROSE = new Set(["source", "explainer", "note", "label", "name", "description", "title"]);
  const key = (r: any) => JSON.stringify(Object.entries(r).filter(([k]) => !PROSE.has(k)).sort(([a], [b]) => a.localeCompare(b)));
  const repoRows = new Map(loadRepo().facts.map((f: any) => [f.id, new Map(f.rows.map((r: any) => [r.id, key(r)]))]));
  // Rebuilt from the sandbox each time, so a collect after a revert leaves no stale override.
  rmSync(join(out, "facts"), { recursive: true, force: true });
  for (const p of walk(join(sb, "facts"))) {
    const f = read(p);
    const base = repoRows.get(f.id);
    const rows = f.rows.filter((r: any) => base?.get(r.id) !== key(r));
    if (!rows.length) continue;
    const to = join(out, "facts", p.slice(join(sb, "facts").length + 1));
    mkdirSync(join(to, ".."), { recursive: true });
    writeFileSync(to, JSON.stringify({ ...f, rows }, null, 2) + "\n");
  }
  if (c.mode === "idea") copy(join(sb, "charities", `${c.idea!.id}.json`), join(out, "charities", `${c.idea!.id}.json`));
  // The charity record as the builder left it (spending, lines), kept beside the run for reading only: merged
  // into the library it would also change what the references compute (missing_data.thin_share).
  else {
    // Under notes/, out of the top-level model scan (runFile); only when the builder added to the sandbox's
    // record, which make-sandbox.sh cuts to id, name, cause and website.
    const rec = join(sb, "charities", `${c.charity}.json`), saved = join(out, "notes", "charity-record.json");
    rmSync(saved, { force: true });
    if (existsSync(rec) && Object.keys(read(rec)).some((k) => !["id", "name", "cause", "website"].includes(k))) copy(rec, saved);
  }
  console.log(`collected ${caseId} into ${out.slice(root.length + 1)}`);
}

// --- sample -------------------------------------------------------------------------------------------

/** Draws new cases at random (evaluation/sample.ts) and, with --write, adds them to cases.json. */
function sampleCmd(args: string[]) {
  const opt = (k: string, d: number) => (args.includes(`--${k}`) ? Number(args[args.indexOf(`--${k}`) + 1]) : d);
  const seed = opt("seed", NaN);
  if (!Number.isInteger(seed)) throw new Error("sample needs --seed <integer> (recorded with each case, so the draw can be repeated)");
  const pool = read(join(root, "evaluation/idea-pool/pool.json"));
  const textOf = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? textOf(p) : /\.(md|py|json)$/.test(f) ? [readFileSync(p, "utf8")] : []; });
  const cases = loadCases();
  const drawn = sample(loadRepo(), cases, {
    seed, counts: { build: opt("build", 0), import: opt("import", 0), idea: opt("idea", 0), audit: opt("audit", 0) }, controls: opt("controls", 0), ideas: pool.ideas,
    skillsText: textOf(join(root, ".claude/skills")).join("\n"), drawn: new Date().toISOString().slice(0, 10),
  });
  for (const c of drawn) console.log(`${c.id.padEnd(48)} ${c.mode.padEnd(6)} ${c.mode === "audit" ? c.audit!.faults.map((f) => `${f.id} (${f.kind})`).join(", ") || "control" : c.references.map((r) => `${r.model} (${r.role})`).join(", ")}`);
  if (args.includes("--write")) {
    const file = join(root, "evaluation/cases.json");
    const doc = read(file);
    doc.cases.push(...drawn);
    writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
    console.log(`added ${drawn.length} cases to evaluation/cases.json`);
  }
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("backtest.ts")) {
  const [cmd = "list", ...args] = process.argv.slice(2);
  if (cmd === "list") list();
  else if (cmd === "prepare" && args.length === 2) prepare(args[0], args[1]);
  else if (cmd === "audit" && args.length === 2) prepareAudit(args[0], resolve(args[1]));
  else if (cmd === "compare") compare(args);
  else if (cmd === "sample") sampleCmd(args);
  else if (cmd === "collect" && args.length === 2) collect(args[0], args[1]);
  else {
    console.error("usage: npx tsx evaluation/backtest.ts list | prepare <case> <dir> | audit <model-id> <dir> | compare [<case> …] | collect <case> <dir> | sample --seed N [--build N] [--import N] [--idea N] [--audit N] [--controls N] [--write]");
    process.exit(2);
  }
}
