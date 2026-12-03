# Giving: where a gift is tax-deductible

A charity's page has one donate button. It goes to the best way to give from the visitor's country and,
when a gift from there is tax-deductible, says so in its label ("Donate · tax-deductible in Germany"); its
tooltip names the route. The country is detected, or chosen under "Give from" in Your values, and kept in
the browser (`localStorage`, `charityevals:giving-country`).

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

`giving/charities/<charity id>.json`: a charity's routes, checked on the date in `checked`. Each route is
either the charity's own registered entity (`"via": "charity"`, with its `countries`) or an intermediary
(`"via": "<intermediary id>"`, inheriting its countries unless the route names its own). Every route has
the `url` to give on (with the charity already chosen where the form allows) and a `source`: the page
that says a gift by this route reaches the charity and is deductible in those countries. A `note` says
what a donor should know (Gift Aid, a minimum, a restriction to one programme).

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
for every route). The charities JSON (`/data/charities.json`) carries the routes as `tax_deductible`.

## Adding a charity

1. Read the charity's own donate page and any "giving from outside the US" page it links: its own
   entities and the countries each gives receipts in, and the intermediaries it names.
2. Check the national effective-giving organisations' lists (Giving What We Can's
   [tax-deductibility guide](https://www.givingwhatwecan.org/get-involved/tax-deductibility) names one per
   country) for the charity, and use their page for it as the `url`.
3. Write `giving/charities/<id>.json` with a `source` on every route, set `checked` to today, and run
   `npm run check`.

Coverage so far (December 2026): the highest-ranked charities with a published route (Against Malaria
Foundation, Malaria Consortium, Helen Keller Intl, New Incentives, GiveWell, GiveDirectly, Development
Media International, Suvita, Arms Control Association, ALLFED, Rethink Priorities) and ACE's top
animal charities (The Humane League, Shrimp Welfare Project, Good Food Institute, Wild Animal Initiative).
