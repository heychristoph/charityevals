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
//
// A run is evaluation/<dev|blind>-runs/<case>/: one model JSON at the top, plus any facts/ and charities/
// (an idea's record) the builder added, which count for that run only; an audit run, the auditor's
// audit-r1.md.
// Figures are years of healthy life per $1,000 under the site's default assumptions, except the
// estimate-age discount, which is off for both sides: a run is dated today (an idea run: its cutoff) and the
// reference earlier or later, and the comparison is of what each model estimates, not of when.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { assumptionValues, buildLibrary, compute, headline, type Library } from "../src/engine/model";
import { modelRange, storedDistribution } from "../src/engine/figures";
import { checkModel } from "../src/engine/check-model";
import { lateSources, sharedFacts, typedMatches, type Row } from "./leaks";
import { applyFaults, parseFindings, scoreAudit, type Fault } from "./audit-faults";

export type Mode = "build" | "import" | "idea" | "audit";
export type Reference = { model: string; role: "independent" | "fidelity"; note?: string };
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
};

const root = join(import.meta.dirname, "..");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : f.endsWith(".json") ? [p] : [];
  });

export const loadCases = (): Case[] => read(join(root, "evaluation/cases.json")).cases;
export const runDir = (c: Case) => join(root, "evaluation", c.set === "dev" ? "dev-runs" : "blind-runs", c.id);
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

let repo: { models: any[]; facts: any[]; charities: any[]; owners: any[]; assumptions: unknown } | undefined;
function loadRepo() {
  return (repo ??= {
    // Bulk imports too: references can be bulk models, and shared destination sets read some live.
    models: walk(join(root, "models")).map(read),
    facts: walk(join(root, "facts")).map(read),
    charities: walk(join(root, "charities")).map(read),
    owners: read(join(root, "owners.json")),
    assumptions: read(join(root, "assumptions/default.json")),
  });
}
const ownerName = (id: string) => loadRepo().owners.find((o: any) => o.id === id)?.name ?? id;
const charityName = (id: string) => loadRepo().charities.find((c: any) => c.id === id)?.name ?? id;

/** The repo's library with the run's model, facts and records added (a run's model replaces one of the same id). */
function libraryWith(raw: any, dir: string): Library {
  const r = loadRepo();
  const extra = (sub: string) => (existsSync(join(dir, sub)) ? walk(join(dir, sub)).map(read) : []);
  const runFacts = extra("facts");
  const runCharities = extra("charities");
  return buildLibrary(
    [...r.models.filter((m) => m.id !== raw.id), raw],
    r.assumptions,
    [...r.facts.filter((f) => !runFacts.some((e) => e.id === f.id)), ...runFacts],
    [...r.charities.filter((c) => !runCharities.some((e) => e.id === c.id)), ...runCharities],
    r.owners,
  );
}
let repoLib: Library | undefined;
const library = () => {
  const r = loadRepo();
  return (repoLib ??= buildLibrary(r.models, r.assumptions, r.facts, r.charities, r.owners));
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
export const PROMPT_FIELDS = ["sandbox", "scratch", "cause", "charity", "charity_name", "website", "model_id", "forbidden", "exclude_models",
  "owner", "owner_name", "source_title", "source_url", "title", "description", "proposer", "cutoff", "idea_id", "model_path"] as const;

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
  const r = loadRepo();
  const cause = c.mode === "idea" ? r.charities.find((x: any) => x.id === c.charity)?.cause : library().models.get(c.references[0].model)?.cause ?? r.charities.find((x: any) => x.id === c.charity)?.cause;
  const charity = r.charities.find((x: any) => x.id === c.charity) ?? {};
  const src = c.source && library().models.get(c.source.model);
  const fields: Record<(typeof PROMPT_FIELDS)[number], string> = {
    sandbox, scratch, cause, charity: c.charity, charity_name: charity.name ?? c.charity, website: charity.website ?? "",
    model_id: runModelId(c), forbidden: forbidden(c), exclude_models: c.references.map((x) => x.model).join(","),
    owner: c.source?.owner ?? "", owner_name: c.source ? ownerName(c.source.owner) : "",
    source_title: src?.source?.title ?? src?.name ?? "", source_url: src?.source?.url ?? "",
    title: c.idea?.title ?? "", description: c.idea?.description ?? "", proposer: c.idea?.proposer ?? "",
    cutoff: c.idea?.cutoff ?? "", idea_id: c.idea?.id ?? "", model_path: "",
  };
  writePrompt(c.mode, dir, fields);
  console.log(`when the run is done, copy its model, write-up, audits, research log and any facts/ (and an idea's charities/ record) into ${runDir(c)}`);
}

function writePrompt(mode: Mode, dir: string, fields: Partial<Record<(typeof PROMPT_FIELDS)[number], string>>) {
  const template = readFileSync(join(root, "evaluation/prompts", `${mode}.md`), "utf8").split(/^---$/m).slice(1).join("---").trim();
  const prompt = template.replace(/\{([a-z_]+)\}/g, (all, k: string) => (fields[k as keyof typeof fields] ?? all));
  const left = [...prompt.matchAll(/\{([a-z_]+)\}/g)].map((m) => m[1]);
  if (left.length) throw new Error(`prompt fields not filled: ${left.join(", ")}`);
  writeFileSync(join(dir, "prompt.md"), prompt + "\n");
  console.log(`prompt at ${join(dir, "prompt.md")}`);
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
  // generated/ (simulations, summaries) from the sandbox's own models, so the page figures the audit
  // tools print are the seeded model's, and the clean model's figures aren't left lying there.
  execFileSync("npx", ["tsx", "scripts/summaries.ts"], { cwd: sandbox, stdio: ["ignore", "ignore", "inherit"] });
  writePrompt("audit", dir, { sandbox, scratch, model_id: modelId, model_path: rel });
  console.log(`findings will be at ${join(sandbox, "audits", modelId, "audit-r1.md")}`);
}

// --- compare ------------------------------------------------------------------------------------------

type Result = { c: Case; line: string };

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
    const o = headline(lib, run, av);
    // The range as the site would show it (src/engine/figures.ts), the same the audit tool reports.
    const dist = storedDistribution(lib, run);
    const { low: lo, high: hi } = modelRange(dist ? { ...lib, distributions: { [run.id]: dist } } : lib, run, o, av);
    const inside = (e: number) => (e >= lo && e <= hi ? "yes" : "**no**");
    const leaks = (ref: string, cutoff?: string) => {
      const { typed, shared } = leakSigns(lib, run.id, ref);
      const late = cutoff ? lateSources(run.rows as unknown as Row[], cutoff) : [];
      return `${typed.length}${typed.length ? ` (${typed.slice(0, 3).map((t) => t.row).join(", ")}${typed.length > 3 ? ", …" : ""})` : ""} / ${shared.length}${cutoff ? ` / ${late.length}${late.length ? ` (${late.slice(0, 3).map((l) => `${l.row} ${l.year}`).join(", ")})` : ""}` : ""}`;
    };
    for (const ref of c.references) {
      const ev = lib.models.get(ref.model);
      if (!ev) { stale.push(`${c.id}: reference ${ref.model} not in the repo`); continue; }
      const e = headline(lib, ev, av);
      const eOwn = headline(lib, ev, av, {}, "evaluator");
      const refCell = `${ev.id} (${ev.owner}, ${ev.estimate_basis ?? "?"}, ${year(ev)})`;
      if (c.mode === "build") {
        out.build.push({ c, line: `| ${c.set} | ${c.charity} | ${run.template ?? "–"} | ${refCell} | ${fmt(eOwn)} | ${fmt(e)} | ${fmt(o)} | ${fmt(lo)}–${fmt(hi)} | ${inside(e)} | **${(o / e).toPrecision(2)}** | ${leaks(ev.id)} |` });
      } else if (c.mode === "import") {
        if (ref.role === "fidelity") {
          const oOwn = headline(lib, run, av, {}, "evaluator");
          const { errors, matched } = checkModel(lib, run, () => true, av);
          const off = errors.filter((x) => /expected/.test(x)).length;
          out.import.push({ c, line: `| ${c.set} | ${c.charity} | fidelity | ${refCell} | ${fmt(eOwn)} | ${fmt(oOwn)} | **${(oOwn / eOwn).toPrecision(3)}** | ${matched} reproduced, ${off} off | ${fmt(e)} | ${fmt(o)} | ${(o / e).toPrecision(3)} | – |` });
        } else {
          out.import.push({ c, line: `| ${c.set} | ${c.charity} | independent | ${refCell} | ${fmt(eOwn)} | – | – | – | ${fmt(e)} | ${fmt(o)} (${fmt(lo)}–${fmt(hi)}, ref inside: ${inside(e)}) | **${(o / e).toPrecision(2)}** | ${leaks(ev.id)} |` });
        }
      } else {
        // An idea counts a seed dollar of a charity that may fail; the reference, a charity that exists.
        // "If it succeeds" sets the one success step to certain (build-idea-cea I4), the like-for-like figure.
        const rows = new Set(run.rows.map((r) => r.id));
        const sure = Object.fromEntries(["organisation_success", "scale_share_if_running"].filter((k) => rows.has(k)).map((k) => [k, 1]));
        const oSure = headline(lib, run, av, sure);
        out.idea.push({ c, line: `| ${c.set} | ${c.idea!.title} (${c.idea!.cutoff}) | ${refCell} | ${fmt(e)} | ${fmt(o)} (${fmt(lo)}–${fmt(hi)}) | ${fmt(oSure)} | ${inside(e)} | ${(o / e).toPrecision(2)} | **${(oSure / e).toPrecision(2)}** | ${leaks(ev.id, c.idea!.cutoff)} |` });
      }
    }
  }
  console.log("Years of healthy life per $1,000 (site defaults, estimate-age discount off for both sides).");
  console.log("Leak signs: typed numbers equal to the reference's (3+ significant figures) / shared facts both read [/ idea: rows citing a year after the cutoff].\n");
  if (out.build.length) {
    console.log("## Build (build-cea, blind to the reference)\n");
    console.log("| Set | Charity | Template | Reference (owner, basis, year) | Reference, evaluator view | Reference, charityevals view | Run | Run range | Reference inside | Ratio (run ÷ reference, same view) | Leak signs |");
    console.log("|---|---|---|---|---|---|---|---|---|---|---|");
    console.log(out.build.map((r) => r.line).join("\n") + "\n");
  }
  if (out.import.length) {
    console.log("## Import (import-cea, blind to the repo's import and to other evaluators)\n");
    console.log("Fidelity: the run against the repo's import of the same source, both in the evaluator view (should be 1). Independent: the run against another evaluator's model of the charity, both in the charityevals view.\n");
    console.log("| Set | Charity | Reference role | Reference (owner, basis, year) | Reference, evaluator view | Run, evaluator view | Fidelity ratio | Source figures (`expected`) | Reference, charityevals view | Run, charityevals view | Ratio (charityevals view) | Leak signs |");
    console.log("|---|---|---|---|---|---|---|---|---|---|---|---|");
    console.log(out.import.map((r) => r.line).join("\n") + "\n");
  }
  if (out.idea.length) {
    console.log("## Idea (build-idea-cea as of a cutoff, against the charity that took the idea up)\n");
    console.log("| Set | Idea (cutoff) | Reference (owner, basis, year) | Reference | Idea, as the site shows it (range) | Idea, if the charity succeeds | Reference inside range | Ratio as shown | Ratio if it succeeds | Leak signs |");
    console.log("|---|---|---|---|---|---|---|---|---|---|");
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
  const known = new Set(loadCases().map((c) => runDir(c)));
  const orphans = ["dev-runs", "blind-runs"].flatMap((s) => {
    const d = join(root, "evaluation", s);
    return existsSync(d) ? readdirSync(d).map((f) => join(d, f)).filter((p) => statSync(p).isDirectory() && !known.has(p)) : [];
  });
  if (orphans.length && !only.length) console.log(`\nRuns without a case (not compared): ${orphans.map((p) => p.slice(root.length + 1)).join(", ")}`);
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("backtest.ts")) {
  const [cmd = "list", ...args] = process.argv.slice(2);
  if (cmd === "list") list();
  else if (cmd === "prepare" && args.length === 2) prepare(args[0], args[1]);
  else if (cmd === "audit" && args.length === 2) prepareAudit(args[0], resolve(args[1]));
  else if (cmd === "compare") compare(args);
  else {
    console.error("usage: npx tsx evaluation/backtest.ts list | prepare <case> <dir> | audit <model-id> <dir> | compare [<case> …]");
    process.exit(2);
  }
}
