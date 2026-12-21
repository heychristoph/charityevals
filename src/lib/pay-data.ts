// The rows and correlations of /data/pay-and-overhead and its CSV, from the library at build time: every
// charity's Form 990 and its figure as the rankings show it at the default values. Build time only.
import { charityHref, lib } from "./data";
import { assumptionValues } from "../engine/model";
import { rankingsAt } from "./use-results";
import { causesWithEnough, correlate, counted, payRows, study, type Correlation, type MeasureId, type PayRow } from "./pay-and-results";
import { filingYear } from "./form-990";

export const PAY_PAGE = "/data/pay-and-overhead";

export interface PayData {
  rows: PayRow[];
  /** Charities with a Form 990 but no figure on the rankings: left out. */
  unranked: number;
  all: Record<MeasureId, Correlation | undefined>;
  byCause: { cause: string; s: Record<MeasureId, Correlation | undefined> }[];
  /** Pay in dollars against total spending: how much of pay is size. */
  payVsSize?: Correlation;
}

let cached: PayData | undefined;

export function payData(): PayData {
  if (cached) return cached;
  const results = new Map(rankingsAt(assumptionValues(lib.assumptions)).results.map((r) => [r.charity.id, r]));
  const filers = [...lib.charities.values()].filter((c) => c.form_990);
  const rows = payRows(filers, (id) => results.get(id), (id) => charityHref(lib, id) ?? `/${id}`).sort((a, b) => b.central - a.central);
  const paid = counted(rows).filter((r) => r.pay !== undefined);
  cached = {
    rows,
    unranked: filers.length - rows.length,
    all: study(rows),
    byCause: causesWithEnough(rows).map((cause) => ({ cause, s: study(rows.filter((r) => r.cause === cause)) })),
    payVsSize: correlate(paid.map((r) => r.pay!), paid.map((r) => r.total)),
  };
  return cached;
}

const csvCell = (v: unknown) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** The page's table as CSV: one row per charity. */
export function payCsv(): string {
  const head = ["charity", "name", "cause", "ein", "filing_year", "period_end", "filing_url", "total_spending_usd", "programme_usd", "management_usd", "fundraising_usd", "ceo_title", "ceo_pay_usd", "ceo_pay_share", "programme_share", "estimate", "low", "high", "page"];
  const lines = payData().rows.map((r) =>
    [r.id, r.name, r.cause, r.form.ein, filingYear(r.form), r.form.period_end, r.form.url, r.form.total, r.form.programme, r.form.management, r.form.fundraising, r.form.top_pay?.title, r.pay, r.payShare, r.programmeShare, r.central, r.low, r.high, r.href.startsWith("/") ? `https://charityevals.org${r.href}` : r.href].map(csvCell).join(","),
  );
  return [head.join(","), ...lines].join("\n") + "\n";
}
