# Giving: where a gift is tax-deductible

A charity's page has one donate button. It goes to the best way to give from the visitor's country and,
when a gift from there is tax-deductible, says so in its label ("Donate · tax-deductible in Germany"); its
tooltip names the route. The country is detected, or chosen under "Give from" in Your values, and kept in
the browser (`localStorage`, `charityevals:giving-country`).

The same routes for every country at once are in the page's HTML, under "Where a gift is tax-deductible"
on the charity's main page (`src/components/GivingTable.astro`): each country, each route there (its own
entity or an organisation that passes the gift on, with the link to give), the source and the date its
file was checked, and a link to the country's hub where there is one. It is the version search engines and
visitors without JavaScript read; the donate button stays the one the visitor's country picks.

## Country hubs

`/give/<country>` (`src/pages/give/[country].astro`, `src/lib/give-hubs.ts`) lists every charity with a
checked, tax-deductible way to give from one country, in the order of the rankings at the default values,
with its estimate and range, the first route there, its fee or cap, a donate link, the source and the date
checked. Only countries with at least `HUB_MIN` (5) checked charities get a page, so there are no thin
pages for countries with one or two; `/give` lists the hubs and names the other countries with their
counts. The slug is the country's English name (`united-kingdom`, `hong-kong`). A country passes 5 when
routes are added and gets its page on the next build.

### Translations

Hubs for countries where German, Dutch or French is spoken are also at `/<lang>/give/<country>` (the English
slug, so every version maps to the English one): German for Germany, Austria and Switzerland, Dutch for the
Netherlands and Belgium, French for France, Belgium and Switzerland (`HUB_LANGS`, `src/lib/hub-i18n.ts`).
The English URLs are unchanged. One component draws every version (`src/components/GiveHub.astro`); only
the hub's own words are translated (headings, intro, column labels, notes, the tax calculator's labels and
rule text, `words` in `src/lib/tax-relief.ts`). Charity names, the routes' notes and the data stay as they
are, links to charity pages go to the English pages, and the header and footer stay English (marked
`lang="en"`). Each version has its own canonical URL, `hreflang` links to the others with the English one
as `x-default`, and a language switch under the breadcrumb; the sitemap picks the pages up on its own. Tax
terms follow the authority's own wording (Sonderausgaben, Spendenabzug, giftenaftrek, réduction d'impôt),
and the text never says "rated" or "recommended" in any language (`src/lib/hub-i18n.test.ts`). A new hub
in one of those countries gets its translations on the next build; a new country needs its names in
`PLACE`.

### Tax calculator

A hub whose country has a checked rule in `src/lib/tax-relief.ts` shows a calculator above the table
(`src/components/TaxCalculator.tsx`): the visitor types a gift and, where the rule needs them, picks a tax
band, how they file or the kind of gift, and may give an income for a cap or floor; it says what the gift
costs after tax relief and, where the charity claims a top-up (UK Gift Aid, Ireland's scheme), what the
charity receives. It is an estimate: the rule's assumptions, limits, the tax year and the tax authority's
own pages are under it, with the date they were checked.

Each rule is checked against the tax authority's own website (not a charity's or an adviser's summary)
before it goes in, and `src/lib/tax-relief.test.ts` reproduces the authority's worked examples where it
gives them. A country whose authority we couldn't read gets no calculator rather than a guess (Australia:
the ATO's site turns automated requests away; Belgium: SPF Finances asks for a captcha; Switzerland: the
deduction is cantonal). Re-check every rule when a tax year starts: update `taxYear`, the figures and
`checked`.

## Where the country comes from

1. The visitor's own choice, if they made one.
2. Otherwise the country Cloudflare sees their connection come from: `GET /api/country`
   (`worker/country.ts`) answers `{"country": "DE"}` from `request.cf.country`, never cached and never
   stored or logged. The page keeps the answer for the tab (`sessionStorage`).
3. Otherwise the region of the browser's language (`de-AT` → Austria), e.g. in `astro dev`, where there
   is no Worker.

"Give from" marks a detected country "(detected)" in its menu.

## The data

`giving/intermediaries.json`: organisations that take a gift and pass it on to the charity the donor
picks, with the countries where a gift through them is tax-deductible, a `kind` (`evaluator`,
`effective-giving`, `platform`, `network`), the page that says so, and a `note` for donors (a fee, a minimum,
a cap on the deduction), exported with every route through it in `/data/charities.json`.

`giving/lists/<intermediary id>.json`: every charity on the site that one intermediary passes gifts on to,
with the page to give on for each (`url`, and `countries`, `note`, `label` or a `source` of its own where
needed), the intermediary's page that lists them (`source`) and the date it was compared with it
(`checked`). One list fills many charities: when Effektiv Spenden adds a charity, that's one line in its
list. A charity's value can be an array when the intermediary has a different page per country.

`giving/charities/<charity id>.json`: a charity's own routes, checked on the date in `checked`. Each route is
either the charity's own registered entity (`"via": "charity"`, with its `countries`) or an intermediary
(`"via": "<intermediary id>"`, inheriting its countries unless the route names its own) that the charity's
own pages name. A route here through an intermediary replaces that intermediary's list entry for this
charity in the countries the route covers; the list keeps the others. Every route has the `url` to give on (with the charity already chosen where the form allows) and a
`source`: the page that says a gift by this route reaches the charity and is deductible in those countries.
A `note` says what a donor should know (Gift Aid, a minimum, a restriction to one programme). `routes` can
be empty when the lists carry every route, or when there is no route at all; then `none` says why (a
501(c)(4), a government body).

**Every charity that isn't an idea has a file**: `npm run check` fails without one, so a new charity
can't land without its routes checked (the giving-routes skill, which build-cea and import-cea call). The
page's `checked` date is the oldest of the files its routes come from.

The button goes to the best route for the visitor's country: the charity's own entity first, then a
national effective-giving organisation, an evaluator's form, a donation platform, and a cross-border
network last (they usually charge a fee). Where no route is known for the country, or the charity has no
file yet, the button goes to the charity's `donate` link and its label says nothing about tax.

When a charity's `donate` link goes through an evaluator (`donate_via`, e.g. GiveWell for Malaria
Consortium), the routes follow it: the evaluator's form, and the effective-giving organisations that
fund the same programme, rather than the charity's general fund.

Ideas never get a donate box: no charity runs them yet.

"Give from" in Your values also filters the rankings (and each cause's and evaluator's): "Any country"
shows every charity; a country shows only charities with a tax-deductible way to give from it, with a line
above the list saying how many have been checked, since a charity missing from it may simply not be
checked yet.

`npm run check` validates the files (known charity and intermediary, real ISO country codes, a source
for every route). The charities JSON (`/data/charities.json`) carries the routes as `tax_deductible`, each with its `source` and `checked` date.

## Adding a charity

Use the giving-routes skill (`.claude/skills/giving-routes/SKILL.md`):

1. Read the charity's own donate page and any "giving from outside the US" page it links: its own
   entities and the countries each gives receipts in, and the intermediaries it names. Write
   `giving/charities/<id>.json` with a `source` on every route and `checked` set to today.
2. Check the intermediaries' lists (each `giving/lists/*.json` names its `source`; Giving What We Can's
   [tax-deductibility guide](https://www.givingwhatwecan.org/get-involved/tax-deductibility) names one
   organisation per country) and add the charity to each list that names it.
3. `npm run check`, then `npx tsx scripts/giving-links.ts --charity <id>`.

## Keeping it fresh

- `npx tsx scripts/giving-links.ts` loads every link in giving/ and lists the broken ones (exit 1) and the
  sites that turn automated requests away (check those by hand). `--stale` checks only files not
  re-checked within a year, `--charity <id>` one charity.
- `.github/workflows/giving-links.yml` runs it every Monday and opens, or updates, the issue "Giving
  routes: broken links or due for a re-check" when a link breaks or a file's `checked` is over a year old.
- `npm run check` lists files due for a re-check (`RECHECK_DAYS`, src/lib/giving.ts).
- A time-limited status (Ge Effektivt's Swedish approval runs to 31 December 2026) goes in the
  intermediary's `note`, so it's visible when it lapses.
