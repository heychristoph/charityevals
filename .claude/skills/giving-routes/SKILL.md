---
name: giving-routes
description: Find and record where a gift to a charity is tax-deductible and the link to give from each country (giving/: the charity's own registered entities, national effective-giving organisations' lists, evaluators, platforms), check every link loads, and keep it fresh. Use whenever a charity is added (build-cea and import-cea call it), when asked to add, check, refresh or fix donate links or tax-deductible routes, when an intermediary's list changes, or when the weekly giving-links issue opens.
---

# Giving routes

Every charity on the site that isn't an idea has `giving/charities/<id>.json`; `npm run check` fails
without one. The format, the order the page shows routes in and the country logic are in
[docs/giving.md](../../../docs/giving.md); the schema is `src/lib/giving.ts`. Read both first.

Three kinds of file, so one fact lives in one place:

- `giving/intermediaries.json`: each organisation that passes gifts on (evaluator, national
  effective-giving organisation, platform, cross-border network), once: its countries, kind, note, source.
- `giving/lists/<intermediary id>.json`: every charity on the site that intermediary passes gifts on to,
  with the page to give on. **One list fills many charities**: when an organisation adds a charity, add
  one line here, not a route in each charity's file.
- `giving/charities/<id>.json`: the charity's own registered entities (`via: "charity"`, with
  `countries`), any route only its own pages name, `checked`, and `none` when no route exists at all.
  A route here through an intermediary replaces that intermediary's list entry for this charity.

## Adding a charity (part of build-cea and import-cea)

1. **Its own entities.** From its donate page, footer and any "ways to give" / "give from outside the
   US" / "international donors" page: each registered entity, the countries it gives a deduction in, its
   page to give on, and a source that says so (its own page with the registration number, or the
   registry: ProPublica Nonprofit Explorer for a US 501(c)(3), the Charity Commission register for an
   English or Welsh charity, ACNC, the CRA list). Federations (MSF, Save the Children, UNICEF, Oxfam,
   WWF): each national section is its own route with a `label`, at least in US, GB, DE, CA, AU, NL, FR,
   CH, SE, NO.
2. **The intermediaries.** Search each list's source page in `giving/lists/` (and the intermediaries in
   `giving/intermediaries.json` without a list yet) for the charity; add it to each list that names it.
   Giving What We Can's [tax-deductibility guide](https://www.givingwhatwecan.org/get-involved/tax-deductibility)
   names one organisation per country. A new intermediary: add it to `giving/intermediaries.json` with a
   source, then its list file.
3. **No route at all** (a 501(c)(4), a government body, a company): `"routes": []` and a `none` sentence;
   when a sister entity is deductible (the ACLU Foundation for the ACLU), that's a route instead, with a
   `note`.
4. `npm run check`, then `npx tsx scripts/giving-links.ts --charity <id>`: every link loads. A 403 from
   a bot wall is listed as blocked: open it by hand.

Only record what a live page says today. Notes are short and for donors: Gift Aid, a minimum, a fee, a
cap on the deduction, "gifts fund its malaria programme only". Plain English, no em dashes.

## Many charities at once

Work per intermediary, not per charity: for each organisation in `giving/intermediaries.json`, read its
published list and write its `giving/lists/<id>.json` (every charity of ours it names). Then per charity
for its own entities only. Parallel subagents work well: one per few intermediaries, one per ~35
charities, each writing only its own files; give them this skill and docs/giving.md.

## Keeping it fresh

- `checked` on every charity file and list is the date it was last compared with its sources. Re-check
  a file and bump `checked` when you touch it.
- `npm run check` lists files not checked for over a year (`RECHECK_DAYS` in src/lib/giving.ts).
- `.github/workflows/giving-links.yml` runs `scripts/giving-links.ts` every Monday and opens (or
  updates) the issue "Giving routes: broken links or due for a re-check". To work it: fix or remove each
  broken route (find the new page, or drop the route if the organisation no longer passes gifts on),
  re-check each due file against its sources, bump `checked`, rerun the script, close the issue.
- An intermediary's time-limited status (Ge Effektivt's Swedish approval to 31 December 2026) goes in its
  `note`, and in your report, so it's re-checked when it lapses.
