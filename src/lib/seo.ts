// Search and social metadata: page titles and descriptions generated from the models, and the
// schema.org JSON-LD each page carries. Build time only. Nothing here states more than the page does:
// results are the page's own default-assumption figures, and models are credited to whoever made them.
import { lib, modelUrl, primaryOf, modelFile, rankable } from "./data";
import { assumptionValues, comparable, headline, modelsOf, type ResolvedModel } from "../engine/model";
import { formatYears, plainModelName, possessive } from "./format";
import { publisher, repo } from "./site";
import { licenceOf } from "./licence";
import { charityHeadline } from "../engine/figures";
import { charityOf, charitySentence, programsOf, wholeOf } from "./whole";
import { fillStory } from "./story";
import { updatedOn } from "./updated";

export const SITE = "https://charityevals.org";
export const SITE_NAME = "charityevals";
/** Other names people write the site by, so search engines show "charityevals" as the site name for
 * any of them (Google's site-name guidance: WebSite.alternateName). */
export const SITE_ALTERNATE_NAMES = ["charityevals.org", "Charity Evals"];
/** The site's own profiles elsewhere (Organization.sameAs). Only accounts the site controls belong
 * here. The GitHub organisation github.com/charityevals is not claimed yet: once it is (and the repo
 * moves there), add "https://github.com/charityevals" to this list. */
export const SAME_AS: string[] = [repo];
export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

export const abs = (path: string) => new URL(path, SITE).toString();

/** About what a search result shows of a title. */
export const TITLE_MAX = 60;
const SUFFIX = ` · ${SITE_NAME}`;

/** The document title: the page's own, plus the site name where it still fits a search result. */
export function documentTitle(title: string): string {
  const t = title.replace(/\s+/g, " ").trim();
  return t.includes(SITE_NAME) || t.length + SUFFIX.length > TITLE_MAX ? t : t + SUFFIX;
}

/** The canonical form of a built page's path: no ".html", no trailing slash (except the root). */
export function canonicalPath(pathname: string): string {
  const p = pathname.replace(/\.html$/, "").replace(/\/index$/, "/");
  return p.length > 1 ? p.replace(/\/+$/, "") : "/";
}

/** Shortens text to at most `max` characters at a word boundary. */
export function clip(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.–—-]+$/, "")}…`;
}

const firstSentence = (s?: string) => s?.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? s;
const monthYear = (d?: string) => (d ? new Date(d).toLocaleDateString("en-GB", { year: "numeric", month: "long" }) : undefined);

/** The page's own headline figure: years of healthy life per $1,000, default assumptions, our view
 * (what a first-time visitor sees). Undefined for units nobody converts. */
export function defaultYears(m: ResolvedModel): number | undefined {
  if (!comparable(lib, m)) return undefined;
  const av = assumptionValues(lib.assumptions);
  const v = headline(lib, m, av);
  // Below zero too: a net harm shows as one (docs/normalization.md 2.21).
  return Number.isFinite(v) && v !== 0 ? v : undefined;
}

/** A charity's figure as its main page leads with it (every programme, each over its locations,
 * src/engine/figures.ts), default assumptions, our view; undefined where nothing converts. */
export function charityDefaultYears(charity: string): number | undefined {
  const main = primaryOf(lib, charity);
  if (!main || !comparable(lib, main)) return undefined;
  const v = charityHeadline(lib, charity, assumptionValues(lib.assumptions));
  // A charity off the rankings (no ranked programme) leads with its main model's figure.
  if (v === undefined) return defaultYears(main);
  return Number.isFinite(v) && v !== 0 ? v : undefined;
}

const spaced = (s: string) => s.replace(/\s+/g, " ").trim();
/** Without what an evaluator's file name keeps in square brackets (the grant it was for, "copy"). */
const unbracketed = (s: string) => spaced(s.replace(/\[[^\]]*\]/g, " ")).replace(/\s+([,)])/g, "$1").replace(/^[,\s]+|[,\s—–-]+$/g, "");
/** Bracketed notes as a plain aside: "[Borno copy] GiveWell's …" → "GiveWell's … (Borno copy)". */
const unboxed = (s: string) => {
  const notes = [...s.matchAll(/\[([^\]]*)\]/g)].map((x) => x[1].trim());
  return notes.length ? `${unbracketed(s)} (${notes.join("; ")})` : spaced(s);
};

let names: Map<string, string> | undefined;
/** A model's name for titles and descriptions: plain words (no "CEA", versions or bracketed grant
 * notes), but never the same as another page's. Where the plain name is shared, the bracketed note
 * comes back as an aside, then the month it was published, and failing that, the evaluator's own name. */
export function seoName(m: ResolvedModel): string {
  if (!names) {
    const count = (f: (x: ResolvedModel) => string) => {
      const c = new Map<string, number>();
      for (const x of rankable) c.set(f(x).toLowerCase(), (c.get(f(x).toLowerCase()) ?? 0) + 1);
      return (x: ResolvedModel) => c.get(f(x).toLowerCase())! === 1;
    };
    const bare = (x: ResolvedModel) => unbracketed(plainModelName(x.name));
    const boxed = (x: ResolvedModel) => unboxed(plainModelName(x.name));
    const dated = (x: ResolvedModel) => `${boxed(x)} (${monthYear(x.source?.published) ?? "undated"})`;
    const bareOk = count(bare), boxedOk = count(boxed), datedOk = count(dated);
    names = new Map(rankable.map((x) => [x.id, bareOk(x) ? bare(x) : boxedOk(x) ? boxed(x) : datedOk(x) ? dated(x) : spaced(x.name)]));
  }
  return names.get(m.id) ?? unbracketed(plainModelName(m.name));
}

const CAUSE = { "global-health": "Global health", "animal-welfare": "Animal welfare", "catastrophic-risk": "Catastrophic risk", climate: "Climate", meta: "Meta" } as const;

/** A story page's own words at default values: its sentence (with the page's **bold**) and its likely
 * range (src/lib/whole.ts), for the whole charity on its main page. The embed card (src/lib/card.ts) says
 * the same. */
export function storyFigure(m: ResolvedModel, primary: boolean): { sentence: string; low: number; high: number } | undefined {
  if (!m.story) return undefined;
  const av = assumptionValues(lib.assumptions);
  const programs = primary ? programsOf(m) : undefined;
  const c = programs && charityOf(programs, av, {});
  const w = c ? undefined : wholeOf(m, av, {});
  const sentence = c ? charitySentence(c) : fillStory(m.story.sentence, w!.values, w!.modelled, formatYears);
  const [low, high] = c ? [c.low, c.high] : [w!.low, w!.high];
  return sentence ? { sentence, low, high } : undefined;
}

/** "3.1 to 12", or one figure where both ends round the same. */
export const rangeText = (low: number, high: number) => (formatYears(low) === formatYears(high) ? formatYears(low) : `${formatYears(low)} to ${formatYears(high)}`);

function storyLead(m: ResolvedModel, primary: boolean): string | undefined {
  const s = storyFigure(m, primary);
  return s && `${s.sentence.replace(/\*\*/g, "")} ${rangeText(s.low, s.high)} years of healthy life per $1,000.`;
}

export function modelMeta(m: ResolvedModel) {
  const charity = lib.charities.get(m.charity)!;
  const owner = lib.owners.get(m.owner)!;
  const primary = primaryOf(lib, charity.id)?.id === m.id;
  const evaluators = new Set(modelsOf(lib, charity.id).map((x) => x.owner)).size;
  // Imported model names can be long and contain line breaks; some don't name the charity.
  const name = seoName(m);
  // A name "names" the charity when it has the charity's name, with or without what the name keeps in
  // brackets ("ARMoR (Alliance for Reducing Microbial Resistance)", "… (idea)").
  const forms = [charity.name, charity.name.replace(/\s*\([^)]*\)\s*/g, " ").trim(), ...[...charity.name.matchAll(/\(([^)]*)\)/g)].map((x) => x[1])];
  const named = forms.some((f) => f.length > 2 && f.toLowerCase() !== "idea" && name.toLowerCase().includes(f.toLowerCase()));
  // The first candidate that fits a search result (about 60 characters); else the last, which is still
  // unique: model names are. A model page's title always names its charity, the words people search
  // for: an evaluator's sheet name alone ("Cost-effectiveness analysis of insecticide-treated net (ITN)
  // distributions, Dec 2024") doesn't say whose work it is.
  const candidates = primary
    ? [`${charity.name}: cost-effectiveness (${owner.short})`, `${charity.name}: cost-effectiveness`, charity.name]
    : named
      ? [`${name}: ${owner.name} model`, `${name} (${owner.short})`, name]
      : [`${charity.name}: ${name} (${owner.short})`, `${charity.name}: ${name}`];
  // Our own models need no "(CE)": the title ends in the site's name.
  if (primary && (evaluators > 1 || owner.kind === "charityevals")) candidates.shift();
  const title = candidates.find((t) => t.length <= TITLE_MAX) ?? candidates.at(-1)!;

  // A charity's main page leads with the charity's figure; any other model page with its model's.
  const x = primary ? charityDefaultYears(charity.id) : defaultYears(m);
  const unit = m.output ? lib.assumptions.units[m.output.unit]?.label : undefined;
  const when = monthYear(m.source?.published);
  const by = owner.kind === "charityevals" ? "charityevals' own model" : `${possessive(owner.name)} model${when ? ` (${when})` : ""}`;
  // Long model names are in the title already; the description leads with the charity instead.
  const subject = name.length <= 50 ? name : charity.name;
  // A page that leads with a story describes itself the same way: its sentence and the likely range
  // (never one number), at default values, for the whole charity as its page shows it.
  const told = storyLead(m, primary);
  const lead = told ? `${charity.name}: ${told}` : x !== undefined
    ? `${subject}: ${formatYears(x)} years of healthy life per $1,000 on default assumptions, from ${by}.`
    : `${subject}: ${by}, in ${unit ?? "its own unit"} per dollar.`;
  const dek = firstSentence(charity.summary ?? m.summary);
  const tail = "Every input with its source and range.";
  const description = [dek, tail].reduce<string>((acc, s) => (s && `${acc} ${s}`.length <= 160 ? `${acc} ${s}` : acc), lead);
  return { charity, owner, primary, name, title, description: clip(description), cause: CAUSE[charity.cause] };
}

/** JSON-LD for a model page: the page, the charity it is about, the model as a dataset, breadcrumbs. */
export function modelSchema(m: ResolvedModel, description: string) {
  const { charity, owner, primary, name } = modelMeta(m);
  const url = abs(modelUrl(lib, m));
  const charityUrl = abs(modelUrl(lib, primaryOf(lib, charity.id)!));
  // When the page's own content last changed (the date the page and the sitemap show too).
  const modified = updatedOn(modelUrl(lib, m));
  const ownerNode = owner.kind === "charityevals"
    ? { "@id": ORG_ID }
    : { "@type": "Organization", name: owner.name, url: owner.url };
  const charityNode = {
    "@type": "NGO",
    "@id": `${charityUrl}#charity`,
    name: charity.name,
    ...(charity.website && { url: charity.website, sameAs: [charity.website] }),
  };
  // The terms the model can be reused under: a licence's address where it has one, else its wording.
  const lic = licenceOf(m);
  const license = lic.url ?? { "@type": "CreativeWork", name: lic.name };
  const dataset = {
    "@type": "Dataset",
    "@id": `${url}#model`,
    name: `${name}: cost-effectiveness model`,
    description: clip(m.summary && m.summary.length >= 50 ? m.summary : description, 5000),
    url,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isAccessibleForFree: true,
    ...(modified && { dateModified: modified }),
    license,
    about: { "@id": `${charityUrl}#charity` },
    keywords: ["cost-effectiveness analysis", CAUSE[charity.cause].toLowerCase(), charity.name, owner.name],
    distribution: [{
      "@type": "DataDownload",
      encodingFormat: "application/json",
      contentUrl: `https://raw.githubusercontent.com/heychristoph/charityevals/main/${modelFile(m)}`,
    }],
    ...(m.source && {
      // The evaluator's analysis this model reproduces, and its spreadsheet.
      isBasedOn: [
        {
          "@type": "CreativeWork",
          name: m.source.title,
          url: m.source.url,
          author: ownerNode,
          ...(m.source.published && { datePublished: m.source.published }),
          ...(m.owner !== "charityevals" && { license }),
        },
        ...(m.source.sheet ? [{ "@type": "DigitalDocument", name: `${m.source.title}: spreadsheet`, url: m.source.sheet, author: ownerNode }] : []),
      ],
    }),
  };
  const crumbs = [
    { name: "Rankings", url: abs("/") },
    { name: charity.name, url: charityUrl },
    ...(primary ? [] : [{ name, url }]),
  ];
  return [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${charityUrl}#charity` },
      mainEntity: { "@id": `${url}#model` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      ...(modified && { dateModified: modified }),
    },
    charityNode,
    dataset,
    breadcrumbList(crumbs, `${url}#breadcrumb`),
  ];
}

export function breadcrumbList(items: { name: string; url: string }[], id?: string) {
  return {
    "@type": "BreadcrumbList",
    ...(id && { "@id": id }),
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
}

/** The site and its publisher, on the home page. */
export function siteSchema() {
  return [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: abs("/"),
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: abs("/"),
      // Google wants a square raster logo of at least 112 px at a crawlable address: public/icon-512.png.
      logo: { "@type": "ImageObject", url: abs("/icon-512.png"), width: 512, height: 512 },
      email: publisher.email,
      founder: { "@type": "Person", name: publisher.name, url: publisher.url },
      sameAs: SAME_AS,
    },
  ];
}

/** Serialises JSON-LD for a <script> element: one @graph, with "<" escaped so no string can close it. */
export function jsonLd(nodes: object[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}

/** JSON-LD for /data/pay-and-overhead: the page and its table as a dataset (Form 990 figures and the
 * rankings' estimates), with the CSV as its download. */
export function payDatasetSchema(path: string, name: string, description: string, csv: string) {
  const url = abs(path);
  return [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": `${url}#dataset` },
    },
    {
      "@type": "Dataset",
      "@id": `${url}#dataset`,
      name,
      description: clip(description, 5000),
      url,
      creator: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      isAccessibleForFree: true,
      keywords: ["Form 990", "CEO pay", "overhead", "programme expense ratio", "charity cost-effectiveness"],
      spatialCoverage: "United States",
      isBasedOn: [
        { "@type": "CreativeWork", name: "IRS Form 990 e-file data", url: "https://www.irs.gov/charities-non-profits/form-990-series-downloads" },
        { "@type": "CreativeWork", name: "charityevals rankings", url: abs("/") },
      ],
      distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: abs(csv) }],
    },
  ];
}
