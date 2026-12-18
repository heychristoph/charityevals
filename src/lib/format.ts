import type { ResolvedRow } from "../engine/model";
import { byCode } from "../engine/countries";

/** Two significant figures: the inputs are rarely known better than that, and more digits only
 * suggest they are (48,715 reads as 49,000; 116.253 as 120). */
export const SIG = 2;

const sig = (x: number, digits = SIG) => {
  if (!Number.isFinite(x)) return "—";
  if (x === 0) return "0";
  // Rounded first, so 999,000,000 reads as 1B, not 1000M.
  const abs = Math.abs(Number(x.toPrecision(digits)));
  if (abs >= 1e12) return `${Number((x / 1e12).toPrecision(digits))}T`;
  if (abs >= 1e9) return `${Number((x / 1e9).toPrecision(digits))}B`;
  if (abs >= 1e6) return `${Number((x / 1e6).toPrecision(digits))}M`;
  // Significant digits, not the locale default of three decimals, so 0.00033 doesn't read as 0.
  return x.toLocaleString("en-US", { maximumSignificantDigits: digits });
};

export function formatValue(x: number, format: ResolvedRow["format"] = "number"): string {
  if (!Number.isFinite(x)) return "—";
  switch (format) {
    case "percent": return `${Number((x * 100).toPrecision(SIG))}%`;
    case "usd": return `$${sig(x)}`;
    case "integer": return Math.round(x).toLocaleString("en-US");
    case "multiple": return `${Number(x.toPrecision(SIG))}×`;
    // Powers of ten only where plain digits would run long (0.00012); 0 and 1,300 read as they are.
    case "small": return x === 0 || Math.abs(x) >= 1e-3 ? sig(x) : x.toExponential(SIG - 1).replace("e-", " × 10⁻").replace(/(\d)$/, "$1").replace(/⁻(\d+)/, (_, d) => "⁻" + [...d].map((c: string) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join(""));
    default: return sig(x);
  }
}

/** A shared assumption's value as it reads on screen: some are multipliers shown in the site's own
 * terms (`shown_as`), the same wherever they appear. */
export function formatAssumption(row: { format?: ResolvedRow["format"]; shown_as?: ShownAs; control?: "country" }, v: number): string {
  // A country is stored as its ISO numeric code.
  if (row.control === "country") return byCode.get(v)?.name ?? "not set";
  return formatShown(row, v);
}

export type ShownAs = { factor: number; format?: ResolvedRow["format"]; inverse?: boolean };

/** A value in its on-screen terms: × factor, or factor ÷ value for an inverse one (a chicken's 33% of a
 * person reads as 3 chickens to one person; 0 as "doesn't count"). */
export function formatShown(row: { format?: ResolvedRow["format"]; shown_as?: ShownAs }, v: number): string {
  const s = row.shown_as;
  if (s?.inverse) return v === 0 ? "doesn't count" : formatValue(s.factor / v, s.format ?? row.format);
  return formatValue(v * (s?.factor ?? 1), s?.format ?? row.format);
}

/** Years of healthy life per $1,000, readable across many orders of magnitude, to about two
 * significant figures (24, 4.4, 910, 0.047, 3.1 × 10⁻⁵). Small results keep their digits, so two
 * charities below a tenth can still be told apart. */
export function formatYears(x: number): string {
  if (!Number.isFinite(x)) return "—";
  if (x === 0) return "0";
  // Net harm (docs/normalization.md 2.21): the same digits with a minus sign.
  if (x < 0) return `−${formatYears(-x)}`;
  if (x >= 100) return Number(x.toPrecision(SIG)).toLocaleString("en-US");
  if (x >= 10) return x.toFixed(0);
  if (x >= 1) return x.toFixed(1);
  // Two significant figures; powers of ten only where plain digits would run long (below 0.001).
  return formatValue(x, "small");
}

/** Dollars per year of healthy life, from years per $1,000. */
export function formatCostPerYear(x: number): string {
  if (!Number.isFinite(x) || x <= 0) return "—";
  const usd = 1000 / x;
  return `$${usd >= 100 ? Math.round(usd).toLocaleString("en-US") : usd >= 1 ? usd.toPrecision(2) : usd.toFixed(2)}`;
}

/** Typed values, in the units the value is shown in (percent as 4 for 4%), may go past the slider's
 * ends; the slider then sits at its end. Negative values never make sense here, and a log-scale
 * value must stay above zero. */
export function parseTyped(text: string, format: ResolvedRow["format"], log: boolean): number | undefined {
  const n = Number(text.replace(/[%×x,\s]/gi, ""));
  if (!text.trim() || !Number.isFinite(n)) return undefined;
  const v = format === "percent" ? n / 100 : n;
  return v < 0 || (log && v === 0) ? undefined : v;
}

/** A reader's typed value for one of a model's numbers, in its terms: "35%" is 0.35, "$1,200" is 1200. */
export function parseEdit(text: string, format?: ResolvedRow["format"]): number | undefined {
  const n = Number(text.replace(/[$%×x,\s]/gi, ""));
  if (!text.trim() || !Number.isFinite(n)) return undefined;
  return format === "percent" ? n / 100 : n;
}

/** A value as typed into a field: the number shown, without its unit signs ("1.7" for 1.7%,
 * "49000" for 49,000). Seeding a field with it means an unchanged field reads as it looks. */
export function editText(x: number, format: ResolvedRow["format"] = "number"): string {
  if (!Number.isFinite(x)) return "";
  const shown = format === "percent" ? x * 100 : x;
  if (format === "integer") return String(Math.round(shown));
  return String(Number(shown.toPrecision(SIG)));
}

/** A model's name in plain words: evaluators' file names carry spreadsheet jargon ("CEA", "BOTEC",
 * version numbers, "[June 2024]") that means nothing to most readers. Two models' plain names can be
 * the same (versions 1 and 2), so lists show them with their date or evaluator. */
export function plainModelName(name: string): string {
  const s = name
    .replace(/\s*\(CEA\)/g, "")
    .replace(/_/g, " ")
    // A spreadsheet copy's leftovers: "Copy of", "(GiveWell copy)", "[Borno copy]", "[Copy for …]".
    .replace(/\bCopy of\s+/gi, "")
    .replace(/\s*\((?:GiveWell )?copy\)/gi, "")
    .replace(/\[\s*copy\s+(?:for\s+)?/gi, "[")
    .replace(/\s+copy\s*\]/gi, "]")
    // A note in brackets before the name reads after it.
    .replace(/^\s*(\[[^\]]*\])\s*(.+)$/, "$2 $1")
    // A date in brackets reads as a date: "[July 2024]" → ", July 2024".
    .replace(/\s*\[((?:(?:\w+ )?(?:\d{1,2}, )?)?(?:19|20)\d\d)\]/g, ", $1")
    .replace(/(?<![A-Za-z])BOTECs(?![A-Za-z])/g, "rough estimates")
    .replace(/(?<![A-Za-z])BOTEC(?![A-Za-z])/g, "rough estimate")
    .replace(/(?<![A-Za-z])CEA(?![A-Za-z])/g, "cost-effectiveness analysis")
    .replace(/,?\s*\(?\b(?:version|ver\.?|v)\s?\d+(?:\.\d+)*\)?/gi, "")
    // A dash left with nothing after it but a bracket ("— (Ondo grant…)" once the version is gone).
    .replace(/\s+[—–-]\s*(?=[([]|$)/g, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,)\]])/g, "$1")
    .trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** "GiveWell's", "Animal Charity Evaluators'", "charityevals'". */
export const possessive = (name: string) => (name.endsWith("s") ? `${name}'` : `${name}'s`);
