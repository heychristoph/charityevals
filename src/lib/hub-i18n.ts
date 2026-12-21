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
  title: (p) => `Tax-deductible charities to give to ${p.from}`,
  docTitle: (p) => `Tax-deductible charities from ${p.name}, by cost-effectiveness`,
  description: (n, p) =>
    `${n} charities with a checked, tax-deductible way to give ${p.from}, in the order of charityevals' cost-effectiveness estimate at its default values, with the route, any fee or cap, the source and the date checked.`,
  dek: (n, p) =>
    `${n} charities on this site have a tax-deductible way to give ${p.from} that we have checked. They are in the order of our own cost-effectiveness estimate, at the site's default values: years of healthy life a gift of $1,000 adds, with its range.`,
  noteBefore: "The order is the site's estimate, not advice. With your own values the order changes: set them on the ",
  noteLink: "rankings",
  noteAfter: (p) => `, and choose ${p.menu} under "Give from" to see only these charities. A charity missing here may not be checked yet. Each route is as its source said on the date checked`,
  oldest: (d) => ` (the oldest: ${d})`,
  noteEnd: "; tax rules change, so check them where you pay tax before relying on a deduction.",
  caption: (t) => `${t}, by the site's estimate at its default values`,
  position: "Position",
  charity: "Charity",
  estimate: "Estimate at default values",
  unit: "healthy years per $1,000, with range",
  route: "Route",
  fee: "Fee, cap or note",
  donate: "Donate",
  donateTo: (n) => ` to ${n}`,
  source: "Source",
  sourceFor: (n) => ` for ${n}`,
  checked: "Checked",
  ownEntity: "Its own registered entity",
  through: (n) => `Through ${n}`,
  alsoOwn: "Also: ",
  alsoOwnLink: "its own registered entity",
  alsoThrough: "Also through ",
  notRanked: "Not in the rankings",
  to: "to",
  footStrip:
    'Each strip is on the log scale the rankings use, with a gridline at each power of ten; the bar is the range, the dot the estimate. "Not in the rankings" means the charity has no estimate on that scale.',
  footRoutes: (p) =>
    `Routes: the charity's own registered entity ${p.in} first, then organisations that pass a gift on (effective-giving organisations, evaluators, platforms, then cross-border networks, which usually charge a fee).`,
  footDataBefore: "The data is in the ",
  footDataLink: "giving folder",
  footDataAnd: " and in ",
  footFewer: (min) => `Countries with fewer than ${min} checked charities are on `,
  footFewerLink: "Giving by country",
  rankings: "Rankings",
  byCountry: "Giving by country",
  otherLanguages: "This page in:",
  cause: { "global-health": "Global health", "animal-welfare": "Animal welfare", "catastrophic-risk": "Catastrophic risk", climate: "Climate", meta: "Meta" },
};

const DE: HubWords = {
  title: (p) => `Steuerlich absetzbar spenden ${p.from}`,
  docTitle: (p) => `Steuerlich absetzbar spenden ${p.from}, nach Kosteneffektivität`,
  description: (n, p) =>
    `${n} Organisationen mit einem geprüften, steuerlich absetzbaren Weg, ${p.from} zu spenden, in der Reihenfolge der Kosteneffektivitäts-Schätzung von charityevals bei den Standardwerten, mit Weg, Gebühr oder Obergrenze, Quelle und Prüfdatum.`,
  dek: (n, p) =>
    `${n} Organisationen auf dieser Website haben einen Weg, ${p.from} steuerlich absetzbar zu spenden, den wir geprüft haben. Sie stehen in der Reihenfolge unserer eigenen Schätzung der Kosteneffektivität bei den Standardwerten der Website: wie viele gesunde Lebensjahre eine Spende von 1.000 $ bewirkt, mit Spanne.`,
  noteBefore: "Die Reihenfolge ist die Schätzung der Website, keine Beratung. Mit Ihren eigenen Werten ändert sie sich: Stellen Sie diese in der ",
  noteLink: "Rangliste",
  noteAfter: (p) =>
    ` ein (auf Englisch) und wählen Sie unter „Give from“ „${p.menu}“, um nur diese Organisationen zu sehen. Fehlt eine Organisation, ist sie vielleicht noch nicht geprüft. Jeder Weg ist so angegeben, wie seine Quelle es am Prüfdatum sagte`,
  oldest: (d) => ` (das älteste: ${d})`,
  noteEnd: ". Steuerregeln ändern sich: Prüfen Sie sie dort, wo Sie Steuern zahlen, bevor Sie sich auf den Spendenabzug verlassen.",
  dataNote: "Die Namen der Organisationen und die Hinweise zu den Wegen stammen aus unseren Daten und stehen auf Englisch.",
  caption: (t) => `${t}, nach der Schätzung der Website bei den Standardwerten`,
  position: "Platz",
  charity: "Organisation",
  estimate: "Schätzung bei Standardwerten",
  unit: "gesunde Jahre je 1.000 $, mit Spanne",
  route: "Weg",
  fee: "Gebühr, Obergrenze oder Hinweis",
  donate: "Spenden",
  donateTo: (n) => ` an ${n}`,
  source: "Quelle",
  sourceFor: (n) => ` zu ${n}`,
  checked: "Geprüft",
  ownEntity: "Eigene eingetragene Einrichtung",
  through: (n) => `Über ${n}`,
  alsoOwn: "Auch: ",
  alsoOwnLink: "eigene eingetragene Einrichtung",
  alsoThrough: "Auch über ",
  notRanked: "Nicht in der Rangliste",
  to: "bis",
  footStrip:
    "Jeder Streifen steht auf der logarithmischen Skala der Rangliste, mit einer Linie bei jeder Zehnerpotenz; der Balken ist die Spanne, der Punkt die Schätzung. „Nicht in der Rangliste“ heißt, dass es für die Organisation keine Schätzung auf dieser Skala gibt.",
  footRoutes: (p) =>
    `Wege: zuerst die eigene eingetragene Einrichtung der Organisation ${p.in}, dann Organisationen, die eine Spende weiterleiten (Organisationen für effektives Spenden, Evaluatoren, Plattformen, zuletzt grenzüberschreitende Netzwerke, die meist eine Gebühr nehmen).`,
  footDataBefore: "Die Daten stehen im ",
  footDataLink: "Ordner giving",
  footDataAnd: " und in ",
  footFewer: (min) => `Länder mit weniger als ${min} geprüften Organisationen stehen unter `,
  footFewerLink: "Giving by country",
  rankings: "Rangliste",
  byCountry: "Spenden nach Land",
  otherLanguages: "Diese Seite auf:",
  cause: { "global-health": "Globale Gesundheit", "animal-welfare": "Tierschutz", "catastrophic-risk": "Katastrophenrisiken", climate: "Klima", meta: "Meta" },
};

const NL: HubWords = {
  title: (p) => `Fiscaal aftrekbaar doneren ${p.from}`,
  docTitle: (p) => `Fiscaal aftrekbaar doneren ${p.from}, op kosteneffectiviteit`,
  description: (n, p) =>
    `${n} goede doelen met een gecontroleerde, fiscaal aftrekbare manier om ${p.from} te geven, in de volgorde van de schatting van kosteneffectiviteit van charityevals bij de standaardwaarden, met de route, kosten of maximum, de bron en de datum van controle.`,
  dek: (n, p) =>
    `${n} goede doelen op deze site hebben een fiscaal aftrekbare manier om ${p.from} te geven die we hebben gecontroleerd. Ze staan in de volgorde van onze eigen schatting van de kosteneffectiviteit, bij de standaardwaarden van de site: hoeveel gezonde levensjaren een gift van $ 1.000 oplevert, met de marge.`,
  noteBefore: "De volgorde is de schatting van de site, geen advies. Met je eigen waarden verandert de volgorde: stel ze in op de ",
  noteLink: "ranglijst",
  noteAfter: (p) =>
    ` (in het Engels) en kies ‘${p.menu}’ onder ‘Give from’ om alleen deze goede doelen te zien. Ontbreekt een goed doel, dan is het misschien nog niet gecontroleerd. Elke route staat er zoals de bron het zei op de datum van controle`,
  oldest: (d) => ` (de oudste: ${d})`,
  noteEnd: ". Belastingregels veranderen: controleer ze waar je belasting betaalt voordat je op giftenaftrek rekent.",
  dataNote: "De namen van de goede doelen en de opmerkingen bij de routes komen uit onze gegevens en zijn in het Engels.",
  caption: (t) => `${t}, volgens de schatting van de site bij de standaardwaarden`,
  position: "Plaats",
  charity: "Goed doel",
  estimate: "Schatting bij standaardwaarden",
  unit: "gezonde jaren per $ 1.000, met marge",
  route: "Route",
  fee: "Kosten, maximum of opmerking",
  donate: "Doneren",
  donateTo: (n) => ` aan ${n}`,
  source: "Bron",
  sourceFor: (n) => ` voor ${n}`,
  checked: "Gecontroleerd",
  ownEntity: "Eigen geregistreerde organisatie",
  through: (n) => `Via ${n}`,
  alsoOwn: "Ook: ",
  alsoOwnLink: "eigen geregistreerde organisatie",
  alsoThrough: "Ook via ",
  notRanked: "Niet in de ranglijst",
  to: "tot",
  footStrip:
    "Elke strook staat op de logaritmische schaal van de ranglijst, met een lijn bij elke macht van tien; de balk is de marge, de stip de schatting. ‘Niet in de ranglijst’ betekent dat er voor het goede doel geen schatting op die schaal is.",
  footRoutes: (p) =>
    `Routes: eerst de eigen geregistreerde organisatie van het goede doel ${p.in}, dan organisaties die een gift doorgeven (organisaties voor effectief geven, evaluatoren, platforms en als laatste grensoverschrijdende netwerken, die meestal kosten rekenen).`,
  footDataBefore: "De gegevens staan in de ",
  footDataLink: "map giving",
  footDataAnd: " en in ",
  footFewer: (min) => `Landen met minder dan ${min} gecontroleerde goede doelen staan op `,
  footFewerLink: "Giving by country",
  rankings: "Ranglijst",
  byCountry: "Geven per land",
  otherLanguages: "Deze pagina in het:",
  cause: { "global-health": "Wereldwijde gezondheid", "animal-welfare": "Dierenwelzijn", "catastrophic-risk": "Catastrofale risico’s", climate: "Klimaat", meta: "Meta" },
};

const FR: HubWords = {
  title: (p) => `Donner avec un avantage fiscal ${p.from}`,
  docTitle: (p) => `Donner avec un avantage fiscal ${p.from}, par rapport coût-efficacité`,
  description: (n, p) =>
    `${n} organisations avec un moyen vérifié de donner ${p.from} avec un avantage fiscal, dans l’ordre de l’estimation coût-efficacité de charityevals aux valeurs par défaut, avec la voie, les frais ou plafonds, la source et la date de vérification.`,
  dek: (n, p) =>
    `${n} organisations de ce site ont un moyen de donner ${p.from} avec un avantage fiscal, que nous avons vérifié. Elles sont dans l’ordre de notre propre estimation coût-efficacité, aux valeurs par défaut du site : les années de vie en bonne santé qu’ajoute un don de 1 000 $, avec la fourchette.`,
  noteBefore: "L’ordre est l’estimation du site, pas un conseil. Avec vos propres valeurs, il change : réglez-les dans le ",
  noteLink: "classement",
  noteAfter: (p) =>
    ` (en anglais) et choisissez « ${p.menu} » sous « Give from » pour ne voir que ces organisations. Une organisation absente ici n’a peut-être pas encore été vérifiée. Chaque voie est indiquée telle que sa source la décrivait à la date de vérification`,
  oldest: (d) => ` (la plus ancienne : ${d})`,
  noteEnd: ". Les règles fiscales changent : vérifiez-les là où vous payez vos impôts avant de compter sur une réduction d’impôt.",
  dataNote: "Les noms des organisations et les remarques sur les voies viennent de nos données et sont en anglais.",
  caption: (t) => `${t}, selon l’estimation du site aux valeurs par défaut`,
  position: "Rang",
  charity: "Organisation",
  estimate: "Estimation aux valeurs par défaut",
  unit: "années en bonne santé pour 1 000 $, avec fourchette",
  route: "Voie",
  fee: "Frais, plafond ou remarque",
  donate: "Donner",
  donateTo: (n) => ` à ${n}`,
  source: "Source",
  sourceFor: (n) => ` pour ${n}`,
  checked: "Vérifié",
  ownEntity: "Sa propre entité enregistrée",
  through: (n) => `Via ${n}`,
  alsoOwn: "Aussi : ",
  alsoOwnLink: "sa propre entité enregistrée",
  alsoThrough: "Aussi via ",
  notRanked: "Pas dans le classement",
  to: "à",
  footStrip:
    "Chaque bande est sur l’échelle logarithmique du classement, avec une ligne à chaque puissance de dix ; la barre est la fourchette, le point l’estimation. « Pas dans le classement » signifie que l’organisation n’a pas d’estimation sur cette échelle.",
  footRoutes: (p) =>
    `Voies : d’abord l’entité enregistrée de l’organisation ${p.in}, puis les organisations qui transmettent un don (organisations de don efficace, évaluateurs, plateformes, et en dernier les réseaux transfrontaliers, qui prennent en général des frais).`,
  footDataBefore: "Les données sont dans le ",
  footDataLink: "dossier giving",
  footDataAnd: " et dans ",
  footFewer: (min) => `Les pays avec moins de ${min} organisations vérifiées sont sur `,
  footFewerLink: "Giving by country",
  rankings: "Classement",
  byCountry: "Donner par pays",
  otherLanguages: "Cette page en :",
  cause: { "global-health": "Santé mondiale", "animal-welfare": "Bien-être animal", "catastrophic-risk": "Risques catastrophiques", climate: "Climat", meta: "Méta" },
};

export const HUB_WORDS: Record<HubLang, HubWords> = { en: EN, de: DE, nl: NL, fr: FR };
