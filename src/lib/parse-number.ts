// Reads a number a visitor typed, in English ("1,000.50") or in German, Dutch or French ("1.000,50",
// "1 000,50", Swiss "1'000.50"). Spaces, apostrophes and underscores always group digits. With both a dot
// and a comma, the last is the decimal mark. With one kind used more than once, it groups. Used once, it is
// a decimal mark unless exactly three digits follow; then the language decides ("1,000" in English, "1.000"
// in German, Dutch and French are a thousand).
// A leading minus is kept, so a loss typed as income reaches the rules as a loss (no relief), not as income.
export function parseNumber(text: string, decimalComma = false): number | undefined {
  const negative = /^\s*[-−]/.test(text);
  const t = text.trim().replace(/[\s'’_]/g, "").replace(/[^\d.,]/g, "");
  if (!/\d/.test(t)) return undefined;
  const dot = t.lastIndexOf(".");
  const comma = t.lastIndexOf(",");
  let decimal: "." | "," | undefined;
  if (dot >= 0 && comma >= 0) decimal = dot > comma ? "." : ",";
  else {
    const mark = dot >= 0 ? "." : comma >= 0 ? "," : undefined;
    if (mark && t.split(mark).length === 2) {
      const after = t.length - t.indexOf(mark) - 1;
      const grouping = decimalComma ? "." : ",";
      decimal = after === 3 && mark === grouping ? undefined : mark;
    }
  }
  const [whole, frac = ""] = decimal ? [t.slice(0, t.lastIndexOf(decimal)), t.slice(t.lastIndexOf(decimal) + 1)] : [t, ""];
  const v = Number(`${whole.replace(/[.,]/g, "") || "0"}.${frac.replace(/[.,]/g, "") || "0"}`);
  return Number.isFinite(v) ? (negative ? -v : v) : undefined;
}

// Countries with a calculator whose own convention is a decimal comma ("1.000,50"); the rest write "1,000.50".
const DECIMAL_COMMA = new Set(["DE", "AT", "NL", "BE", "FR", "ES", "IT", "NO", "DK", "SE", "FI", "PT", "PL", "CZ", "EE", "LV"]);
export const writesDecimalComma = (country: string) => DECIMAL_COMMA.has(country.toUpperCase());
