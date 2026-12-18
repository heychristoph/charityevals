// Country giving hubs (/give/<country>, docs/giving.md): for each country with at least HUB_MIN checked
// charities, every charity on the site with a tax-deductible way to give from there, in the order of the
// rankings at the default values. Fewer than that and a page would be thin, so a country below it is
// listed on /give without a page of its own. Built at build time from giving/ and the default rankings.
import { lib, primaryOf } from "./data";
import { givingCharities, givingOf } from "./giving-data";
import { deductibleCountries, waysIn, type Way } from "./giving";
import { assumptionValues, isIdeaCharity } from "../engine/model";
import type { Charity } from "../engine/schema";
import { rankingsAt, type CharityResult } from "./use-results";

/** A country gets a hub page from this many checked charities. */
export const HUB_MIN = 10;

const names = new Intl.DisplayNames(["en"], { type: "region" });
/** Where the English name ICU gives is not what a donor would search for. */
const NAME: Record<string, string> = { HK: "Hong Kong" };
/** Names that read with "the" in a sentence ("from the Netherlands"). */
const THE = new Set(["US", "GB", "NL"]);

/** A country's name in English. */
export const countryName = (code: string) => NAME[code] ?? names.of(code) ?? code;
/** "the Netherlands", "Germany". */
export const countryInSentence = (code: string) => `${THE.has(code) ? "the " : ""}${countryName(code)}`;
/** The URL slug: the English name, lower case, hyphenated ("united-kingdom", "hong-kong"). */
export const countrySlug = (code: string) =>
  countryName(code)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** One charity on a country's hub: its figure in the default rankings (undefined when it has none) and its
 * ways to give that are tax-deductible there, in the order the donate button picks them. */
export type HubRow = { charity: Charity; result?: CharityResult; ways: Way[] };

let ranked: Map<string, { result: CharityResult; rank: number }> | undefined;
/** The rankings at the default values, worked out once for every hub. */
function defaultRankings() {
  if (!ranked) ranked = new Map(rankingsAt(assumptionValues(lib.assumptions)).results.map((r, i) => [r.charity.id, { result: r, rank: i }]));
  return ranked;
}

/** Charities with a page (not ideas) whose routes have been checked. */
const checked = () => givingCharities.filter((id) => primaryOf(lib, id) && !isIdeaCharity(lib, id));

/** Every checked charity with a tax-deductible way to give from `code`: ranked ones in the default
 * rankings' order, then the ones with no figure in the rankings, by name. */
export function hubRows(code: string): HubRow[] {
  const order = defaultRankings();
  const rows = checked().flatMap((id) => {
    const ways = waysIn(givingOf(id), code);
    return ways.length ? [{ charity: lib.charities.get(id)!, result: order.get(id)?.result, ways }] : [];
  });
  const at = (r: HubRow) => order.get(r.charity.id)?.rank ?? Infinity;
  return rows.sort((a, b) => at(a) - at(b) || a.charity.name.localeCompare(b.charity.name));
}

export type Hub = { code: string; name: string; slug: string; count: number };

/** Every country with a checked route, with how many charities: those with at least HUB_MIN get a page. */
export const giveCountries: Hub[] = (() => {
  const count = new Map<string, number>();
  for (const id of checked()) for (const c of deductibleCountries(givingOf(id))) count.set(c, (count.get(c) ?? 0) + 1);
  return [...count]
    .map(([code, n]) => ({ code, name: countryName(code), slug: countrySlug(code), count: n }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
})();

/** The countries with a hub page, most charities first. */
export const hubs = giveCountries.filter((h) => h.count >= HUB_MIN);
/** A country's hub path, if it has one. */
export const hubPath = (code: string) => {
  const h = hubs.find((x) => x.code === code);
  return h ? `/give/${h.slug}` : undefined;
};
