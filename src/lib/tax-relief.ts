// What a gift costs after tax relief, per country, for the calculator on the country giving hubs
// (src/components/TaxCalculator.tsx, /give/<country>, docs/giving.md). One rule per country, each checked
// against the tax authority's own pages on the date in `checked`, with the tax year it is for, the pages
// it comes from, its caps and the assumptions the estimate makes. A hub whose country has no rule here
// shows no calculator: we would rather show nothing than a guess.
//
// Every figure is an estimate for one gift on its own: the visitor's other gifts that year, their other
// deductions and a top-up from a state, province or church tax are left out unless a rule says otherwise.
// The worked examples in tax-relief.test.ts come from the same pages where they give one.

/** A choice the visitor makes (a marginal rate, a filing status, a kind of gift). */
export type Choice = { id: string; label: string; value?: number };

export type TaxInput = {
  /** The gift, in the country's currency. */
  amount: number;
  /** The visitor's marginal rate as a fraction (0.4), where the rule needs one. */
  rate?: number;
  /** The visitor's yearly income in the measure the rule names (`income.label`), if they gave it. */
  income?: number;
  /** The option picked, where the rule has options (US: itemising or not; NL: ordinary or periodic gift). */
  option?: string;
};

export type TaxResult = {
  /** What the gift costs the donor after relief. */
  cost: number;
  /** The relief: tax back, a credit or a reduction. */
  relief: number;
  /** What the charity (or the organisation passing it on) receives, with any top-up the charity claims. */
  toCharity: number;
  /** The part of the gift that counts for relief, where a cap or floor makes it less than the gift. */
  counted?: number;
  /** Why the relief is less than it might be, for the calculator's note. */
  flags: Flag[];
};

/** `cap`: a cap on what counts this year (`at`); `floor`: the first `at` of gifts gets no relief;
 * `minimum`: below the minimum `at`, no relief; `income`: the rule needs the visitor's income to say. */
export type Flag = { kind: "cap" | "floor" | "minimum" | "income"; at?: number };

/** A rule's words in another language, for a translated hub (src/lib/hub-i18n.ts): the same fields as the
 * English, and the labels of its choices by id. Anything left out shows in English. */
export type RuleWords = {
  taxYear: string;
  rule: string;
  limits: string[];
  assumptions: string[];
  rateLabel?: string;
  incomeLabel?: string;
  optionsLabel?: string;
  choices?: Record<string, string>;
};

export type TaxRule = {
  country: string;
  currency: string;
  /** The tax year the rule is for, in words. */
  taxYear: string;
  /** When the rule was compared with its sources (YYYY-MM-DD). */
  checked: string;
  /** The tax authority's own pages, first the one that states the rule. */
  sources: { title: string; url: string }[];
  /** The rule in plain words. */
  rule: string;
  /** Caps, floors and conditions. */
  limits: string[];
  /** What the estimate assumes. */
  assumptions: string[];
  /** The visitor's marginal rate: picked from a list, typed in, or not needed. */
  rate?: { kind: "choice"; label: string; choices: Choice[]; default: string } | { kind: "free"; label: string; default: number };
  /** The visitor's income, for a cap or floor: optional unless `required`. */
  income?: { label: string; required?: boolean };
  /** Options the rule depends on (filing status, kind of gift). */
  options?: { label: string; choices: Choice[]; default: string };
  /** A gift to start with, in the currency. */
  start: number;
  /** The rule in the languages of the hub's translations. */
  words?: Partial<Record<"de" | "nl" | "fr", RuleWords>>;
  compute(i: TaxInput): TaxResult;
};

const CHECKED = "2026-12-21";
const round2 = (x: number) => Math.round(x * 100) / 100;

/** A deduction from taxable income: relief = counted × rate. */
function deduction(amount: number, counted: number, rate: number, flags: Flag[]): TaxResult {
  const relief = round2(Math.max(0, counted) * rate);
  return { cost: round2(amount - relief), relief, toCharity: amount, counted: counted < amount ? Math.max(0, counted) : undefined, flags };
}

/** Caps `amount` at `share` of `income` if the visitor gave one. */
function capped(amount: number, share: number, income: number | undefined, flags: Flag[]): number {
  // An income of 0 is an answer, not a blank: it caps the gift at nothing.
  if (income === undefined || !Number.isFinite(income)) return amount;
  const cap = Math.max(0, income) * share;
  if (amount > cap) {
    flags.push({ kind: "cap", at: round2(cap) });
    return cap;
  }
  return amount;
}

// United Kingdom (England, Wales and Northern Ireland rates): Gift Aid. The charity claims basic-rate tax
// on the gift grossed up (gift × 100/80); a higher- or additional-rate taxpayer claims back the difference
// between their rate and the basic rate on the grossed-up gift (HS342).
const GB: TaxRule = {
  country: "GB",
  currency: "GBP",
  taxYear: "6 April 2026 to 5 April 2027",
  checked: CHECKED,
  sources: [
    { title: "HMRC, HS342 Charitable giving (2026)", url: "https://www.gov.uk/government/publications/charitable-giving-hs342-self-assessment-helpsheet/hs342-charitable-giving-2026" },
    { title: "GOV.UK, Gift Aid", url: "https://www.gov.uk/donating-to-charity/gift-aid" },
    { title: "GOV.UK, Income Tax rates and bands", url: "https://www.gov.uk/income-tax-rates" },
  ],
  rule: "With Gift Aid the charity claims 25p for every £1 you give (your gift grossed up by 100/80, at the 20% basic rate). If you pay tax at 40% or 45%, you claim back the difference between your rate and 20% on the grossed-up gift, through Self Assessment or your tax code.",
  limits: [
    "Your Gift Aid gifts can't be more than 4 times the Income Tax or Capital Gains Tax you paid that tax year.",
    "You must give the charity, or the organisation passing the gift on, a Gift Aid declaration.",
  ],
  assumptions: [
    "Rates for England, Wales and Northern Ireland; Scotland has its own rates and bands, not covered here.",
    "The route claims Gift Aid on your gift.",
  ],
  rate: {
    kind: "choice",
    label: "Your Income Tax rate",
    default: "basic",
    choices: [
      { id: "none", label: "I don't pay UK Income Tax", value: 0 },
      { id: "basic", label: "Basic rate, 20%", value: 0.2 },
      { id: "higher", label: "Higher rate, 40%", value: 0.4 },
      { id: "additional", label: "Additional rate, 45%", value: 0.45 },
    ],
  },
  start: 100,
  compute({ amount, rate = 0.2 }) {
    if (rate <= 0) return { cost: amount, relief: 0, toCharity: amount, flags: [] };
    const gross = (amount * 100) / 80;
    const relief = round2(gross * Math.max(0, rate - 0.2));
    return { cost: round2(amount - relief), relief, toCharity: round2(gross), flags: [] };
  },
};

// United States, tax year 2026: from 2026 a non-itemiser deducts up to $1,000 ($2,000 joint) of cash gifts;
// an itemiser deducts gifts above 0.5% of AGI, up to 60% of AGI for cash to public charities, and in the
// 37% bracket the overall limit on itemised deductions cuts them by 5.4% (Pub. 505 worksheet 2-6).
const US_RATES = [0.1, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
const US: TaxRule = {
  country: "US",
  currency: "USD",
  taxYear: "2026 (returns filed in 2027)",
  checked: CHECKED,
  sources: [
    { title: "IRS, IR-2026-135: charitable deduction for taxpayers who do not itemize", url: "https://www.irs.gov/newsroom/irs-reminder-permanent-charitable-contribution-deduction-begins-for-returns-filed-next-year-for-taxpayers-who-do-not-itemize" },
    { title: "IRS, Publication 505 (2026): 0.5% floor, overall limitation, tax rate schedules", url: "https://www.irs.gov/pub/irs-pdf/p505.pdf" },
    { title: "IRS, Publication 526: limit of 60% of AGI for cash gifts", url: "https://www.irs.gov/pub/irs-pdf/p526.pdf" },
  ],
  rule: "Gifts to a US charity reduce your federal taxable income. If you take the standard deduction, from 2026 you can deduct up to $1,000 of cash gifts ($2,000 married filing jointly). If you itemize, you deduct the gifts that are more than 0.5% of your adjusted gross income (AGI). Your tax falls by the deduction times your marginal rate.",
  limits: [
    "Itemizing: only gifts above 0.5% of AGI count, and cash gifts to public charities count up to 60% of AGI (more carries forward).",
    "Itemizing in the 37% bracket: itemized deductions are cut by up to 5.4%, so a dollar deducted saves about 35 cents.",
    "Standard deduction: cash only; gifts to donor-advised funds and supporting organizations don't count.",
  ],
  assumptions: [
    "Federal income tax only; state income tax is left out.",
    "All your gifts this year are this one; other gifts use up the same floor and caps.",
  ],
  options: {
    label: "How you file",
    default: "standard-single",
    choices: [
      { id: "standard-single", label: "Standard deduction" },
      { id: "standard-joint", label: "Standard deduction, married filing jointly" },
      { id: "itemize", label: "I itemize deductions" },
    ],
  },
  rate: {
    kind: "choice",
    label: "Your federal tax bracket",
    default: "22",
    choices: US_RATES.map((r) => ({ id: String(Math.round(r * 100)), label: `${Math.round(r * 100)}%`, value: r })),
  },
  income: { label: "Your adjusted gross income (AGI), if you itemize" },
  start: 500,
  compute({ amount, rate = 0.22, income, option = "standard-single" }) {
    const flags: Flag[] = [];
    if (option !== "itemize") {
      const cap = option === "standard-joint" ? 2000 : 1000;
      if (amount > cap) flags.push({ kind: "cap", at: cap });
      return deduction(amount, Math.min(amount, cap), rate, flags);
    }
    let counted = amount;
    // A loss (AGI below zero) is an answer too: the 60% cap is then nothing.
    if (income !== undefined && Number.isFinite(income)) {
      const floor = Math.max(0, income) * 0.005;
      flags.push({ kind: "floor", at: round2(floor) });
      counted = capped(amount, 0.6, income, flags) - floor;
    } else flags.push({ kind: "income" });
    // The 37% bracket: the overall limitation cuts itemized deductions by 5.4% (Pub. 505, worksheet 2-6).
    const effective = rate >= 0.37 ? rate * (1 - 0.054) : rate;
    return deduction(amount, counted, effective, flags);
  },
};

// Canada, federal credit, 2026: the lowest federal rate on the first $200 of gifts in the year, 29% on the
// rest, 33% on the part of the rest paid from taxable income above the top bracket's threshold; gifts count
// up to 75% of net income.
const CA_TOP = 258_482;
const CA: TaxRule = {
  country: "CA",
  currency: "CAD",
  taxYear: "2026 (federal)",
  checked: CHECKED,
  sources: [
    { title: "CRA, Line 34900: How much you can claim", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-34900-donations-gifts/how-much-claim.html" },
    { title: "CRA, Tax rates and income brackets for 2026", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html" },
  ],
  rule: "Gifts to a registered charity give you a non-refundable federal tax credit: the lowest federal rate (14% in 2026) on the first $200 of your gifts in the year, 29% on the rest, and 33% on the part of the rest that comes from taxable income above $258,482.",
  limits: ["Gifts count up to 75% of your net income for the year (more carries forward up to five years).", "A non-refundable credit only reduces tax you owe."],
  assumptions: [
    "Federal credit only: your province or territory gives a credit of its own on top, not included, so the real cost is lower.",
    "This gift is your only one this year, so it gets the $200 at the lowest rate.",
    "Without your income, the 33% rate is not applied.",
    "The 75% cap is on net income, which can differ from taxable income, so it is not applied here.",
  ],
  income: { label: "Your taxable income (for the 33% rate)" },
  start: 500,
  compute({ amount, income }) {
    const flags: Flag[] = [];
    // The 75% cap is on net income, not the taxable income asked for here, so it is left to the limits note.
    const counted = amount;
    const first = Math.min(counted, 200);
    const rest = counted - first;
    const top = income !== undefined ? Math.min(rest, Math.max(0, income - CA_TOP)) : 0;
    const relief = round2(first * 0.14 + (rest - top) * 0.29 + top * 0.33);
    return { cost: round2(amount - relief), relief, toCharity: amount, counted: counted < amount ? counted : undefined, flags };
  },
};

// Netherlands, 2026: giftenaftrek. An ordinary gift counts above a threshold of 1% of the drempelinkomen
// (at least €60) and up to 10% of it; a periodic gift (fixed yearly sums for at least five years, in writing)
// counts in full. Persoonsgebonden aftrek is worth at most 37.56% in 2026 (tariefsaanpassing).
const NL: TaxRule = {
  country: "NL",
  currency: "EUR",
  taxYear: "2026",
  checked: CHECKED,
  sources: [
    { title: "Belastingdienst, Gift aftrekken", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/aftrek-en-kortingen/content/gift-aftrekken" },
    { title: "Belastingdienst, Tariefsaanpassing aftrekposten als u hoog inkomen hebt", url: "https://www.belastingdienst.nl/wps/wcm/connect/nl/aftrek-en-kortingen/content/afbouw-tarief-aftrekposten-bij-hoog-inkomen" },
    { title: "Belastingdienst, Box 1: uitleg en tarieven", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1" },
  ],
  rule: "Gifts to an ANBI are deductible from your box 1 income (giftenaftrek). An ordinary gift counts for the part above a threshold of 1% of your drempelinkomen (at least €60), up to 10% of it. A periodic gift, the same amount every year for at least five years agreed in writing, counts in full. The deduction is worth your box 1 rate, at most 37.56% in 2026.",
  limits: [
    "Ordinary gifts: the threshold is 1% of your drempelinkomen, at least €60; the cap is 10% of it.",
    "Periodic gifts: no threshold; at most €1,500,000 a year.",
    "Above €78,426 of income the deduction is worth 37.56%, not 49.50% (tariefsaanpassing).",
  ],
  assumptions: [
    "Rates for people under the AOW age.",
    "This gift is all your gifts this year, so it alone meets the threshold.",
    "The extra 25% for gifts to cultural ANBIs is left out.",
  ],
  options: {
    label: "Kind of gift",
    default: "ordinary",
    choices: [
      { id: "ordinary", label: "An ordinary gift" },
      { id: "periodic", label: "A periodic gift (five years or more, in writing)" },
    ],
  },
  rate: {
    kind: "choice",
    label: "Your box 1 rate",
    default: "37.56",
    choices: [
      { id: "35.75", label: "35.75% (income up to €38,883)", value: 0.3575 },
      { id: "37.56", label: "37.56% (more than €38,883)", value: 0.3756 },
    ],
  },
  income: { label: "Your drempelinkomen (total income in boxes 1, 2 and 3), for an ordinary gift", required: true },
  start: 1000,
  words: {
    nl: {
      taxYear: "2026",
      rule: "Giften aan een ANBI zijn aftrekbaar van je inkomen in box 1 (giftenaftrek). Van een gewone gift telt het deel boven een drempel van 1% van je drempelinkomen (minimaal € 60), tot 10% ervan. Een periodieke gift, elk jaar hetzelfde bedrag gedurende minstens vijf jaar en schriftelijk vastgelegd, telt helemaal mee. De aftrek levert je tarief in box 1 op, in 2026 maximaal 37,56%.",
      limits: [
        "Gewone giften: de drempel is 1% van je drempelinkomen, minimaal € 60; het maximum is 10% ervan.",
        "Periodieke giften: geen drempel; maximaal € 1.500.000 per jaar.",
        "Boven € 78.426 inkomen levert de aftrek 37,56% op, niet 49,50% (tariefsaanpassing).",
      ],
      assumptions: [
        "Tarieven voor wie jonger is dan de AOW-leeftijd.",
        "Deze gift is al je giften van dit jaar, dus alleen deze gift telt voor de drempel.",
        "De extra 25% voor giften aan culturele ANBI’s blijft buiten beschouwing.",
      ],
      optionsLabel: "Soort gift",
      rateLabel: "Je tarief in box 1",
      incomeLabel: "Je drempelinkomen (totaal inkomen in box 1, 2 en 3), voor een gewone gift",
      choices: {
        ordinary: "Een gewone gift",
        periodic: "Een periodieke gift (vijf jaar of langer, schriftelijk)",
        "35.75": "35,75% (inkomen tot € 38.883)",
        "37.56": "37,56% (meer dan € 38.883)",
      },
    },
  },
  compute({ amount, rate = 0.3756, income, option = "ordinary" }) {
    const flags: Flag[] = [];
    if (option === "periodic") return deduction(amount, Math.min(amount, 1_500_000), rate, flags);
    if (income === undefined || !(income >= 0)) return { cost: amount, relief: 0, toCharity: amount, flags: [{ kind: "income" }] };
    const floor = Math.max(income * 0.01, 60);
    flags.push({ kind: "floor", at: round2(floor) });
    // The 10% maximum applies to what is left after the threshold (Belastingdienst).
    const cap = income * 0.1;
    const over = Math.max(0, amount - floor);
    if (over > cap) flags.push({ kind: "cap", at: round2(cap) });
    return deduction(amount, Math.min(over, cap), rate, flags);
  },
};

// Germany: Spenden as Sonderausgaben, up to 20% of the Gesamtbetrag der Einkünfte; more carries forward.
const DE: TaxRule = {
  country: "DE",
  currency: "EUR",
  taxYear: "the current year (§ 10b EStG)",
  checked: CHECKED,
  sources: [
    { title: "Finanzverwaltung NRW, Steuertipps für alle Bürgerinnen und Bürger: Spenden", url: "https://www.finanzverwaltung.nrw.de/system/files/media/document/file/230328_Steuertipps_Alle_web.pdf" },
    { title: "Finanzverwaltung NRW, Spenden", url: "https://www.finanzverwaltung.nrw.de/spenden" },
  ],
  rule: "Gifts to tax-privileged causes are deductible as Sonderausgaben: they reduce your taxable income, so your tax falls by the gift times your marginal rate (Grenzsteuersatz).",
  limits: [
    "Gifts count up to 20% of your Gesamtbetrag der Einkünfte; more carries forward to the next year.",
    "You need a Zuwendungsbestätigung; up to €300 a bank statement is enough.",
  ],
  assumptions: ["Income tax only: the Solidaritätszuschlag and church tax, which can fall too, are left out.", "You enter your own marginal rate (Grenzsteuersatz)."],
  rate: { kind: "free", label: "Your marginal rate (Grenzsteuersatz), %", default: 30 },
  income: { label: "Your Gesamtbetrag der Einkünfte (for the 20% cap)" },
  start: 500,
  words: {
    de: {
      taxYear: "das laufende Jahr (§ 10b EStG)",
      rule: "Spenden für steuerbegünstigte Zwecke können Sie als Sonderausgaben abziehen: Sie mindern Ihr zu versteuerndes Einkommen, Ihre Steuer sinkt also um die Spende mal Ihren Grenzsteuersatz.",
      limits: [
        "Spenden sind bis zu 20 Prozent des Gesamtbetrags der Einkünfte abziehbar; was darüber liegt, wird ins Folgejahr übertragen.",
        "Sie brauchen eine Zuwendungsbestätigung; bis 300 € genügt ein Kontoauszug oder Überweisungsbeleg (vereinfachter Nachweis).",
      ],
      assumptions: [
        "Nur die Einkommensteuer: Solidaritätszuschlag und Kirchensteuer, die ebenfalls sinken können, bleiben außen vor.",
        "Sie geben Ihren Grenzsteuersatz selbst ein.",
      ],
      rateLabel: "Ihr Grenzsteuersatz, %",
      incomeLabel: "Ihr Gesamtbetrag der Einkünfte (für die 20-Prozent-Grenze)",
    },
  },
  compute({ amount, rate = 0.3, income }) {
    const flags: Flag[] = [];
    return deduction(amount, capped(amount, 0.2, income, flags), rate, flags);
  },
};

// Austria: private gifts to a listed body are Sonderausgaben up to 10% of the Gesamtbetrag der Einkünfte.
const AT: TaxRule = {
  country: "AT",
  currency: "EUR",
  taxYear: "the current year",
  checked: CHECKED,
  sources: [
    { title: "BMF, Allgemeine Informationen für Spenderinnen und Spender", url: "https://www.bmf.gv.at/themen/steuern/spenden-gemeinnuetzigkeit/informationen-fuer-spenderinnen-und-spender/informationen-fuer-spender.html" },
  ],
  rule: "Gifts to an organisation on the BMF's list of spendenbegünstigte Einrichtungen are Sonderausgaben: they reduce your taxable income, so your tax falls by the gift times your marginal rate.",
  limits: [
    "Gifts count up to 10% of your Gesamtbetrag der Einkünfte for the year.",
    "The organisation reports the gift to the tax office itself: give it your first name, surname and date of birth as on your registration.",
  ],
  assumptions: ["You enter your own marginal rate.", "This gift is your only one this year."],
  rate: { kind: "free", label: "Your marginal rate, %", default: 30 },
  income: { label: "Your Gesamtbetrag der Einkünfte (for the 10% cap)" },
  start: 500,
  words: {
    de: {
      taxYear: "das laufende Jahr",
      rule: "Spenden an eine Organisation in der Liste der spendenbegünstigten Einrichtungen sind Sonderausgaben: Sie mindern Ihr steuerpflichtiges Einkommen, Ihre Steuer sinkt also um die Spende mal Ihren Grenzsteuersatz.",
      limits: [
        "Spenden sind bis zu 10 Prozent des Gesamtbetrages der Einkünfte des jeweiligen Jahres absetzbar.",
        "Die Organisation meldet die Spende selbst an das Finanzamt: Geben Sie ihr Vor- und Zunamen und Geburtsdatum an, wie im Meldezettel.",
      ],
      assumptions: ["Sie geben Ihren Grenzsteuersatz selbst ein.", "Diese Spende ist Ihre einzige in diesem Jahr."],
      rateLabel: "Ihr Grenzsteuersatz, %",
      incomeLabel: "Ihr Gesamtbetrag der Einkünfte (für die 10-Prozent-Grenze)",
    },
  },
  compute({ amount, rate = 0.3, income }) {
    const flags: Flag[] = [];
    return deduction(amount, capped(amount, 0.1, income, flags), rate, flags);
  },
};

// France: a réduction d'impôt of 66% of gifts to organisations of general interest, within 20% of the
// household's revenu imposable.
const FR: TaxRule = {
  country: "FR",
  currency: "EUR",
  taxYear: "gifts made in 2026 (income tax 2027)",
  checked: CHECKED,
  sources: [{ title: "impots.gouv.fr, J'ai fait des dons à une association, que puis-je déduire ?", url: "https://www.impots.gouv.fr/particulier/questions/jai-fait-des-dons-une-association-que-puis-je-deduire" }],
  rule: "Gifts to an organisation of general interest give a réduction d'impôt of 66% of the gift.",
  limits: ["Gifts count up to 20% of your household's revenu imposable."],
  assumptions: ["The 75% rate for gifts to organisations helping people in difficulty (up to €2,000) is left out.", "This gift is your only one this year."],
  income: { label: "Your household's revenu imposable (for the 20% cap)" },
  start: 500,
  words: {
    fr: {
      taxYear: "les dons faits en 2026 (impôt 2027)",
      rule: "Les dons à un organisme d’intérêt général ouvrent droit à une réduction d’impôt égale à 66 % du don.",
      limits: ["Les dons sont retenus dans la limite de 20 % du revenu imposable de votre foyer."],
      assumptions: [
        "Le taux de 75 % pour les dons aux organismes d’aide aux personnes en difficulté (jusqu’à 2 000 €) n’est pas pris en compte.",
        "Ce don est votre seul don de l’année.",
      ],
      incomeLabel: "Le revenu imposable de votre foyer (pour la limite de 20 %)",
    },
  },
  compute({ amount, income }) {
    const flags: Flag[] = [];
    return deduction(amount, capped(amount, 0.2, income, flags), 0.66, flags);
  },
};

// New Zealand: a tax credit of a third of eligible donations over $5, up to the year's taxable income.
const NZ: TaxRule = {
  country: "NZ",
  currency: "NZD",
  taxYear: "1 April 2026 to 31 March 2027",
  checked: CHECKED,
  sources: [{ title: "Inland Revenue, Tax credits for donations", url: "https://www.ird.govt.nz/income-tax/income-tax-for-individuals/individual-tax-credits/tax-credits-for-donations" }],
  rule: "Donations over $5 to an approved donee organisation give a tax credit of a third of the donation, which you claim from Inland Revenue after the tax year.",
  limits: ["Your donations count up to your taxable income for the year."],
  assumptions: ["The organisation is an approved donee and you keep the receipt."],
  income: { label: "Your taxable income (for the cap)" },
  start: 500,
  compute({ amount, income }) {
    const flags: Flag[] = [];
    if (amount <= 5) return { cost: amount, relief: 0, toCharity: amount, flags: [{ kind: "minimum", at: 5 }] };
    return deduction(amount, capped(amount, 1, income, flags), 1 / 3, flags);
  },
};

// Ireland: the Charitable Donation Scheme. The donor gets no relief; the approved body claims tax at 31% on
// the gift grossed up (gift ÷ 69 × 100), for gifts of €250 to €1,000,000 a year.
const IE: TaxRule = {
  country: "IE",
  currency: "EUR",
  taxYear: "2026",
  checked: CHECKED,
  sources: [{ title: "Revenue, Charitable donations", url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/donations-and-covenants/charitable-donations/index.aspx" }],
  rule: "You get no relief yourself: with your authorisation, the approved body claims a refund of 31% of your gift grossed up (gift ÷ 69 × 100), so €250 becomes €362.32 for the charity.",
  limits: ["At least €250 and at most €1,000,000 a year to one approved body.", "The refund can't be more than the tax you paid that year."],
  assumptions: ["You give the approved body an Annual or Enduring Certificate so it can claim."],
  start: 250,
  compute({ amount }) {
    if (amount < 250) return { cost: amount, relief: 0, toCharity: amount, flags: [{ kind: "minimum", at: 250 }] };
    const counted = Math.min(amount, 1_000_000);
    const top = round2((counted / 69) * 100 - counted);
    return { cost: amount, relief: 0, toCharity: round2(amount + top), flags: amount > counted ? [{ kind: "cap", at: counted }] : [] };
  },
};

// Spain: a deduction from the tax due (cuota) for gifts to entities under Ley 49/2002: 80% of the first €250,
// 40% of the rest (45% for gifts to the same entity in at least three consecutive years), on a base of at
// most 10% of the base liquidable.
const ES: TaxRule = {
  country: "ES",
  currency: "EUR",
  taxYear: "2025 (the latest AEAT manual; the same percentages since 2024)",
  checked: CHECKED,
  sources: [
    { title: "AEAT, Manual práctico IRPF 2025: porcentajes de deducción", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c16-deducciones-generales-cuota/deducciones-donativos-otras-aportaciones/donativos-realizados-entidades-incluidas/general-donativos-donaciones-entidades-beneficiarias-mecenazgo/porcentajes-deduccion.html" },
    { title: "AEAT, Manual práctico IRPF 2025: límite aplicable", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c16-deducciones-generales-cuota/deducciones-donativos-otras-aportaciones/limite-aplicable.html" },
    { title: "AEAT, Manual práctico IRPF 2025: ejemplo", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c16-deducciones-generales-cuota/deducciones-donativos-otras-aportaciones/donativos-realizados-entidades-incluidas/ejemplo-deduccion-donativos.html" },
  ],
  rule: "Gifts to an entity under Ley 49/2002 are deducted from the tax you owe: 80% of the first €250 and 40% of the rest, or 45% of the rest if you have given to the same entity in at least the two years before, each year at least as much as the year before.",
  limits: ["The gifts counted can't be more than 10% of your base liquidable."],
  assumptions: ["This gift is all your gifts this year.", "The higher rates for priority patronage activities are left out."],
  options: {
    label: "Earlier gifts to this entity",
    default: "first",
    choices: [
      { id: "first", label: "Not in each of the two years before" },
      { id: "repeat", label: "In each of the two years before, never less than the year before" },
    ],
  },
  income: { label: "Your base liquidable (for the 10% cap)" },
  start: 500,
  compute({ amount, income, option = "first" }) {
    const flags: Flag[] = [];
    const base = capped(amount, 0.1, income, flags);
    const first = Math.min(base, 250);
    const relief = round2(first * 0.8 + (base - first) * (option === "repeat" ? 0.45 : 0.4));
    return { cost: round2(amount - relief), relief, toCharity: amount, counted: base < amount ? base : undefined, flags };
  },
};

// Norway: gifts to approved voluntary organisations are deducted from general income, taxed at 22% in
// 2026, up to NOK 25,000 a year; at least NOK 500 to each organisation.
const NO: TaxRule = {
  country: "NO",
  currency: "NOK",
  taxYear: "2026",
  checked: CHECKED,
  sources: [
    { title: "Skatteetaten, Gifts to voluntary organisations", url: "https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/gift-and-inheritance/gift-to-organisation/" },
    { title: "Skatteetaten, Forskuddsutskrivingen 2026 (rate on general income, cap for gifts)", url: "https://www.skatteetaten.no/en/rettskilder/type/uttalelser/uttalelser/forskuddsutskrivingen-2026/" },
  ],
  rule: "Gifts of money to a voluntary organisation approved by the Tax Administration are deducted from your general income, which is taxed at 22% in 2026, so your tax falls by 22% of the gift.",
  limits: ["At most NOK 25,000 of gifts a year, however many organisations.", "At least NOK 500 to each organisation in the year."],
  assumptions: ["The organisation reports the gift with your national identity number.", "Not the lower rate in the Troms and Finnmark tax zone."],
  start: 5000,
  compute({ amount }) {
    if (amount < 500) return { cost: amount, relief: 0, toCharity: amount, flags: [{ kind: "minimum", at: 500 }] };
    const flags: Flag[] = amount > 25_000 ? [{ kind: "cap", at: 25_000 }] : [];
    return deduction(amount, Math.min(amount, 25_000), 0.22, flags);
  },
};

// Denmark: gifts to approved associations are deductible up to DKK 20,000 in 2026; the deduction is worth
// about 26%.
const DK: TaxRule = {
  country: "DK",
  currency: "DKK",
  taxYear: "2026",
  checked: CHECKED,
  sources: [{ title: "Skattestyrelsen, Fradrag for gaver og bidrag til velgørende foreninger", url: "https://skat.dk/borger/fradrag/fradrag-for-gaver-og-bidrag-til-velgoerende-foreninger" }],
  rule: "Gifts to an association approved by Skattestyrelsen are deductible; the deduction is worth about 26%, so a gift of DKK 100 saves about DKK 26.",
  limits: ["At most DKK 20,000 of gifts in 2026 (DKK 20,500 in 2027).", "You get the deduction when you have given the association your CPR number."],
  assumptions: ["The value of about 26% is Skattestyrelsen's own figure."],
  start: 2000,
  compute({ amount }) {
    const flags: Flag[] = amount > 20_000 ? [{ kind: "cap", at: 20_000 }] : [];
    return deduction(amount, Math.min(amount, 20_000), 0.26, flags);
  },
};

// Sweden: a tax reduction of 25% of gifts to approved recipients, if they total at least SEK 2,000 in the
// year (each at least SEK 200), up to SEK 3,000 (gifts of SEK 12,000).
const SE: TaxRule = {
  country: "SE",
  currency: "SEK",
  taxYear: "2026",
  checked: CHECKED,
  sources: [{ title: "Skatteverket, Skattereduktion för privatpersoner som ger gåvor", url: "https://www.skatteverket.se/privat/skatter/arbeteochinkomst/skattereduktioner/skattereduktionforgavor.4.5fc8c94513259a4ba1d800064144.html" }],
  rule: "Gifts of money to a recipient approved by Skatteverket give a tax reduction of 25% of the gift.",
  limits: ["Your gifts must total at least SEK 2,000 in the year, each at least SEK 200.", "The reduction is at most SEK 3,000 a year (gifts of SEK 12,000)."],
  assumptions: ["The recipient was approved when you gave and reports the gift."],
  start: 2000,
  compute({ amount }) {
    if (amount < 2000) return { cost: amount, relief: 0, toCharity: amount, flags: [{ kind: "minimum", at: 2000 }] };
    const flags: Flag[] = amount > 12_000 ? [{ kind: "cap", at: 12_000 }] : [];
    return deduction(amount, Math.min(amount, 12_000), 0.25, flags);
  },
};

/** The rules, by country code. A country not here gets no calculator. */
export const TAX_RULES: Record<string, TaxRule> = { GB, US, CA, NL, DE, AT, FR, NZ, IE, ES, NO, DK, SE };

/** The rule for a country, if it has been checked. */
export const taxRule = (code: string): TaxRule | undefined => TAX_RULES[code];
