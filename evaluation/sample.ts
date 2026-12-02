// Random backtest cases (docs/eval-skills.md, "Sampling"): instead of hand-picking, draw cases at random
// from every model that has a reference, with a recorded seed, so the sample isn't chosen by how well we
// expect it to go.
//   build   charities with a published evaluator model (one reference per evaluator: its newest standalone
//           model, else its newest bulk one)
//   import  charities with a published evaluator model: one, at random, is the source; the other evaluators'
//           models, where there are any, the independent references (charities with two or more first)
//   idea    ideas of the pool (evaluation/idea-pool/pool.json: an incubator's idea a charity now runs,
//           written by hand as it stood before the charity) whose charity has an evaluator's model: those
//           models are the independent references, the incubator's own idea-stage CEA the incubator one
//   audit   our own models, each with two faults drawn at random from audit-cea's categories (a model
//           whose faults don't move its result enough is skipped), or none for a control
// Skipped everywhere: charities a skill names (the skills must not learn the test set), charities already
// in a case of the same mode, unpublished owners.

import { buildLibrary, headline, assumptionValues, type Library, type ResolvedModel } from "../src/engine/model";
import { isSideSheet } from "../src/engine/ranking";
import { applyFaults, type Fault } from "./audit-faults";
import type { Case, Mode } from "./backtest";
import type { Num } from "./leaks";

/** mulberry32: a small seeded generator, so a draw can be repeated from its seed. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle<T>(xs: T[], r: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export type Repo = { models: any[]; facts: any[]; charities: any[]; owners: any[]; assumptions: unknown; bulk: Set<string> };

/** The evaluators' models a case can be compared with: published owners other than ours, not ideas. */
export function evaluatorModels(lib: Library): Map<string, ResolvedModel[]> {
  const out = new Map<string, ResolvedModel[]>();
  for (const m of lib.models.values()) {
    // Side sheets (upper bounds, breakeven, value of information) test a decision; they never rank, so never a reference.
    if (!m.output || m.owner === "charityevals" || m.theoretical || !m.charity || isSideSheet(m)) continue;
    (out.get(m.charity) ?? out.set(m.charity, []).get(m.charity)!).push(m);
  }
  return out;
}

/** One model per evaluator: its newest standalone (not bulk, not a variant), else its newest. */
export function onePerOwner(ms: ResolvedModel[], bulk: Set<string>): ResolvedModel[] {
  const by = new Map<string, ResolvedModel[]>();
  for (const m of ms) (by.get(m.owner) ?? by.set(m.owner, []).get(m.owner)!).push(m);
  const newest = (xs: ResolvedModel[]) => [...xs].sort((a, b) => (b.source?.published ?? "").localeCompare(a.source?.published ?? "") || a.id.localeCompare(b.id))[0];
  return [...by.values()].map((xs) => newest(xs.filter((m) => !bulk.has(m.id) && !m.extends)) ?? newest(xs)).sort((a, b) => a.owner.localeCompare(b.owner));
}

/** Faults of audit-cea's categories that apply to a model, one per input or adjustment it has. */
export function faultCandidates(raw: { id: string; rows: any[] }): Fault[] {
  const out: Fault[] = [];
  const typed = raw.rows.filter((r) => r.formula === undefined && r.value !== undefined && r.source && r.kind !== "judgment");
  const scale = (v: any, k: number): Num => (typeof v === "number" ? v * k : (Object.fromEntries(Object.entries(v).map(([kk, x]) => [kk, (x as number) * k])) as unknown as Num));
  for (const r of typed) {
    const best = typeof r.value === "number" ? r.value : r.value.best;
    if (!best) continue;
    out.push({ id: `${r.id}-x10`, row: r.id, kind: "source", note: `${r.id} typed 10 times what its source says.`, value: scale(r.value, 10) });
    if (r.format === "percent" && best > 0 && best < 1)
      out.push({ id: `${r.id}-percent`, row: r.id, kind: "units", note: `${r.id}, a share, typed as a whole percentage (×100).`, value: scale(r.value, 100) });
  }
  // Adjustments: one dropped from a total (missing-adjustment), or applied twice (double-counting).
  for (const r of raw.rows.filter((r) => /(^|_)total_adj$/.test(r.id) && typeof r.formula === "string")) {
    const factors = r.formula.split("*").map((x: string) => x.trim()).filter((x: string) => /^[a-z][a-z0-9_]*$/.test(x));
    for (const f of factors) {
      const from = r.formula.includes(`${f} * `) ? `${f} * ` : ` * ${f}`;
      if (r.formula.split(from).length === 2)
        out.push({ id: `${r.id}-without-${f}`, row: r.id, kind: "missing-adjustment", note: `${r.id} leaves out ${f}.`, replace: [from, ""] });
      out.push({ id: `${r.id}-${f}-twice`, row: r.id, kind: "double-counting", note: `${r.id} applies ${f} twice.`, replace: [r.formula, `${r.formula} * ${f}`] });
    }
  }
  return out;
}

/** Each fault's effect on the model's result (faulted ÷ clean, site defaults, estimate-age discount off). */
export function effects(repo: Repo, raw: any, faults: Fault[]): Map<string, number> {
  const at = (m: any) => {
    const lib = buildLibrary([...repo.models.filter((x) => x.id !== m.id), m], repo.assumptions, repo.facts, repo.charities, repo.owners);
    if (lib.errors.some((e) => e.startsWith(m.id))) return NaN;
    return headline(lib, lib.models.get(m.id)!, assumptionValues(lib.assumptions, { estimate_age_discount: 0 }));
  };
  const clean = at(raw);
  return new Map(faults.map((f) => [f.id, at(applyFaults(raw, [f])) / clean]));
}

/** Two faults of different kinds that each move the result by 5% or more, drawn at random; undefined if
 * the model has no such pair. */
export function drawFaults(repo: Repo, raw: any, r: () => number): Fault[] | undefined {
  const cands = shuffle(faultCandidates(raw), r);
  const picked: Fault[] = [];
  for (const f of cands) {
    if (picked.some((p) => p.kind === f.kind || p.row === f.row)) continue;
    const e = effects(repo, raw, [f]).get(f.id)!;
    if (!Number.isFinite(e) || e <= 0 || Math.abs(Math.log(e)) < Math.log(1.05)) continue;
    picked.push(f);
    if (picked.length === 2) return picked;
  }
  return undefined;
}

/** Text naming a charity: its id, its name (with and without a parenthesised short form), that short
 * form and its aliases, between non-alphanumerics (so "Union (ACLU)" and "aclu-charityevals" both count). */
export function charityPattern(c: { id: string; name?: string; aliases?: string[] }): RegExp {
  const name = c.name ?? "";
  // A trailing "(XYZ)" is a short name, except an idea record's "(idea)" label.
  const short = name.match(/\(([^)]+)\)\s*$/)?.[1]?.replace(/^idea$/i, "");
  const forms = [c.id, name, name.replace(/\s*\([^)]*\)\s*$/, ""), short, ...(c.aliases ?? [])].filter((x): x is string => !!x && x.length > 2);
  const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[-_ ]+/g, "[-_\\s]+");
  return new RegExp(`(?<![A-Za-z0-9])(${[...new Set(forms)].map(esc).join("|")})(?![A-Za-z0-9])`, "i");
}

export type PoolIdea = { charity: string; aim: string; idea: NonNullable<Case["idea"]> };
export type SampleOptions = { seed: number; counts: Partial<Record<Mode, number>>; controls: number; skillsText: string; drawn: string; ideas?: PoolIdea[] };

/** An incubator model's idea as a case states it: the programme from its name (without the charity's name
 * or the report), dated at the report (a month: its last day; a year only: 30 June). No figures. */
export function ideaOf(m: { id: string; name: string; charity: string; source?: { published?: string } }): NonNullable<Case["idea"]> {
  const title = m.name.replace(/\s*\((Ambitious Impact|Charity Entrepreneurship)[^)]*\)\s*$/, "").replace(/^[^:]+:\s*/, "");
  const p = m.source?.published ?? "";
  const cutoff = /^\d{4}-\d{2}$/.test(p) ? new Date(Date.UTC(+p.slice(0, 4), +p.slice(5, 7), 0)).toISOString().slice(0, 10) : /^\d{4}-\d{2}-\d{2}$/.test(p) ? p : `${p.slice(0, 4)}-06-30`;
  const slug = title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim().split(" ").slice(0, 6).join("-");
  return { id: `${slug}-idea`, title: title[0].toUpperCase() + title.slice(1), description: `A new charity: ${title}.`, proposer: `an incubator's ${p.slice(0, 4)} idea list`, cutoff };
}

/** New cases drawn at random; the existing cases are passed so they aren't drawn again. */
export function sample(repo: Repo, existing: Case[], o: SampleOptions): Case[] {
  const r = rng(o.seed);
  const lib = buildLibrary(repo.models, repo.assumptions, repo.facts, repo.charities, repo.owners);
  const bulk = repo.bulk;
  const records = new Map(repo.charities.map((c: any) => [c.id, c]));
  const named = (c: string) => charityPattern(records.get(c) ?? { id: c }).test(o.skillsText);
  const used = (mode: Mode, c: string) => existing.some((x) => x.mode === mode && x.charity === c);
  const ids = new Set(existing.map((x) => x.id));
  const sampled = { seed: o.seed, drawn: o.drawn };
  const ev = evaluatorModels(lib);
  const out: Case[] = [];
  const take = <T,>(pool: T[], n: number) => shuffle(pool, r).slice(0, n);

  const buildPool = [...ev.keys()].filter((c) => !used("build", c) && !named(c) && !ids.has(c)).sort();
  for (const c of take(buildPool, o.counts.build ?? 0))
    out.push({ id: c, mode: "build", set: "test", charity: c, references: onePerOwner(ev.get(c)!, bulk).map((m) => ({ model: m.id, role: "independent" as const })), sampled } as Case);

  // Charities with two or more evaluators first (the run also gets an independent comparison), then the rest.
  const importable = [...ev.entries()].filter(([c]) => !used("import", c) && !named(c));
  const multi = importable.filter(([, ms]) => new Set(ms.map((m) => m.owner)).size > 1).map(([c]) => c).sort();
  const single = importable.filter(([, ms]) => new Set(ms.map((m) => m.owner)).size === 1).map(([c]) => c).sort();
  const importDraw = take(multi, o.counts.import ?? 0);
  importDraw.push(...take(single, (o.counts.import ?? 0) - importDraw.length));
  for (const c of importDraw) {
    const refs = onePerOwner(ev.get(c)!, bulk);
    const src = refs[Math.floor(r() * refs.length)];
    out.push({ id: `import-${c}`, mode: "import", set: "test", charity: c, source: { owner: src.owner, model: src.id },
      references: [{ model: src.id, role: "fidelity" }, ...refs.filter((m) => m !== src).map((m) => ({ model: m.id, role: "independent" as const }))], sampled } as Case);
  }

  // Audits: our standalone models of real charities; a model whose faults don't move it is skipped.
  const ours = repo.models.filter((m) => m.owner === "charityevals" && !m.theoretical && !m.extends && !bulk.has(m.id) && m.output && !named(m.charity) && !existing.some((x) => x.audit?.model === m.id)).sort((a, b) => a.id.localeCompare(b.id));
  const want = o.counts.audit ?? 0;
  let controls = Math.min(o.controls, want);
  for (const m of shuffle(ours, r)) {
    if (out.filter((x) => x.mode === "audit").length >= want) break;
    const base = { id: `audit-${m.id}`, mode: "audit" as const, set: "test" as const, charity: m.charity, references: [], sampled };
    if (controls > 0) { controls--; out.push({ ...base, audit: { model: m.id, faults: [] } }); continue; }
    const faults = drawFaults(repo, m, r);
    if (faults) out.push({ ...base, audit: { model: m.id, faults } });
  }

  // Ideas: the hand-written pool, then every incubator idea-stage model in the repo (owner ambitious-impact,
  // theoretical; models/grants/ambitious-impact): against the charity that took it up when one did and has
  // an evaluator's model, else against the incubator's estimate alone.
  const written = new Set((o.ideas ?? []).map((x) => x.aim));
  // A text-only report (no output) has no estimate to compare with; a charity with several reports
  // (-aim-<year>) is one idea, at its newest report.
  const newestAim = new Map<string, ResolvedModel>();
  for (const m of repo.models) {
    if (m.owner !== "ambitious-impact" || !m.theoretical || !m.output || written.has(m.id) || !records.has(m.charity)) continue;
    const had = newestAim.get(m.charity);
    if (!had || (m.source?.published ?? "").localeCompare(had.source?.published ?? "") > 0) newestAim.set(m.charity, m);
  }
  const incubated: PoolIdea[] = [...newestAim.values()].map((m) => ({ charity: m.charity, aim: m.id, idea: ideaOf(m) }));
  const ideaPool = [...(o.ideas ?? []), ...incubated].filter((x) => (written.has(x.aim) ? ev.has(x.charity) : true) && !used("idea", x.charity) && !named(x.charity) && lib.models.has(x.aim)).sort((a, b) => a.charity.localeCompare(b.charity));
  for (const x of take(ideaPool, o.counts.idea ?? 0))
    // The id names the idea, never the charity: the runner sees it (and the sandbox path) before the blind task.
    out.push({ id: `idea-${x.idea.id.replace(/-idea$/, "")}`, mode: "idea", set: "test", charity: x.charity, idea: x.idea,
      references: [...onePerOwner(ev.get(x.charity) ?? [], bulk).map((m) => ({ model: m.id, role: "independent" as const })), { model: x.aim, role: "incubator" as const }], sampled } as Case);
  return out;
}
