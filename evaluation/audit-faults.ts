// Audit backtests (docs/eval-skills.md, mode audit): known faults seeded into a copy of a real model, and
// the auditor's findings scored against them. The reference is the model itself before the faults, which
// the auditor never sees (the sandbox has no git history, and the prompt forbids the live site and repo).

import type { Num } from "./leaks";

export type Fault = {
  id: string;
  /** The row changed; it must be the model file's own row (not inherited). */
  row: string;
  /** The audit-cea category it belongs to (source, double-counting, missing-adjustment, units, normalization, …). */
  kind: string;
  /** What is wrong, for the scorer and the docs; never shown to the auditor. */
  note: string;
  /** A new value for an input row. */
  value?: Num;
  /** A text replacement in the row's formula: [from, to]; `from` must occur exactly once. */
  replace?: [string, string];
};

type RawModel = { id: string; rows: { id: string; value?: Num; formula?: string }[] };

/** A copy of the model with the faults applied. Throws where a fault doesn't apply cleanly. */
export function applyFaults<M extends RawModel>(raw: M, faults: Fault[]): M {
  const m = structuredClone(raw);
  for (const f of faults) {
    const r = m.rows.find((x) => x.id === f.row);
    if (!r) throw new Error(`${m.id}: fault ${f.id}: no row ${f.row} in the model file`);
    if ((f.value === undefined) === (f.replace === undefined)) throw new Error(`${m.id}: fault ${f.id}: give a value or a replace, not both or neither`);
    if (f.value !== undefined) {
      if (r.formula !== undefined) throw new Error(`${m.id}: fault ${f.id}: ${f.row} is calculated; use replace`);
      r.value = f.value;
    } else {
      const [from, to] = f.replace!;
      const n = (r.formula ?? "").split(from).length - 1;
      if (n !== 1) throw new Error(`${m.id}: fault ${f.id}: "${from}" occurs ${n} times in ${f.row}'s formula`);
      r.formula = r.formula!.replace(from, to);
    }
  }
  return m;
}

export type Finding = { severity: string; row: string; text: string };

/** The findings table of an audit-cea output (`| # | Severity | Category | Row | Finding | … |`). */
export function parseFindings(md: string): Finding[] {
  const out: Finding[] = [];
  let cols: string[] | undefined;
  for (const line of md.split("\n")) {
    if (!line.trim().startsWith("|")) { cols = undefined; continue; }
    const cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    if (!cols) {
      if (cells.some((c) => /^severity$/i.test(c))) cols = cells.map((c) => c.toLowerCase());
      continue;
    }
    if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
    const at = (name: string) => cells[cols!.indexOf(name)] ?? "";
    out.push({ severity: at("severity").toLowerCase().replace(/[^a-z]/g, ""), row: at("row"), text: cells.join(" | ") });
  }
  return out;
}

export type Score = { fault: Fault; found?: Finding };

/** Each fault, with the first high or medium finding that names its row (in the Row cell or the text).
 * A fault found only as a low counts as missed: a low never makes a builder fix anything. */
export function scoreAudit(faults: Fault[], findings: Finding[]): { scores: Score[]; other: Finding[] } {
  const serious = findings.filter((f) => f.severity === "high" || f.severity === "medium");
  const names = (f: Finding, row: string) => new RegExp(`(?<![a-z0-9_])${row}(?![a-z0-9_])`).test(`${f.row} ${f.text}`);
  const scores = faults.map((fault) => ({ fault, found: serious.find((f) => names(f, fault.row)) }));
  const other = serious.filter((f) => !faults.some((fault) => names(f, fault.row)));
  return { scores, other };
}
