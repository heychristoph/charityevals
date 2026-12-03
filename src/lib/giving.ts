// Where a gift to a charity is tax-deductible, and the link to give from each country (docs/giving.md).
// The data is in giving/: intermediaries.json lists the organisations that pass gifts on (evaluators,
// national effective-giving organisations, donation platforms, cross-border networks) with the countries
// they give a deduction in; giving/charities/<charity id>.json lists a charity's routes, each through the
// charity itself (one of its registered entities) or through one of those intermediaries. Pure functions
// over the raw files, so the site (giving-data.ts) and npm run check (scripts/check.ts) share them.
import { z } from "zod";

/** ISO 3166-1 alpha-2 codes, plus XK (Kosovo), which Cloudflare reports. */
export const COUNTRIES = (
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ " +
  "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
  "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO " +
  "JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR " +
  "MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO " +
  "RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV " +
  "TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW"
).split(" ");
const COUNTRY_SET = new Set(COUNTRIES);

/** A two-letter country code, or undefined for anything else (Cloudflare's XX for unknown, T1 for Tor). */
export function countryCode(v: unknown): string | undefined {
  const c = typeof v === "string" ? v.trim().toUpperCase() : "";
  return COUNTRY_SET.has(c) ? c : undefined;
}

const Country = z.string().refine((c) => COUNTRY_SET.has(c), { message: "not an ISO 3166-1 alpha-2 country code" });
const Day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** An organisation that takes a gift and passes it on to the charity the donor picks, giving a tax
 * receipt in the countries listed (its own registrations, or a partner's for each country). */
export const Intermediary = z
  .object({
    name: z.string(),
    url: z.string().url(),
    /** evaluator: an evaluator's own donation form (GiveWell, ACE); effective-giving: a national
     * effective-giving organisation; platform: a donation platform (Every.org); network: a cross-border
     * giving network (Transnational Giving Europe), usually with a fee and a minimum. */
    kind: z.enum(["evaluator", "effective-giving", "platform", "network"]),
    /** Where a gift through it is tax-deductible, unless a route names its own countries. */
    countries: z.array(Country).min(1),
    note: z.string().optional(),
    /** The page that says so. */
    source: z.string().url(),
  })
  .strict();
export type Intermediary = z.infer<typeof Intermediary>;
export const Intermediaries = z.record(z.string().regex(/^[a-z0-9-]+$/), Intermediary);

export const Route = z
  .object({
    /** "charity" for one of the charity's own registered entities, else an intermediary's id. */
    via: z.string(),
    /** The entity's name for a charity's own route ("GiveDirectly UK"); an intermediary's name otherwise. */
    label: z.string().optional(),
    /** Where a gift by this route is tax-deductible. Required for the charity's own routes; for an
     * intermediary, only where it differs from the intermediary's countries for this charity. */
    countries: z.array(Country).min(1).optional(),
    /** The page to give on, with the charity already chosen where the form allows it. */
    url: z.string().url(),
    /** What a donor should know: Gift Aid, a minimum, a fee, a restriction to one programme. */
    note: z.string().optional(),
    /** The page that says a gift by this route reaches the charity and is deductible there. */
    source: z.string().url(),
  })
  .strict();
export type Route = z.infer<typeof Route>;

export const CharityGiving = z
  .object({
    charity: z.string(),
    /** When the routes were last checked against their sources. */
    checked: Day,
    routes: z.array(Route).min(1),
  })
  .strict();
export type CharityGiving = z.infer<typeof CharityGiving>;

/** One way to give, ready for the page. */
export type Way = {
  /** "charity", or the intermediary's id (sent with the donate click). */
  via: string;
  name: string;
  kind: "charity" | Intermediary["kind"];
  url: string;
  countries: string[];
  /** About this route for this charity (Gift Aid, a restriction to one programme). */
  note?: string;
  /** About the intermediary, for every charity it passes gifts to (a fee, a minimum, a cap). */
  about?: string;
};
export type Giving = { checked: string; ways: Way[] };

const ORDER: Record<Way["kind"], number> = { charity: 0, "effective-giving": 1, evaluator: 2, platform: 3, network: 4 };

/** Parses and checks the files: every error names its file. A charity id must be one of `charities`. */
export function loadGiving(rawIntermediaries: unknown, rawCharities: unknown[], charities: Set<string>, charityNames: Map<string, string>) {
  const errors: string[] = [];
  const byCharity = new Map<string, Giving>();
  const im = Intermediaries.safeParse(rawIntermediaries);
  if (!im.success) return { byCharity, errors: [`giving/intermediaries.json: ${z.prettifyError(im.error)}`] };
  for (const raw of rawCharities) {
    const name = (raw as { charity?: string })?.charity ?? "?";
    const parsed = CharityGiving.safeParse(raw);
    if (!parsed.success) {
      errors.push(`giving/charities/${name}.json: ${z.prettifyError(parsed.error)}`);
      continue;
    }
    const g = parsed.data;
    if (!charities.has(g.charity)) errors.push(`giving/charities/${g.charity}.json: unknown charity ${g.charity}`);
    if (byCharity.has(g.charity)) errors.push(`giving/charities/${g.charity}.json: listed twice`);
    const ways: Way[] = [];
    g.routes.forEach((r, i) => {
      const at = `giving/charities/${g.charity}.json routes[${i}]`;
      if (r.via === "charity") {
        if (!r.countries) errors.push(`${at}: a charity's own route names its countries`);
        ways.push({ via: "charity", name: r.label ?? charityNames.get(g.charity) ?? g.charity, kind: "charity", url: r.url, countries: r.countries ?? [], note: r.note });
        return;
      }
      const via = im.data[r.via];
      if (!via) {
        errors.push(`${at}: unknown intermediary ${r.via} (giving/intermediaries.json)`);
        return;
      }
      ways.push({ via: r.via, name: r.label ?? via.name, kind: via.kind, url: r.url, countries: r.countries ?? via.countries, note: r.note, about: via.note });
    });
    byCharity.set(g.charity, { checked: g.checked, ways: ways.sort((a, b) => ORDER[a.kind] - ORDER[b.kind]) });
  }
  return { byCharity, intermediaries: im.data, errors };
}

/** The ways to give that are tax-deductible in `country`, best first: the charity's own entity, then
 * national effective-giving organisations, evaluators, platforms, and cross-border networks last. */
export function waysIn(giving: Giving | undefined, country: string | undefined): Way[] {
  if (!giving || !country) return [];
  return giving.ways.filter((w) => w.countries.includes(country));
}

/** Every country where some route makes a gift to the charity tax-deductible. */
export function deductibleCountries(giving: Giving | undefined): string[] {
  return [...new Set(giving?.ways.flatMap((w) => w.countries) ?? [])].sort();
}
