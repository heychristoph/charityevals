// The country giving hubs in German, Dutch and French (/de/give/<country>, /nl/give/…, /fr/give/…): only the
// hub's own words are translated (headings, intro, column labels, notes, the tax calculator's labels);
// charity names, the routes' notes and the data stay as they are, and links to charity pages go to the
// English pages. A hub gets a version in a language spoken in its country (HUB_LANGS); the English URL is
// unchanged. docs/giving.md.
import { countryInSentence, countryName } from "./give-hubs";

export type HubLang = "en" | "de" | "nl" | "fr";

/** The languages each country's hub is translated into, besides English. */
export const HUB_LANGS: Record<string, HubLang[]> = {
  DE: ["de"],
  AT: ["de"],
  CH: ["de", "fr"],
  NL: ["nl"],
  BE: ["nl", "fr"],
  FR: ["fr"],
};

/** Each language's own name, for the language switch, and its tag for `lang` and hreflang. */
export const LANG_NAME: Record<HubLang, string> = { en: "English", de: "Deutsch", nl: "Nederlands", fr: "Français" };

/** A hub's path in a language: the English one unchanged, the others under /<lang>. */
export const hubLangPath = (lang: HubLang, slug: string) => (lang === "en" ? `/give/${slug}` : `/${lang}/give/${slug}`);

/** Every language a country's hub is in, English first. */
export const hubLangs = (code: string): HubLang[] => ["en", ...(HUB_LANGS[code] ?? [])];

/** How each language names the country on its own and in "from <country>" and "in <country>"; `menu` is
 * its English name, as the site's "Give from" menu (in English) lists it. */
type Place = { name: string; from: string; in: string; menu: string };
const PLACE: Record<Exclude<HubLang, "en">, Record<string, Omit<Place, "menu">>> = {
  de: {
    DE: { name: "Deutschland", from: "aus Deutschland", in: "in Deutschland" },
    AT: { name: "Österreich", from: "aus Österreich", in: "in Österreich" },
    CH: { name: "Schweiz", from: "aus der Schweiz", in: "in der Schweiz" },
  },
  nl: {
    NL: { name: "Nederland", from: "vanuit Nederland", in: "in Nederland" },
    BE: { name: "België", from: "vanuit België", in: "in België" },
  },
  fr: {
    FR: { name: "France", from: "depuis la France", in: "en France" },
    BE: { name: "Belgique", from: "depuis la Belgique", in: "en Belgique" },
    CH: { name: "Suisse", from: "depuis la Suisse", in: "en Suisse" },
  },
};

export function place(lang: HubLang, code: string): Place {
  const menu = countryName(code);
  if (lang === "en") return { name: menu, from: `from ${countryInSentence(code)}`, in: `in ${countryInSentence(code)}`, menu };
  const p = PLACE[lang][code];
  if (!p) throw new Error(`No ${lang} name for ${code} (src/lib/hub-i18n.ts)`);
  return { ...p, menu };
}

/** A figure as the language writes numbers: a decimal comma and a thousands point (German, Dutch) or a
 * narrow space (French). The figures come formatted the English way (src/lib/format.ts). */
export function localNumber(lang: HubLang, s: string): string {
  if (lang === "en") return s;
  const thousands = lang === "fr" ? "\u202f" : ".";
  return s.replace(/[.,]/g, (c) => (c === "." ? "," : thousands));
}

/** A date written out in the language ("21. Dezember 2026"). */
export const localDate = (lang: HubLang, iso: string) =>
  new Date(iso).toLocaleDateString(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** The hub's words. Functions take the country's place names and counts. */
export type HubWords = {
  title: (p: Place) => string;
  docTitle: (p: Place) => string;
  description: (n: number, p: Place) => string;
  dek: (n: number, p: Place) => string;
  /** The note under the intro: before the link to the rankings, the link's text, then after it. */
  noteBefore: string;
  noteLink: string;
  noteAfter: (p: Place) => string;
  oldest: (date: string) => string;
  noteEnd: string;
  /** Said once on a translated hub: the routes' notes are in English. */
  dataNote?: string;
  caption: (title: string) => string;
  position: string;
  charity: string;
  estimate: string;
  unit: string;
  route: string;
  fee: string;
  donate: string;
  donateTo: (name: string) => string;
  source: string;
  sourceFor: (name: string) => string;
  checked: string;
  ownEntity: string;
  through: (name: string) => string;
  alsoOwn: string;
  alsoOwnLink: string;
  alsoThrough: string;
  notRanked: string;
  /** Between the ends of a range ("1.6 to 100"). */
  to: string;
  footStrip: string;
  footRoutes: (p: Place) => string;
  footDataBefore: string;
  footDataLink: string;
  footDataAnd: string;
  footFewer: (min: number) => string;
  footFewerLink: string;
  rankings: string;
  byCountry: string;
  otherLanguages: string;
  cause: Record<string, string>;
};

const EN: HubWords = {
  title: (p) => `Giving ${p.from}`,
  docTitle: (p) => `Tax-deductible charities from ${p.name}, by cost-effectiveness`,
  description: (n, p) =>
    `${n} charities with a checked, tax-deductible way to give ${p.from}, in the order of charityevals' cost-effectiveness estimate at its default values, with the route, any fee or cap, the source and the date checked.`,
  dek: (n, p) =>
    `${n} charities you can give to tax-deductibly ${p.from}, in order of how much good we estimate a gift does.`,
  noteBefore: "The order is our estimate of the good each gift does, not advice; see how it is worked out on the ",
  noteLink: "rankings",
  noteAfter: (p) => `. A charity missing here may not be checked yet. Each way to give is as its source said on the date checked`,
  oldest: (d) => ` (the oldest: ${d})`,
  noteEnd: "; tax rules change, so check them where you pay tax before relying on a deduction.",
  caption: (t) => `${t}, by the site's estimate at its default values`,
  position: "Position",
  charity: "Charity",
  estimate: "Good done per $1,000",
  unit: "our estimate in healthy years, with its range",
  route: "How to give",
  fee: "Notes",
  donate: "Donate",
  donateTo: (n) => ` to ${n}`,
  source: "Source",
  sourceFor: (n) => ` for ${n}`,
  checked: "Checked",
  ownEntity: "Directly to the charity",
  through: (n) => `Through ${n}`,
  alsoOwn: "Also: ",
  alsoOwnLink: "directly to the charity",
  alsoThrough: "Also through ",
  notRanked: "Not in the rankings",
  to: "to",
  footStrip: "Each bar is our range for the good a $1,000 gift does, the dot our best guess; each gridline is ten times the one before. \"Not in the rankings\": we have no estimate for that charity yet.",
  footRoutes: (p) => `Ways to give: directly to the charity ${p.in} first, then organisations that pass a gift on (effective-giving organisations, evaluators, platforms, then cross-border networks, which usually charge a fee). An organisation's terms are given the first time it appears.`,
  footDataBefore: "The data is in the ",
  footDataLink: "giving folder",
  footDataAnd: " and in ",
  footFewer: (min) => `Countries with fewer than ${min} checked charities are on `,
  footFewerLink: "Giving by country",
  rankings: "Rankings",
  byCountry: "Giving by country",
  otherLanguages: "This page in:",
  cause: { "global-health": "Global health", "animal-welfare": "Animal welfare", "catastrophic-risk": "Catastrophic risk", climate: "Climate", meta: "Effective giving" },
};

const DE: HubWords = {
  title: (p) => `Spenden ${p.from}`,
  docTitle: (p) => `Steuerlich absetzbar spenden ${p.from}, nach Kosteneffektivität`,
  description: (n, p) =>
    `${n} Organisationen mit einem geprüften, steuerlich absetzbaren Weg, ${p.from} zu spenden, in der Reihenfolge der Kosteneffektivitäts-Schätzung von charityevals bei den Standardwerten, mit Weg, Gebühr oder Obergrenze, Quelle und Prüfdatum.`,
  dek: (n, p) =>
    `${n} Organisationen, an die Sie ${p.from} steuerlich absetzbar spenden können, geordnet danach, wie viel Gutes eine Spende nach unserer Schätzung bewirkt.`,
  noteBefore: "Die Reihenfolge ist unsere Schätzung, wie viel Gutes eine Spende bewirkt, keine Beratung; wie sie entsteht, zeigt die ",
  noteLink: "Rangliste",
  noteAfter: (p) => ` (auf Englisch). Fehlt eine Organisation, ist sie vielleicht noch nicht geprüft. Jede Spendenmöglichkeit ist so angegeben, wie ihre Quelle sie am Prüfdatum beschrieb`,
  oldest: (d) => ` (das älteste: ${d})`,
  noteEnd: ". Steuerregeln ändern sich: Prüfen Sie sie dort, wo Sie Steuern zahlen, bevor Sie sich auf den Spendenabzug verlassen.",
  dataNote: "Die Namen der Organisationen und die Hinweise zu den Wegen stammen aus unseren Daten und stehen auf Englisch.",
  caption: (t) => `${t}, nach der Schätzung der Website bei den Standardwerten`,
  position: "Platz",
  charity: "Organisation",
  estimate: "Wirkung je 1.000 $",
  unit: "unsere Schätzung in gesunden Lebensjahren, mit Spanne",
  route: "So spenden Sie",
  fee: "Hinweise",
  donate: "Spenden",
  donateTo: (n) => ` an ${n}`,
  source: "Quelle",
  sourceFor: (n) => ` zu ${n}`,
  checked: "Geprüft",
  ownEntity: "Direkt an die Organisation",
  through: (n) => `Über ${n}`,
  alsoOwn: "Auch: ",
  alsoOwnLink: "direkt an die Organisation",
  alsoThrough: "Auch über ",
  notRanked: "Nicht in der Rangliste",
  to: "bis",
  footStrip: "Jeder Balken ist unsere Spanne für die Wirkung einer Spende von 1.000 $, der Punkt unser bester Schätzwert; jede Linie steht für das Zehnfache der vorigen. „Nicht in der Rangliste“: Für diese Organisation haben wir noch keine Schätzung.",
  footRoutes: (p) => `Spendenmöglichkeiten: zuerst direkt an die Organisation ${p.in}, dann über Organisationen, die Spenden weiterleiten (Organisationen für wirksames Spenden, Bewerter, Plattformen, zuletzt grenzüberschreitende Netzwerke, die meist eine Gebühr nehmen). Die Bedingungen einer Organisation stehen bei ihrer ersten Nennung.`,
  footDataBefore: "Die Daten stehen im ",
  footDataLink: "Ordner giving",
  footDataAnd: " und in ",
  footFewer: (min) => `Länder mit weniger als ${min} geprüften Organisationen stehen unter `,
  footFewerLink: "Giving by country",
  rankings: "Rangliste",
  byCountry: "Spenden nach Land",
  otherLanguages: "Diese Seite auf:",
  cause: { "global-health": "Globale Gesundheit", "animal-welfare": "Tierschutz", "catastrophic-risk": "Katastrophenrisiken", climate: "Klima", meta: "Wirksames Spenden" },
};

const NL: HubWords = {
  title: (p) => `Geven ${p.from}`,
  docTitle: (p) => `Fiscaal aftrekbaar doneren ${p.from}, op kosteneffectiviteit`,
  description: (n, p) =>
    `${n} goede doelen met een gecontroleerde, fiscaal aftrekbare manier om ${p.from} te geven, in de volgorde van de schatting van kosteneffectiviteit van charityevals bij de standaardwaarden, met de route, kosten of maximum, de bron en de datum van controle.`,
  dek: (n, p) =>
    `${n} goede doelen waaraan je ${p.from} fiscaal aftrekbaar kunt geven, in de volgorde van hoeveel goed een gift volgens onze schatting doet.`,
  noteBefore: "De volgorde is onze schatting van hoeveel goed een gift doet, geen advies; hoe die tot stand komt, staat in de ",
  noteLink: "ranglijst",
  noteAfter: (p) => ` (in het Engels). Ontbreekt een goed doel, dan is het misschien nog niet gecontroleerd. Elke manier van geven staat zoals de bron die op de controledatum beschreef`,
  oldest: (d) => ` (de oudste: ${d})`,
  noteEnd: ". Belastingregels veranderen: controleer ze waar je belasting betaalt voordat je op giftenaftrek rekent.",
  dataNote: "De namen van de goede doelen en de opmerkingen bij de routes komen uit onze gegevens en zijn in het Engels.",
  caption: (t) => `${t}, volgens de schatting van de site bij de standaardwaarden`,
  position: "Plaats",
  charity: "Goed doel",
  estimate: "Goed gedaan per $ 1.000",
  unit: "onze schatting in gezonde jaren, met marge",
  route: "Zo geef je",
  fee: "Opmerkingen",
  donate: "Doneren",
  donateTo: (n) => ` aan ${n}`,
  source: "Bron",
  sourceFor: (n) => ` voor ${n}`,
  checked: "Gecontroleerd",
  ownEntity: "Rechtstreeks aan het goede doel",
  through: (n) => `Via ${n}`,
  alsoOwn: "Ook: ",
  alsoOwnLink: "rechtstreeks aan het goede doel",
  alsoThrough: "Ook via ",
  notRanked: "Niet in de ranglijst",
  to: "tot",
  footStrip: "Elke balk is onze marge voor het goed dat een gift van $ 1.000 doet, de stip onze beste schatting; elke lijn is tien keer de vorige. ‘Niet in de ranglijst’: voor dat goede doel hebben we nog geen schatting.",
  footRoutes: (p) => `Manieren van geven: eerst rechtstreeks aan het goede doel ${p.in}, dan via organisaties die een gift doorgeven (organisaties voor effectief geven, beoordelaars, platforms, ten slotte grensoverschrijdende netwerken, die meestal kosten rekenen). De voorwaarden van een organisatie staan bij de eerste vermelding.`,
  footDataBefore: "De gegevens staan in de ",
  footDataLink: "map giving",
  footDataAnd: " en in ",
  footFewer: (min) => `Landen met minder dan ${min} gecontroleerde goede doelen staan op `,
  footFewerLink: "Giving by country",
  rankings: "Ranglijst",
  byCountry: "Geven per land",
  otherLanguages: "Deze pagina in het:",
  cause: { "global-health": "Wereldwijde gezondheid", "animal-welfare": "Dierenwelzijn", "catastrophic-risk": "Catastrofale risico’s", climate: "Klimaat", meta: "Effectief geven" },
};

const FR: HubWords = {
  title: (p) => `Donner ${p.from}`,
  docTitle: (p) => `Donner avec un avantage fiscal ${p.from}, par rapport coût-efficacité`,
  description: (n, p) =>
    `${n} organisations avec un moyen vérifié de donner ${p.from} avec un avantage fiscal, dans l’ordre de l’estimation coût-efficacité de charityevals aux valeurs par défaut, avec la voie, les frais ou plafonds, la source et la date de vérification.`,
  dek: (n, p) =>
    `${n} organisations auxquelles vous pouvez donner ${p.from} avec un avantage fiscal, dans l’ordre du bien que fait un don selon notre estimation.`,
  noteBefore: "L’ordre est notre estimation du bien que fait un don, pas un conseil ; sa méthode est dans le ",
  noteLink: "classement",
  noteAfter: (p) => ` (en anglais). Une organisation absente n’a peut-être pas encore été vérifiée. Chaque façon de donner est décrite telle que sa source la décrivait à la date de vérification`,
  oldest: (d) => ` (la plus ancienne : ${d})`,
  noteEnd: ". Les règles fiscales changent : vérifiez-les là où vous payez vos impôts avant de compter sur une réduction d’impôt.",
  dataNote: "Les noms des organisations et les remarques sur les voies viennent de nos données et sont en anglais.",
  caption: (t) => `${t}, selon l’estimation du site aux valeurs par défaut`,
  position: "Rang",
  charity: "Organisation",
  estimate: "Bien fait pour 1 000 $",
  unit: "notre estimation en années en bonne santé, avec fourchette",
  route: "Comment donner",
  fee: "Remarques",
  donate: "Donner",
  donateTo: (n) => ` à ${n}`,
  source: "Source",
  sourceFor: (n) => ` pour ${n}`,
  checked: "Vérifié",
  ownEntity: "Directement à l’organisation",
  through: (n) => `Via ${n}`,
  alsoOwn: "Aussi : ",
  alsoOwnLink: "directement à l’organisation",
  alsoThrough: "Aussi via ",
  notRanked: "Pas dans le classement",
  to: "à",
  footStrip: "Chaque barre est notre fourchette pour le bien que fait un don de 1 000 $, le point notre meilleure estimation ; chaque ligne vaut dix fois la précédente. « Hors classement » : nous n’avons pas encore d’estimation pour cette organisation.",
  footRoutes: (p) => `Façons de donner : d’abord directement à l’organisation ${p.in}, puis par des organisations qui transmettent les dons (organisations de don efficace, évaluateurs, plateformes, enfin réseaux transfrontaliers, qui prennent en général des frais). Les conditions d’une organisation sont indiquées à sa première mention.`,
  footDataBefore: "Les données sont dans le ",
  footDataLink: "dossier giving",
  footDataAnd: " et dans ",
  footFewer: (min) => `Les pays avec moins de ${min} organisations vérifiées sont sur `,
  footFewerLink: "Giving by country",
  rankings: "Classement",
  byCountry: "Donner par pays",
  otherLanguages: "Cette page en :",
  cause: { "global-health": "Santé mondiale", "animal-welfare": "Bien-être animal", "catastrophic-risk": "Risques catastrophiques", climate: "Climat", meta: "Don efficace" },
};

export const HUB_WORDS: Record<HubLang, HubWords> = { en: EN, de: DE, nl: NL, fr: FR };
