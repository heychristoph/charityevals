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
  /** The gift costs no less, but the charity gets more (Gift Aid at basic rate). */
  boosted: (gift: string, amount: string) => string;
  toCharity: (amount: string) => string;
  flag: (f: Flag, money: (x: number) => string) => string;
  more: string;
  rule: string;
  limits: string;
  assumptions: string;
  sources: string;
  checked: (date: string) => string;
};

const EN: Words = {
  heading: "What a gift costs after tax",
  intro: (year) => `An estimate under the rules for ${year}, as the tax authority's own pages state them.`,
  gift: "Your gift",
  incomeOptional: "optional",
  incomeNeeded: "Enter your income to see the estimate for this kind of gift.",
  result: (gift, cost, relief) => `A gift of ${gift} costs you about ${cost}, after ${relief} of tax relief.`,
  noRelief: (gift) => `A gift of ${gift} gets no tax relief here, so it costs you ${gift}.`,
  boosted: (gift, amount) => `Your ${gift} reaches the charity as about ${amount}: the tax you already paid on it is added, at no cost to you.`,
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
};

const DE: Words = {
  heading: "Was eine Spende nach Steuern kostet",
  intro: (year) => `Eine Schätzung nach den Regeln für ${year}, wie die Steuerverwaltung sie auf ihren eigenen Seiten angibt.`,
  gift: "Ihre Spende",
  incomeOptional: "optional",
  incomeNeeded: "Geben Sie Ihr Einkommen ein, um die Schätzung für diese Art von Spende zu sehen.",
  result: (gift, cost, relief) => `Eine Spende von ${gift} kostet Sie etwa ${cost}, nach ${relief} Steuerersparnis.`,
  noRelief: (gift) => `Eine Spende von ${gift} bringt hier keine Steuerersparnis, sie kostet Sie also ${gift}.`,
  boosted: (gift, amount) => `Ihre ${gift} kommen bei der Organisation als etwa ${amount} an: Die darauf schon gezahlte Steuer wird ohne Kosten für Sie hinzugefügt.`,
  toCharity: (amount) => `Die Organisation erhält etwa ${amount}.`,
  flag: (f, money) =>
    f.kind === "cap"
      ? `Davon zählen in diesem Jahr nur ${money(f.at ?? 0)}: die Höchstgrenze.`
      : f.kind === "floor"
        ? `Die ersten ${money(f.at ?? 0)} Ihrer Spenden in diesem Jahr bringen keine Ersparnis.`
        : f.kind === "minimum"
          ? `Spenden unter ${money(f.at ?? 0)} bringen keine Ersparnis.`
          : "Ohne Ihr Einkommen bleibt die Höchstgrenze außen vor.",
  more: "Die Regel, ihre Grenzen und Quellen",
  rule: "Die Regel",
  limits: "Grenzen und Bedingungen",
  assumptions: "Was diese Schätzung annimmt",
  sources: "Quellen",
  checked: (date) => `Am ${date} mit diesen Seiten abgeglichen. Steuerregeln ändern sich, und Ihre eigene Lage kann anders sein: Dies ist keine Steuerberatung.`,
};

const NL: Words = {
  heading: "Wat een gift kost na belasting",
  intro: (year) => `Een schatting volgens de regels voor ${year}, zoals de belastingdienst ze op zijn eigen site beschrijft.`,
  gift: "Je gift",
  incomeOptional: "optioneel",
  incomeNeeded: "Vul je drempelinkomen in om de schatting voor dit soort gift te zien.",
  result: (gift, cost, relief) => `Een gift van ${gift} kost je ongeveer ${cost}, na ${relief} belastingvoordeel.`,
  noRelief: (gift) => `Een gift van ${gift} levert hier geen belastingvoordeel op, dus hij kost je ${gift}.`,
  boosted: (gift, amount) => `Je ${gift} komt bij het goede doel aan als ongeveer ${amount}: de belasting die je er al over betaalde wordt toegevoegd, zonder kosten voor jou.`,
  toCharity: (amount) => `Het goede doel ontvangt ongeveer ${amount}.`,
  flag: (f, money) =>
    f.kind === "cap"
      ? `Hiervan telt dit jaar maar ${money(f.at ?? 0)} mee: het maximum.`
      : f.kind === "floor"
        ? `De eerste ${money(f.at ?? 0)} van je giften dit jaar is niet aftrekbaar (de drempel).`
        : f.kind === "minimum"
          ? `Giften onder ${money(f.at ?? 0)} leveren geen voordeel op.`
          : "Zonder je inkomen blijven het maximum en de drempel buiten beschouwing.",
  more: "De regel, de grenzen en de bronnen",
  rule: "De regel",
  limits: "Grenzen en voorwaarden",
  assumptions: "Wat deze schatting aanneemt",
  sources: "Bronnen",
  checked: (date) => `Op ${date} met deze pagina’s vergeleken. Belastingregels veranderen en jouw situatie kan anders zijn: dit is geen belastingadvies.`,
};

const FR: Words = {
  heading: "Ce que coûte un don après impôt",
  intro: (year) => `Une estimation selon les règles pour ${year}, telles que l’administration fiscale les présente sur ses propres pages.`,
  gift: "Votre don",
  incomeOptional: "facultatif",
  incomeNeeded: "Indiquez votre revenu pour voir l’estimation pour ce type de don.",
  result: (gift, cost, relief) => `Un don de ${gift} vous coûte environ ${cost}, après ${relief} de réduction d’impôt.`,
  noRelief: (gift) => `Un don de ${gift} n’ouvre ici droit à aucun avantage fiscal : il vous coûte donc ${gift}.`,
  boosted: (gift, amount) => `Vos ${gift} arrivent à l’organisation comme environ ${amount} : l’impôt déjà payé dessus est ajouté, sans coût pour vous.`,
  toCharity: (amount) => `L’organisation reçoit environ ${amount}.`,
  flag: (f, money) =>
    f.kind === "cap"
      ? `Seuls ${money(f.at ?? 0)} sont retenus cette année : le plafond.`
      : f.kind === "floor"
        ? `Les premiers ${money(f.at ?? 0)} de vos dons de l’année n’ouvrent droit à rien.`
        : f.kind === "minimum"
          ? `Les dons de moins de ${money(f.at ?? 0)} n’ouvrent droit à rien.`
          : "Sans votre revenu, le plafond n’est pas pris en compte.",
  more: "La règle, ses limites et ses sources",
  rule: "La règle",
  limits: "Limites et conditions",
  assumptions: "Ce que suppose cette estimation",
  sources: "Sources",
  checked: (date) => `Vérifié par rapport à ces pages le ${date}. Les règles fiscales changent et votre situation peut être différente : ceci n’est pas un conseil fiscal.`,
};

export const WORDS = { en: EN, de: DE, nl: NL, fr: FR } as const;
export type CalcLang = keyof typeof WORDS;


export default function TaxCalculator({ country, lang = "en", checkedText }: { country: string; lang?: CalcLang; checkedText: string }) {
  const rule = taxRule(country) as TaxRule | undefined;
  const w = WORDS[lang];
  // "1.000" is a thousand where the language or the country writes a decimal comma.
  const parse = (t: string) => parseNumber(t, lang !== "en" || writesDecimalComma(country));
  // The rule's own words in this language, where it has them; English otherwise.
  const rw = lang === "en" ? undefined : rule?.words?.[lang];
  const label = (id: string, en: string) => rw?.choices?.[id] ?? en;
  const id = useId();
  // In English, the country's own English locale, so a dollar reads "$500" where it is the local currency.
  const locale = lang === "en" ? ({ US: "en-US", CA: "en-CA", NZ: "en-NZ", IE: "en-IE" } as Record<string, string>)[country] ?? "en-GB" : lang;
  const money = useMemo(() => {
    if (!rule) return (x: number) => String(x);
    // Whole amounts without decimals; any other with both cent digits (€3,685.40, not €3,685.4).
    const whole = new Intl.NumberFormat(locale, { style: "currency", currency: rule.currency, maximumFractionDigits: 0 });
    const cents = new Intl.NumberFormat(locale, { style: "currency", currency: rule.currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (x: number) => {
      const v = Math.round(x * 100) / 100;
      return Number.isInteger(v) ? whole.format(v) : cents.format(v);
    };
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
      <p className="tax-intro small">{w.intro(rw?.taxYear ?? rule.taxYear)}</p>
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
            <span>{rw?.optionsLabel ?? rule.options.label}</span>
            <select
              value={option}
              onChange={(e) => {
                setOption(e.target.value);
                changed({ detail: [e.target.value, rule.rate?.kind === "choice" ? rateId : undefined].filter(Boolean).join(":") });
              }}
            >
              {rule.options.choices.map((c) => (
                <option key={c.id} value={c.id}>
                  {label(c.id, c.label)}
                </option>
              ))}
            </select>
          </label>
        )}
        {rule.rate?.kind === "choice" && (
          <label className="tax-field">
            <span>{rw?.rateLabel ?? rule.rate.label}</span>
            <select
              value={rateId}
              onChange={(e) => {
                setRateId(e.target.value);
                changed({ detail: [option, e.target.value].filter(Boolean).join(":") });
              }}
            >
              {rule.rate.choices.map((c) => (
                <option key={c.id} value={c.id}>
                  {label(c.id, c.label)}
                </option>
              ))}
            </select>
          </label>
        )}
        {rule.rate?.kind === "free" && (
          <label className="tax-field tax-narrow">
            <span>{rw?.rateLabel ?? rule.rate.label}</span>
            <input inputMode="decimal" autoComplete="off" value={rateText} onChange={(e) => setRateText(e.target.value)} />
          </label>
        )}
        {rule.income && (
          <label className="tax-field">
            <span>
              {rw?.incomeLabel ?? rule.income.label}
              {!rule.income.required && <span className="tax-opt"> ({w.incomeOptional})</span>}
            </span>
            <input inputMode="decimal" autoComplete="off" value={incomeText} onChange={(e) => setIncomeText(e.target.value)} />
          </label>
        )}
      </div>
      <div className="tax-result" aria-live="polite">
        {needsIncome ? (
          <p>{w.incomeNeeded}</p>
        ) : (
          <p>
            {res.relief > 0 ? (
              <>
                {w.result(money(amount), money(res.cost), money(res.relief))}
                {res.toCharity > amount && <> {w.toCharity(money(res.toCharity))}</>}
              </>
            ) : res.toCharity > amount ? (
              w.boosted(money(amount), money(res.toCharity))
            ) : (
              w.noRelief(money(amount))
            )}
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
        <p>{rw?.rule ?? rule.rule}</p>
        <h3>{w.limits}</h3>
        <ul>
          {(rw?.limits ?? rule.limits).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h3>{w.assumptions}</h3>
        <ul>
          {(rw?.assumptions ?? rule.assumptions).map((t) => (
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
