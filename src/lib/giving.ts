// Where a gift to a charity is tax-deductible, and the link to give from each country (docs/giving.md).
// The data is in giving/: intermediaries.json lists the organisations that pass gifts on (evaluators,
// national effective-giving organisations, donation platforms, cross-border networks) with the countries
// they give a deduction in; giving/lists/<intermediary id>.json lists every charity one intermediary passes
// gifts on to, so one file fills many charities; giving/charities/<charity id>.json lists a charity's own
// registered entities and any route its own pages name. Pure functions over the raw files, so the site
// (giving-data.ts), npm run check (scripts/check.ts) and the link check (scripts/giving-links.ts) share them.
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
    /** When the charity's own entities and routes were last checked against their sources. */
    checked: Day,
    /** Its own registered entities, and routes its own pages name. May be empty when the intermediaries'
     * lists carry every route, or when there is none (then `none` says why). */
    routes: z.array(Route),
    /** Why no gift to it is tax-deductible anywhere (a 501(c)(4), a government body), when that's so. */
    none: z.string().optional(),
  })
  .strict();
export type CharityGiving = z.infer<typeof CharityGiving>;

/** One charity's entry in an intermediary's list: a route through that intermediary. */
const ListEntry = Route.omit({ via: true, source: true }).extend({
  /** Only where it's not the list's own source. */
  source: z.string().url().optional(),
});
/** Every charity one intermediary passes gifts on to, checked against its published list. */
export const GivingList = z
  .object({
    intermediary: z.string(),
    /** When the list was last checked against `source`. */
    checked: Day,
    /** The intermediary's page that lists the charities it passes gifts on to. */
    source: z.string().url(),
    charities: z.record(z.string(), z.union([ListEntry, z.array(ListEntry).min(1)])),
  })
  .strict();
export type GivingList = z.infer<typeof GivingList>;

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
  /** The page that says a gift by this route reaches the charity and is deductible there. */
  source: string;
  /** When the file this route comes from was last checked against its sources (YYYY-MM-DD). */
  checked: string;
};
/** `checked`: the oldest date among the files its routes come from. `none`: why there's no route at all. */
export type Giving = { checked: string; ways: Way[]; none?: string };

const ORDER: Record<Way["kind"], number> = { charity: 0, "effective-giving": 1, evaluator: 2, platform: 3, network: 4 };

/** Parses and checks the files: every error names its file. A charity id must be one of `charities`.
 * A charity's own file comes first; an intermediary's list adds its routes to each charity it names, in
 * the countries the charity's file has no route through that intermediary for. */
export function loadGiving(rawIntermediaries: unknown, rawCharities: unknown[], charities: Set<string>, charityNames: Map<string, string>, rawLists: unknown[] = []) {
  const errors: string[] = [];
  const byCharity = new Map<string, Giving>();
  const im = Intermediaries.safeParse(rawIntermediaries);
  if (!im.success) return { byCharity, files: new Set<string>(), errors: [`giving/intermediaries.json: ${z.prettifyError(im.error)}`] };
  const own = new Map<string, CharityGiving>();
  for (const raw of rawCharities) {
    const name = (raw as { charity?: string })?.charity ?? "?";
    const parsed = CharityGiving.safeParse(raw);
    if (!parsed.success) {
      errors.push(`giving/charities/${name}.json: ${z.prettifyError(parsed.error)}`);
      continue;
    }
    const g = parsed.data;
    if (!charities.has(g.charity)) errors.push(`giving/charities/${g.charity}.json: unknown charity ${g.charity}`);
    if (own.has(g.charity)) errors.push(`giving/charities/${g.charity}.json: listed twice`);
    if (g.routes.length && g.none) errors.push(`giving/charities/${g.charity}.json: has routes, so no \`none\``);
    own.set(g.charity, g);
  }

  const add = (charity: string, checked: string, way: Way) => {
    const g = byCharity.get(charity) ?? { checked, ways: [] };
    if (checked < g.checked) g.checked = checked;
    g.ways.push(way);
    byCharity.set(charity, g);
  };
  const viaIntermediary = (at: string, id: string, r: { label?: string; countries?: string[]; url: string; note?: string }, source: string, checked: string): Way | undefined => {
    const via = im.data[id];
    if (!via) {
      errors.push(`${at}: unknown intermediary ${id} (giving/intermediaries.json)`);
      return;
    }
    return { via: id, name: r.label ?? via.name, kind: via.kind, url: r.url, countries: r.countries ?? via.countries, note: r.note, about: via.note, source, checked };
  };

  for (const g of own.values()) {
    byCharity.set(g.charity, { checked: g.checked, ways: [], ...(g.none && !g.routes.length && { none: g.none }) });
    g.routes.forEach((r, i) => {
      const at = `giving/charities/${g.charity}.json routes[${i}]`;
      if (r.via === "charity") {
        if (!r.countries) errors.push(`${at}: a charity's own route names its countries`);
        add(g.charity, g.checked, { via: "charity", name: r.label ?? charityNames.get(g.charity) ?? g.charity, kind: "charity", url: r.url, countries: r.countries ?? [], note: r.note, source: r.source, checked: g.checked });
        return;
      }
      const w = viaIntermediary(at, r.via, r, r.source, g.checked);
      if (w) add(g.charity, g.checked, w);
    });
  }

  const seenLists = new Set<string>();
  for (const raw of rawLists) {
    const name = (raw as { intermediary?: string })?.intermediary ?? "?";
    const parsed = GivingList.safeParse(raw);
    if (!parsed.success) {
      errors.push(`giving/lists/${name}.json: ${z.prettifyError(parsed.error)}`);
      continue;
    }
    const l = parsed.data;
    if (!im.data[l.intermediary]) errors.push(`giving/lists/${l.intermediary}.json: unknown intermediary ${l.intermediary} (giving/intermediaries.json)`);
    if (seenLists.has(l.intermediary)) errors.push(`giving/lists/${l.intermediary}.json: listed twice`);
    seenLists.add(l.intermediary);
    for (const [charity, entry] of Object.entries(l.charities)) {
      const at = `giving/lists/${l.intermediary}.json ${charity}`;
      if (!charities.has(charity)) {
        errors.push(`${at}: unknown charity ${charity}`);
        continue;
      }
      // The charity's own file wins in the countries its routes through this intermediary cover: it was
      // checked against the charity's own pages. The list adds the other countries.
      const covered = new Set(
        (own.get(charity)?.routes ?? []).filter((r) => r.via === l.intermediary).flatMap((r) => r.countries ?? im.data[l.intermediary]?.countries ?? []),
      );
      for (const e of Array.isArray(entry) ? entry : [entry]) {
        const w = viaIntermediary(at, l.intermediary, e, e.source ?? l.source, l.checked);
        if (!w) continue;
        w.countries = w.countries.filter((c) => !covered.has(c));
        if (w.countries.length) add(charity, l.checked, w);
      }
    }
  }

  for (const g of byCharity.values()) {
    g.ways.sort((a, b) => ORDER[a.kind] - ORDER[b.kind]);
    if (g.ways.length) delete g.none;
  }
  return { byCharity, intermediaries: im.data, files: new Set(own.keys()), errors };
}

/** Days from `checked` (YYYY-MM-DD) to `today`. */
export function ageInDays(checked: string, today: string): number {
  return Math.round((Date.parse(today) - Date.parse(checked)) / 86_400_000);
}

/** After this many days a file's routes are due for a re-check (docs/giving.md, scripts/giving-links.ts). */
export const RECHECK_DAYS = 365;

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
