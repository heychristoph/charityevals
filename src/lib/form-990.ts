// "Where the money goes" on a US charity's page: its latest Form 990 as filed (charities/<id>.json
// `form_990`, written by scripts/form-990.py). Plain figures, each from the one linked filing.
import type { Charity } from "../engine/schema";

export type Form990 = NonNullable<Charity["form_990"]>;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The filing's year as a reader says it: "2024" for a calendar year, "the year to June 2025" otherwise. */
export function filingYear(f: Pick<Form990, "period_end">): string {
  const [y, m, d] = f.period_end.split("-").map(Number);
  return m === 12 && d === 31 ? String(y) : `the year to ${MONTHS[m - 1]} ${y}`;
}

/** Dollars as filed: whole dollars, grouped. */
export function dollars(x: number): string {
  return `$${Math.round(x).toLocaleString("en-US")}`;
}

/** A share of spending: whole percents, two significant figures below 1% (0.42%), "0%" only for nothing. */
export function share(part: number, total: number): string {
  const s = (part / total) * 100;
  if (s === 0) return "0%";
  if (s < 1) return `${Number(s.toPrecision(2))}%`;
  return `${Math.round(s)}%`;
}

const ACRONYMS = new Set(["CEO", "COO", "CFO", "CTO", "CDO", "CPO", "CERO", "ED", "US", "USA", "II", "III", "IV", "LLC", "AI", "UK"]);
const SMALL = new Set(["and", "of", "the", "as", "for", "to", "at", "in", "on", "from", "until", "thru", "through"]);

/** A title the filing gives in capitals, in ordinary case ("PRESIDENT & CEO AS OF 7/1/2024" reads
 * "President & CEO as of 7/1/2024"); one in mixed case is left as filed. */
export function unshout(s: string): string {
  if (s !== s.toUpperCase() || !/[A-Z]/.test(s)) return s;
  let first = true;
  return s.replace(/[A-Za-z][A-Za-z']*/g, (w) => {
    const out = ACRONYMS.has(w) ? w : !first && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : (w[0] + w.slice(1).toLowerCase()).replace(/^Mc([a-z])/, (_, c: string) => "Mc" + c.toUpperCase());
    first = false;
    return out;
  });
}

export interface MoneyRow {
  label: string;
  /** A line under the label: the top executive's title as filed. */
  note?: string;
  amount: string;
  share?: string;
}

/** The section's rows: total spending, its three parts, and the top executive's pay. */
export function moneyRows(f: Form990): MoneyRow[] {
  const rows: MoneyRow[] = [
    { label: "Total spending", amount: dollars(f.total) },
    { label: "Programmes", amount: dollars(f.programme), share: share(f.programme, f.total) },
    { label: "Management and general", amount: dollars(f.management), share: share(f.management, f.total) },
    { label: "Fundraising", amount: dollars(f.fundraising), share: share(f.fundraising, f.total) },
  ];
  if (f.top_pay)
    rows.push({
      label: "Top executive's pay",
      note: unshout(f.top_pay.title),
      amount: dollars(f.top_pay.total),
      share: share(f.top_pay.total, f.total),
    });
  return rows;
}
