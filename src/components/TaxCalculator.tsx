// The tax calculator on a country's giving hub (/give/<country>): the visitor types a gift and, where the
// country's rule needs them, picks a rate, a filing status or kind of gift and gives an income; the line
// below says what the gift costs after tax relief and, where the charity claims a top-up (Gift Aid, the
// Irish scheme), what it receives. Only for countries whose rule has been checked (src/lib/tax-relief.ts);
// an estimate, with the rule's assumptions, limits and the authority's own pages under it.
import { useId, useMemo, useState } from "react";
import { taxRule, type Flag, type TaxRule } from "../lib/tax-relief";
import { trackTaxCalc } from "../lib/analytics";
import { parseNumber, writesDecimalComma } from "../lib/parse-number";
import "./tax-calc.css";

/** The calculator's own words. */
type Words = {
  heading: string;
  intro: (year: string) => string;
  gift: string;
  incomeOptional: string;
  incomeNeeded: string;
  result: (gift: string, cost: string, relief: string) => string;
  noRelief: (gift: string) => string;
  same: (gift: string) => string;
  toCharity: (amount: string) => string;
  flag: (f: Flag, money: (x: number) => string) => string;
  more: string;
  rule: string;
  limits: string;
  assumptions: string;
  sources: string;
  checked: (date: string) => string;
  estimate: string;
};

const EN: Words = {
  heading: "What a gift costs after tax",
  intro: (year) => `An estimate under the rules for ${year}, as the tax authority's own pages state them.`,
  gift: "Your gift",
  incomeOptional: "optional",
  incomeNeeded: "Enter your income to see the estimate for this kind of gift.",
  result: (gift, cost, relief) => `A gift of ${gift} costs you about ${cost}, after ${relief} of tax relief.`,
  noRelief: (gift) => `A gift of ${gift} gets no tax relief here, so it costs you ${gift}.`,
  same: (gift) => `A gift of ${gift} costs you ${gift}.`,
  toCharity: (amount) => `The charity receives about ${amount}.`,
  flag: (f, money) =>
    f.kind === "cap"
      ? `Only ${money(f.at ?? 0)} of it counts this year: the cap.`
      : f.kind === "floor"
        ? `The first ${money(f.at ?? 0)} of your gifts this year gets no relief.`
        : f.kind === "minimum"
          ? `Gifts below ${money(f.at ?? 0)} get no relief.`
          : "Without your income, the cap and floor are left out.",
  more: "The rule, its limits and sources",
  rule: "The rule",
  limits: "Limits and conditions",
  assumptions: "What this estimate assumes",
  sources: "Sources",
  checked: (date) => `Checked against these pages on ${date}. Tax rules change and your own situation may differ: this is not tax advice.`,
  estimate: "Estimate",
};

export const WORDS = { en: EN } as const;
export type CalcLang = keyof typeof WORDS;


export default function TaxCalculator({ country, lang = "en", checkedText }: { country: string; lang?: CalcLang; checkedText: string }) {
  const rule = taxRule(country) as TaxRule | undefined;
  const w = WORDS[lang];
  // "1.000" is a thousand where the language or the country writes a decimal comma.
  const parse = (t: string) => parseNumber(t, lang !== "en" || writesDecimalComma(country));
  const id = useId();
  const locale = lang === "en" ? "en-GB" : lang;
  const money = useMemo(() => {
    if (!rule) return (x: number) => String(x);
    const f = new Intl.NumberFormat(locale, { style: "currency", currency: rule.currency, maximumFractionDigits: 2, minimumFractionDigits: 0 });
    return (x: number) => f.format(Math.round(x * 100) / 100);
  }, [rule, locale]);

  const [amountText, setAmountText] = useState(String(rule?.start ?? 100));
  const [option, setOption] = useState(rule?.options?.default);
  const [rateId, setRateId] = useState(rule?.rate?.kind === "choice" ? rule.rate.default : undefined);
  const [rateText, setRateText] = useState(rule?.rate?.kind === "free" ? String(rule.rate.default) : "");
  const [incomeText, setIncomeText] = useState("");
  if (!rule) return null;

  const amount = Math.max(0, parse(amountText) ?? 0);
  const income = parse(incomeText);
  const rate =
    rule.rate?.kind === "choice"
      ? rule.rate.choices.find((c) => c.id === rateId)?.value
      : rule.rate?.kind === "free"
        ? Math.min(100, Math.max(0, parse(rateText) ?? 0)) / 100
        : undefined;
  const res = rule.compute({ amount, rate, income, option });
  // What shapes the rule, for analytics: the option, then the rate band (never the income).
  const detail = [option, rule.rate?.kind === "choice" ? rateId : undefined].filter(Boolean).join(":");
  const changed = (next: { amount?: number; detail?: string }) => trackTaxCalc(country, next.detail ?? detail, next.amount ?? amount);

  const needsIncome = res.flags.some((f) => f.kind === "income") && rule.income?.required;
  return (
    <section className="tax-calc" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{w.heading}</h2>
      <p className="tax-intro small">{w.intro(rule.taxYear)}</p>
      <div className="tax-fields">
        <label className="tax-field">
          <span>{w.gift}</span>
          <input
            inputMode="decimal"
            autoComplete="off"
            value={amountText}
            onChange={(e) => {
              setAmountText(e.target.value);
              const v = parse(e.target.value);
              if (v !== undefined) changed({ amount: Math.max(0, v) });
            }}
          />
        </label>
        {rule.options && (
          <label className="tax-field">
            <span>{rule.options.label}</span>
            <select
              value={option}
              onChange={(e) => {
                setOption(e.target.value);
                changed({ detail: [e.target.value, rule.rate?.kind === "choice" ? rateId : undefined].filter(Boolean).join(":") });
              }}
            >
              {rule.options.choices.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        )}
        {rule.rate?.kind === "choice" && (
          <label className="tax-field">
            <span>{rule.rate.label}</span>
            <select
              value={rateId}
              onChange={(e) => {
                setRateId(e.target.value);
                changed({ detail: [option, e.target.value].filter(Boolean).join(":") });
              }}
            >
              {rule.rate.choices.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        )}
        {rule.rate?.kind === "free" && (
          <label className="tax-field tax-narrow">
            <span>{rule.rate.label}</span>
            <input inputMode="decimal" autoComplete="off" value={rateText} onChange={(e) => setRateText(e.target.value)} />
          </label>
        )}
        {rule.income && (
          <label className="tax-field">
            <span>
              {rule.income.label}
              {!rule.income.required && <span className="tax-opt"> ({w.incomeOptional})</span>}
            </span>
            <input inputMode="decimal" autoComplete="off" value={incomeText} onChange={(e) => setIncomeText(e.target.value)} />
          </label>
        )}
      </div>
      <div className="tax-result" aria-live="polite">
        <span className="tax-badge">{w.estimate}</span>
        {needsIncome ? (
          <p>{w.incomeNeeded}</p>
        ) : (
          <p>
            {res.relief > 0 ? w.result(money(amount), money(res.cost), money(res.relief)) : res.toCharity > amount ? w.same(money(amount)) : w.noRelief(money(amount))}
            {res.toCharity > amount && <> {w.toCharity(money(res.toCharity))}</>}
            {res.flags
              .filter((f) => f.kind !== "income" || !rule.income?.required)
              .map((f, i) => (
                <span key={i}> {w.flag(f, money)}</span>
              ))}
          </p>
        )}
      </div>
      <details className="tax-more">
        <summary>{w.more}</summary>
        <h3>{w.rule}</h3>
        <p>{rule.rule}</p>
        <h3>{w.limits}</h3>
        <ul>
          {rule.limits.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h3>{w.assumptions}</h3>
        <ul>
          {rule.assumptions.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h3>{w.sources}</h3>
        <ul>
          {rule.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} rel="noopener" data-track-kind="tax-source">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
        <p className="small">{w.checked(checkedText)}</p>
      </details>
    </section>
  );
}
