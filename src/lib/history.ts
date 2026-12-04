// Build-time only: a model's history from git. Only commits that touched the model's own file (or the
// files it extends) count; for each we rebuild the library as it was at that commit, compute the
// result and every row, and keep the commit message, so the page shows what changed and why.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { transformSync } from "esbuild";
import { AGE_DISCOUNT, MISSING_DATA_DISCOUNT, buildLibrary, assumptionValues, comparable, compute, headline, type Library, type ResolvedModel } from "../engine/model";
import { formatValue } from "./format";

/** One row that changed: its value before and after, and whether its calculation changed too. */
export type RowChange = { id: string; label: string; before: string; after: string; kind: "value" | "formula" | "added" | "removed" };

export type HistoryEntry = {
  sha: string | null; // null: uncommitted changes in the working copy
  date: string;
  author: string;
  subject: string;
  /** The commit message's body: why the change was made. */
  body: string;
  /** Years of healthy life per $1,000, default assumptions. Undefined when that version can't be read. */
  ours?: number;
  changes: RowChange[];
  note?: string;
};

/** False with SKIP_HISTORY=1: the build leaves out the history pages, which rebuild every past version of
 * each model (a few minutes when the engine or the assumptions change, seconds from the cache). CI skips
 * them; the deploy builds them. */
export const historyPages = process.env.SKIP_HISTORY !== "1";

const git = (root: string, args: string[]) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });

type TreeEntry = { path: string; oid: string };

/** The JSON files under these directories at a commit, by blob id, in the order the library loads them. */
function treeAt(root: string, sha: string, dirs: string[]): TreeEntry[] {
  // "<mode> <type> <oid>\t<path>"
  return git(root, ["ls-tree", "-r", sha, "--", ...dirs]).split("\n").filter((l) => l.endsWith(".json")).map((l) => {
    const tab = l.indexOf("\t");
    return { path: l.slice(tab + 1), oid: l.slice(0, tab).split(" ")[2] };
  });
}

/** Blobs by id, read in one `git cat-file --batch` rather than one process per file: a past library is
 * hundreds of files. */
function readBlobs(root: string, oids: string[]): Map<string, string> {
  const texts = new Map<string, string>();
  if (!oids.length) return texts;
  const out = execFileSync("git", ["cat-file", "--batch"], {
    cwd: root, input: oids.join("\n") + "\n", maxBuffer: 1024 * 1024 * 1024, stdio: ["pipe", "pipe", "ignore"],
  });
  // Each object: "<oid> blob <size>\n<content>\n".
  let at = 0;
  while (at < out.length) {
    const nl = out.indexOf(10, at);
    const [oid, , size] = out.subarray(at, nl).toString("utf8").split(" ");
    texts.set(oid, out.subarray(nl + 1, nl + 1 + Number(size)).toString("utf8"));
    at = nl + 1 + Number(size) + 1;
  }
  return texts;
}

/** Small files (facts, charities) by blob id: a past commit shares almost all of them with the one before,
 * so each version is read from git once per build. Kept as text and parsed per library, so no library can
 * change another's input. */
const smallTexts = new Map<string, string>();
function smallFilesAt(root: string, sha: string, dir: string): unknown[] {
  const entries = treeAt(root, sha, [dir]);
  for (const [oid, text] of readBlobs(root, [...new Set(entries.map((e) => e.oid).filter((o) => !smallTexts.has(o)))])) smallTexts.set(oid, text);
  return entries.map((e) => JSON.parse(smallTexts.get(e.oid)!));
}

/** What a model file says about the other models it needs: whom it extends, its charity, and the `#refs`
 * its formulas read (src/engine/expr.ts). Kept per blob id: model files are large (bulk imports), so a
 * past library loads in full only the files the commit's models need (modelsNeeded). */
export type ModelInfo = { id?: string; extends?: string; charity?: string; refs: string[] };
const MODEL_REF = /#[a-z0-9]+(?:-[a-z0-9]+)*(?::[a-z0-9]+(?:-[a-z0-9]+)*)?/g;
const modelInfo = new Map<string, ModelInfo>();
function infoOf(raw: unknown): ModelInfo {
  const m = (raw && typeof raw === "object" ? raw : {}) as { id?: unknown; extends?: unknown; charity?: unknown; rows?: unknown };
  const refs = new Set<string>();
  for (const r of Array.isArray(m.rows) ? m.rows : []) {
    const f = (r as { formula?: unknown })?.formula;
    if (typeof f === "string") for (const x of f.match(MODEL_REF) ?? []) refs.add(x.slice(1));
  }
  const str = (v: unknown) => (typeof v === "string" ? v : undefined);
  return { id: str(m.id), extends: str(m.extends), charity: str(m.charity), refs: [...refs] };
}

/** The models a past library must hold for these models' results to come out exactly as in the whole
 * library: each one, whom it extends, the models its `#refs` read, and for a charity's or a cause's
 * figure (`#owner:charity`, `#cause:x`) every model of those charities with their location variants
 * (src/engine/ranking.ts locationsOf), plus the benchmark. Undefined: load everything (a file without an
 * id). A commit's models need a handful of files where the whole library is hundreds. */
export function modelsNeeded(infos: ModelInfo[], ids: string[], portfolios: Record<string, { members?: { charity: string }[] }> = {}, benchmark?: string): Set<string> | undefined {
  if (infos.some((m) => !m.id)) return undefined;
  const byId = new Map<string, ModelInfo[]>(), children = new Map<string, string[]>();
  for (const m of infos) {
    byId.set(m.id!, [...(byId.get(m.id!) ?? []), m]);
    if (m.extends) children.set(m.extends, [...(children.get(m.extends) ?? []), m.id!]);
  }
  const charityOf = (id: string, seen = new Set<string>()): string | undefined => {
    const m = byId.get(id)?.[0];
    if (!m || seen.has(id)) return undefined;
    seen.add(id);
    return m.charity ?? (m.extends ? charityOf(m.extends, seen) : undefined);
  };
  const byCharity = new Map<string, string[]>();
  for (const id of byId.keys()) {
    const c = charityOf(id);
    if (c) byCharity.set(c, [...(byCharity.get(c) ?? []), id]);
  }
  const need = new Set<string>(), withVariants = new Set<string>();
  // [model, whether its location variants are read too]
  const queue: [string, boolean][] = [...ids, ...(benchmark ? [benchmark] : [])].map((id) => [id, false]);
  const charity = (c: string) => queue.push(...(byCharity.get(c) ?? []).map((id): [string, boolean] => [id, true]));
  while (queue.length) {
    const [id, variants] = queue.pop()!;
    if (!byId.has(id)) continue;
    if (variants && !withVariants.has(id)) {
      withVariants.add(id);
      queue.push(...(children.get(id) ?? []).map((c): [string, boolean] => [c, true]));
    }
    if (need.has(id)) continue;
    need.add(id);
    for (const m of byId.get(id)!) {
      if (m.extends) queue.push([m.extends, false]);
      for (const ref of m.refs) {
        if (ref.startsWith("spending:")) continue; // a charity's spending: charities/ loads in full
        if (ref.startsWith("cause:")) for (const p of portfolios[ref.slice(6)]?.members ?? []) charity(p.charity);
        else if (ref.includes(":")) charity(ref.split(":")[1]);
        else queue.push([ref, false]);
      }
    }
  }
  return need;
}

/** The model files at a commit that these models need (all of them when `ids` is undefined), parsed. */
function modelFilesAt(root: string, sha: string, ids: string[] | undefined, assumptions: { portfolios?: Record<string, { members?: { charity: string }[] }>; common?: { benchmark?: string } }): unknown[] {
  const entries = treeAt(root, sha, ["models"]);
  const fresh = readBlobs(root, [...new Set(entries.map((e) => e.oid).filter((o) => !modelInfo.has(o)))]);
  for (const [oid, text] of fresh) modelInfo.set(oid, infoOf(JSON.parse(text)));
  const need = ids && modelsNeeded(entries.map((e) => modelInfo.get(e.oid)!), ids, assumptions.portfolios, assumptions.common?.benchmark);
  const keep = need ? entries.filter((e) => need.has(modelInfo.get(e.oid)!.id!)) : entries;
  const texts = readBlobs(root, [...new Set(keep.map((e) => e.oid).filter((o) => !fresh.has(o)))]);
  return keep.map((e) => JSON.parse(fresh.get(e.oid) ?? texts.get(e.oid)!));
}

function jsonFilesWorking(root: string, dir: string): unknown[] {
  const walk = (d: string): string[] =>
    existsSync(join(root, d))
      ? readdirSync(join(root, d), { withFileTypes: true }).flatMap((e) =>
          e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith(".json") ? [join(d, e.name)] : [])
      : [];
  return walk(dir).map((p) => JSON.parse(readFileSync(join(root, p), "utf8")));
}

/** owners.json at a commit; none before it existed. */
function ownersAt(root: string, sha: string): unknown[] {
  try {
    return JSON.parse(git(root, ["show", `${sha}:owners.json`]));
  } catch {
    return [];
  }
}

type RawAssumptions = { rows?: { id: string }[]; common?: Record<string, unknown> };

/** A past commit's assumptions with today's discount for an estimate's age where that commit had none
 * (docs/normalization.md 2.11): the age is how old an estimate is now, not when the commit was made, so
 * every version is aged to today's date and the line runs on into the page's headline. */
function withAgeDiscount(a: RawAssumptions, root: string): RawAssumptions {
  const today: RawAssumptions = JSON.parse(readFileSync(join(root, "assumptions/default.json"), "utf8"));
  // Likewise the missing-data slider (2.12), so an imported model's line doesn't jump where it arrived.
  const missing = today.rows?.find((r) => r.id === MISSING_DATA_DISCOUNT);
  if (missing && a.rows && !a.rows.some((r) => r.id === MISSING_DATA_DISCOUNT)) a = { ...a, rows: [...a.rows, missing] };
  if (a.rows?.some((r) => r.id === AGE_DISCOUNT)) return a;
  const row = today.rows?.find((r) => r.id === AGE_DISCOUNT);
  if (!row || !a.rows || !a.common) return a;
  return { ...a, rows: [...a.rows, row], common: { ...a.common, estimate_age_as_of: today.common?.estimate_age_as_of } };
}

let classified: Map<string, unknown> | undefined;
/** A past commit's imported models with today's missing-data classification where that commit had none
 * (docs/normalization.md 2.12): which share of an evaluator's result isn't measured is a reading of its
 * model, so every version is read today's way and the line doesn't jump at the commit that added it. */
function withMissingData(models: unknown[], root: string): unknown[] {
  classified ??= new Map(
    (jsonFilesWorking(root, "models") as { id: string; missing_data?: unknown }[]).filter((m) => m.missing_data).map((m) => [m.id, m.missing_data]),
  );
  return (models as { id?: string; missing_data?: unknown }[]).map((m) =>
    m && typeof m === "object" && !m.missing_data && m.id && classified!.has(m.id) ? { ...m, missing_data: classified!.get(m.id) } : m);
}

/** The library as it was at a commit, or in the working copy when sha is null. Never cached: a library
 * holds every model, bulk imports included, and one per commit doesn't fit in memory (see
 * histories, which builds each commit's library once for every page). `ids`: only the models these
 * need (modelsNeeded), which give the same results as the whole library at a fraction of its cost:
 * resolving all models at every past commit is what made a cold history build take over an hour. */
export function loadLibrary(root: string, sha: string | null, ids?: string[]): Library | undefined {
  try {
    if (sha === null)
      return buildLibrary(
        jsonFilesWorking(root, "models"),
        JSON.parse(readFileSync(join(root, "assumptions/default.json"), "utf8")),
        jsonFilesWorking(root, "facts"),
        // A meta model reads a charity's programme-weighted figure live (`#owner:charity`).
        jsonFilesWorking(root, "charities"),
        existsSync(join(root, "owners.json")) ? JSON.parse(readFileSync(join(root, "owners.json"), "utf8")) : [],
      );
    const assumptions = JSON.parse(git(root, ["show", `${sha}:assumptions/default.json`]));
    return buildLibrary(
      withMissingData(modelFilesAt(root, sha, ids, assumptions), root),
      withAgeDiscount(assumptions, root),
      smallFilesAt(root, sha, "facts"),
      smallFilesAt(root, sha, "charities"),
      ownersAt(root, sha),
    );
  } catch {
    return undefined;
  }
}

/** What a history entry needs of one model at one commit: its rows as written, its result and row values.
 * Small enough to cache on disk per commit, unlike the library it comes from. */
type SnapRow = Pick<ResolvedModel["rows"][number], "id" | "label" | "formula" | "value" | "format">;
type Snapshot = { rows?: SnapRow[]; ours?: number; values?: Record<string, number> };
type Snap = { rows: SnapRow[]; byId: Map<string, SnapRow> };
const snapOf = (rows: SnapRow[] | undefined): Snap | undefined => (rows ? { rows, byId: new Map(rows.map((r) => [r.id, r])) } : undefined);

export function snapshot(lib: Library | undefined, id: string): Snapshot {
  const m = lib?.models.get(id);
  if (!m) return {};
  const rows = m.rows.map((r) => ({ id: r.id, label: r.label, formula: r.formula, value: r.value, format: r.format }));
  return { rows, ...evaluate(lib, id) };
}

/** On-disk cache of past commits' snapshots (.cache/history, kept between deploys by actions/cache): a past
 * commit's files never change, so only a change to the code that computes them makes them stale. The
 * hash reads code as it runs and data as it computes: comments, types and the assumptions' wording, order
 * and grouping don't make the cache stale, and neither does engine code a history entry never runs (the
 * checks, simulations and page helpers: codeFiles). */
let cacheDir: string | null | undefined;
function historyCache(root: string): string | null {
  if (cacheDir !== undefined) return cacheDir;
  try {
    const h = createHash("sha1");
    for (const f of codeFiles(root)) h.update(relative(root, f)).update(f.endsWith(".ts") ? runnable(f) : readFileSync(f, "utf8"));
    // Past versions are read with today's assumptions rows and missing-data classification (withAgeDiscount,
    // withMissingData), so those are part of the key too.
    h.update(assumptionsKey(root));
    for (const m of jsonFilesWorking(root, "models") as { id?: string; missing_data?: unknown }[])
      if (m?.missing_data) h.update(`${m.id}:${JSON.stringify(m.missing_data)}`);
    const base = join(root, ".cache/history"), key = h.digest("hex").slice(0, 16);
    cacheDir = join(base, key);
    mkdirSync(cacheDir, { recursive: true });
    // Only the current key is worth keeping: older ones were built by an engine that no longer runs.
    for (const d of readdirSync(base)) if (d !== key) rmSync(join(base, d), { recursive: true, force: true });
  } catch {
    cacheDir = null;
  }
  return cacheDir;
}

/** The files a history entry runs: this file and every file it imports, as the code runs (type-only
 * imports, which esbuild drops, don't count), following imports transitively. Sorted, as paths. */
export function codeFiles(root: string): string[] {
  const seen = new Set<string>();
  const stack = [join(root, "src/lib/history.ts")];
  while (stack.length) {
    const f = stack.pop()!;
    if (seen.has(f)) continue;
    seen.add(f);
    if (!f.endsWith(".ts")) continue;
    for (const [, spec] of runnable(f).matchAll(/(?:\bfrom|\bimport)\s*["'](\.{1,2}\/[^"']+)["']/g)) {
      const p = join(dirname(f), spec);
      stack.push(/\.(ts|json)$/.test(p) ? p : `${p}.ts`);
    }
  }
  return [...seen].sort();
}

/** TypeScript as it runs: comments and types stripped (esbuild, which tsx and Vite bring). */
export function runnableCode(source: string): string {
  return transformSync(source, { loader: "ts" }).code;
}
const runnable = (file: string) => runnableCode(readFileSync(file, "utf8"));

/** Wording on the assumptions that no computation reads: what a reader is shown, not what a model uses. */
const WORDING = new Set(["label", "explainer", "technical", "section", "shown_when", "control"]);

/** The assumptions as the models compute with them: the rows by id without their wording, the groups
 * (titles and explainers) and the value sets (the panel's presets) left out. */
export function assumptionsKeyOf(a: { rows: Record<string, unknown>[]; groups?: unknown; presets?: unknown } & Record<string, unknown>): string {
  const rows = a.rows
    .map((r) => Object.fromEntries(Object.entries(r).filter(([k]) => !WORDING.has(k)).sort(([x], [y]) => x.localeCompare(y))))
    .sort((x, y) => String(x.id).localeCompare(String(y.id)));
  const { groups: _groups, presets: _presets, rows: _rows, ...rest } = a;
  return JSON.stringify({ ...rest, rows });
}
const assumptionsKey = (root: string) => assumptionsKeyOf(JSON.parse(readFileSync(join(root, "assumptions/default.json"), "utf8")));

/** Snapshots of these models at a commit: from the cache when every one is there, else built and stored. */
function snapshotsAt(root: string, sha: string, ids: string[]): Map<string, Snapshot> {
  const dir = historyCache(root);
  const file = dir ? join(dir, `${sha}.json`) : null;
  let cached: Record<string, Snapshot> = {};
  if (file && existsSync(file)) {
    try {
      cached = JSON.parse(readFileSync(file, "utf8"));
    } catch {
      cached = {};
    }
  }
  if (!ids.every((id) => id in cached)) {
    const missing = ids.filter((id) => !(id in cached));
    const lib = loadLibrary(root, sha, missing);
    for (const id of missing) cached[id] = snapshot(lib, id);
    if (file) {
      try {
        writeFileSync(file, JSON.stringify(cached));
      } catch {
        /* a read-only cache only costs time */
      }
    }
  }
  return new Map(ids.map((id) => [id, cached[id]]));
}

function evaluate(lib: Library | undefined, id: string): { ours?: number; values?: Record<string, number> } {
  const m = lib?.models.get(id);
  if (!lib || !m || !m.output) return {};
  const av = assumptionValues(lib.assumptions);
  // The page's own headline: years of healthy life per $1,000 (none for a unit nobody converts).
  const ours = comparable(lib, m) ? headline(lib, m, av) : NaN;
  let values: Record<string, number> | undefined;
  try {
    values = compute(lib, m, av);
  } catch {
    /* an old version today's engine can't run */
  }
  return { ours: Number.isFinite(ours) ? ours : undefined, values };
}

/** Rows whose input or calculation changed between two versions, shown by their values. */
function diffRows(before: Snap | undefined, bv: Record<string, number> | undefined, after: Snap | undefined, av: Record<string, number> | undefined): RowChange[] {
  if (!after) return [];
  const show = (r: SnapRow, v: Record<string, number> | undefined) => (v && Number.isFinite(v[r.id]) ? formatValue(v[r.id], r.format) : "—");
  const out: RowChange[] = [];
  for (const r of after.rows) {
    const b = before?.byId.get(r.id);
    if (!b) {
      out.push({ id: r.id, label: r.label, before: "—", after: show(r, av), kind: "added" });
      continue;
    }
    // A row changed when what it says changed (its value, range or formula), not when a change upstream
    // merely moved its result: that shows in the result line.
    const formula = (b.formula ?? "") !== (r.formula ?? "");
    if (!formula && JSON.stringify(b.value) === JSON.stringify(r.value)) continue;
    const [was, is] = [show(b, bv), show(r, av)];
    // A value that reads the same before and after (only its range or a far decimal moved) isn't a
    // change worth a line; a new calculation that gives the same number still is, shown once.
    if (!formula && was === is) continue;
    out.push({ id: r.id, label: r.label, before: was, after: is, kind: formula ? "formula" : "value" });
  }
  for (const r of before?.rows ?? []) if (!after.byId.has(r.id)) out.push({ id: r.id, label: r.label, before: show(r, bv), after: "removed", kind: "removed" });
  // Imported sheets repeat a row under the same label (a value and the cell that passes it on): one line each.
  return out.filter((c, i) => out.findIndex((x) => x.label === c.label && x.before === c.before && x.after === c.after && x.kind === c.kind) === i);
}

/** The commit message's body without git trailers (Co-Authored-By: …, Signed-off-by: …). */
const reason = (body: string) => body.split("\n").filter((l) => !/^[A-Za-z-]+: .*<[^>]+>\s*$/.test(l)).join("\n").trim();

type Commit = { sha: string; date: string; author: string; subject: string; body: string };

/** Commits that touched these files, oldest first. */
function commitsOf(root: string, filePaths: string[]): Commit[] {
  try {
    // %x1e ends each commit, %x1f separates its fields: the body may span lines.
    return git(root, ["log", "--reverse", "--format=%H%x1f%ad%x1f%an%x1f%s%x1f%b%x1e", "--date=short", "--", ...filePaths])
      .split("\x1e").map((l) => l.trim()).filter(Boolean)
      .map((line) => {
        const [sha, date, author, subject, body = ""] = line.split("\x1f");
        return { sha, date, author, subject, body };
      });
  } catch {
    return [];
  }
}

/** One model's history as it is built, commit by commit. */
class Builder {
  entries: HistoryEntry[] = [];
  private prev: { m: Snap; values?: Record<string, number> } | undefined;
  constructor(private id: string) {}
  step(s: Snapshot, c: Commit | { sha: null; date: string; author: string; subject: string; body: string }) {
    const m = snapOf(s.rows);
    const { ours, values } = s;
    this.entries.push({
      sha: c.sha, date: c.date, author: c.author, subject: c.subject, body: reason(c.body), ours,
      changes: this.prev ? diffRows(this.prev.m, this.prev.values, m, values) : [],
      note: !m ? "This model doesn't exist yet at this point, or can't be read by today's engine."
        : !this.prev ? `First version: ${m.rows.length} rows.`
        : undefined,
    });
    if (m) this.prev = { m, values };
  }
  done(): HistoryEntry[] {
    // Every commit to the file stays: one that changed no number (wording, sources, links) says so.
    for (const e of this.entries) if (!e.note && !e.changes.length) e.note = "No numbers changed: wording, sources or links did.";
    return this.entries;
  }
}

export type HistoryRequest = { model: ResolvedModel; filePaths: string[] };

/** Histories of many models at once, oldest first each. Walks the commits that touched any of their
 * files in order and builds the library at each commit once, for every model that commit touched,
 * keeping only the results. `uncommitted`: add the working copy's changes as a last entry (while
 * developing; a production build shows only what's committed). */
export function histories(root: string, reqs: HistoryRequest[], { uncommitted = true }: { uncommitted?: boolean } = {}): Map<string, HistoryEntry[]> {
  const builders = new Map(reqs.map((r) => [r.model.id, new Builder(r.model.id)]));
  const bySha = new Map<string, { commit: Commit; ids: string[] }>();
  for (const r of reqs)
    for (const c of commitsOf(root, r.filePaths)) {
      const at = bySha.get(c.sha) ?? { commit: c, ids: [] };
      at.ids.push(r.model.id);
      bySha.set(c.sha, at);
    }
  let order: string[] = [];
  try {
    order = git(root, ["rev-list", "--reverse", "--topo-order", "HEAD"]).split("\n").filter((s) => bySha.has(s));
  } catch {
    /* not a checkout: no commits to walk */
  }
  for (const sha of bySha.keys()) if (!order.includes(sha)) order.push(sha);
  for (const sha of order) {
    const { commit, ids } = bySha.get(sha)!;
    const snaps = snapshotsAt(root, sha, ids);
    for (const id of ids) builders.get(id)!.step(snaps.get(id)!, commit);
  }
  if (uncommitted) {
    const dirty = reqs.filter((r) => {
      try {
        return git(root, ["status", "--porcelain", "--", ...r.filePaths]).trim().length > 0;
      } catch {
        return false;
      }
    });
    if (dirty.length) {
      const lib = loadLibrary(root, null);
      const c = { sha: null, date: new Date().toISOString().slice(0, 10), author: "", subject: "Uncommitted changes", body: "" };
      for (const r of dirty) builders.get(r.model.id)!.step(snapshot(lib, r.model.id), c);
    }
  }
  return new Map([...builders].map(([id, b]) => [id, b.done()]));
}

const prepared = new Map<string, Map<string, HistoryEntry[]>>();

/** One model's history, oldest first. Empty when the site isn't built from a git checkout. Given `all`
 * (every history page's request), the first call builds them all together and later calls read the
 * result, so each past library is built once per build rather than once per page. */
export function modelHistory(root: string, model: ResolvedModel, filePaths: string[], opts: { uncommitted?: boolean; all?: HistoryRequest[] } = {}): HistoryEntry[] {
  const { all, ...rest } = opts;
  if (all) {
    const key = `${root}@${rest.uncommitted ?? true}`;
    let done = prepared.get(key);
    if (!done) prepared.set(key, (done = histories(root, all, rest)));
    const hit = done.get(model.id);
    if (hit) return hit;
  }
  return histories(root, [{ model, filePaths }], rest).get(model.id) ?? [];
}
