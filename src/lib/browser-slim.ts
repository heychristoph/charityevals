// What every page downloads is the model library (src/lib/data.ts), so it is the size of the page load.
// generated/browser-models.json and generated/bulk-summaries.json hold the stand-ins the browser ranks with
// (src/lib/browser-models.ts); the same files feed /data/library.json and the MCP server, which show their
// text. The browser's copy of a stand-in (astro.config.mjs, the client build only) also leaves out:
//   - the text no island shows for a stand-in: its summary, gaps, routes and note on beneficiaries (a
//     stand-in's own page fetches its full file before it hydrates, lib/model-directive.ts);
//   - the placeholder explainers ("Input.", "Folded.") and empty labels that only satisfy the schema, which
//     the browser skips (buildLibrary's `trusted`);
//   - the spaces in formulas, where the formula parses to the same expression without them.
// A model shipped in full (a variant family) is left as written: its page shows its rows from this copy.
// src/lib/browser-models.test.ts checks the slim copy gives the same results under other assumptions.
import { readFileSync } from "node:fs";
import { parse } from "../engine/expr";
import { summarisedIds } from "./browser-models";

type Row = Record<string, unknown> & { id: string };
type Raw = Record<string, unknown> & { id: string; rows?: Row[] };

/** Top-level fields of a stand-in that nothing in the browser reads. */
export const STAND_IN_TEXT = ["summary", "gaps", "routes", "beneficiaries_note"] as const;
const PLACEHOLDER = new Set(["Input.", "Folded."]);

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** The formula without spaces where that parses to the same expression (a space before a minus that
 * follows a model id is part of the formula: `#givedirectly - x`). */
export function tightFormula(f: string): string {
  const tight = f.replace(/\s*([*/+(),^=<>])\s*/g, "$1").trim();
  if (tight === f) return f;
  try {
    return same(parse(tight), parse(f)) ? tight : f;
  } catch {
    return f;
  }
}

/** A stand-in as the browser carries it. */
export function slimStandIn(m: Raw): Raw {
  const out: Raw = { ...m };
  for (const k of STAND_IN_TEXT) delete out[k];
  if (m.rows) out.rows = m.rows.map((r) => {
    const s: Row = { ...r };
    if (typeof s.explainer === "string" && PLACEHOLDER.has(s.explainer)) delete s.explainer;
    if (s.label === "") delete s.label;
    if (typeof s.formula === "string") s.formula = tightFormula(s.formula);
    return s;
  });
  return out;
}

/** The browser's copy of a list of models: stand-ins (`isStandIn`) slimmed, the rest as written. */
export function slimForBrowser(models: Raw[], isStandIn: (m: Raw) => boolean): Raw[] {
  return models.map((m) => (isStandIn(m) ? slimStandIn(m) : m));
}

/** The Vite plugin: the client build's copy of the two files, slimmed; the server's as written. */
export function browserSlim(distributionsFile: string) {
  return {
    name: "charityevals:browser-slim",
    enforce: "pre" as const,
    transform(code: string, id: string, options?: { ssr?: boolean }) {
      if (options?.ssr) return;
      const file = /[/\\]generated[/\\](browser-models|bulk-summaries)\.json$/.exec(id.replace(/\?.*$/, ""));
      if (!file) return;
      const models = JSON.parse(code) as Raw[];
      const ids = file[1] === "bulk-summaries" ? undefined : summarisedIds(models, JSON.parse(readFileSync(distributionsFile, "utf8")));
      return { code: JSON.stringify(slimForBrowser(models, (m) => !ids || ids.has(m.id))), map: null };
    },
  };
}
