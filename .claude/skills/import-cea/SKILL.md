---
name: import-cea
description: Import a published cost-effectiveness analysis (GiveWell, ACE, HLI, Rethink Priorities, a charity's own sheet) into a charityevals model JSON that reproduces the source's numbers in the evaluator view and reaches years of healthy life per 1,000 dollars in our view by the standard steps. Use when asked to import, add, model or re-create a CEA from a Google Sheet, xlsx or write-up. For a charity with no evaluator CEA, use build-cea; to review a model, use audit-cea.
---

# Import a CEA

This skill turns an evaluator's published cost-effectiveness analysis into a charityevals model JSON
with two views: the **evaluator view** reproduces every number of their sheet; **our view** carries
their bottom line on to **years of healthy life per 1,000 dollars donated**, the site's one scale, by the
same steps as every other model, so charities rated by different evaluators can be ranked side by
side. Terms: [glossary](../build-cea/references/templates.md#glossary).

Job: **reproduce the evaluator's model faithfully, then normalise it.** Their rows, numbers and
rates stay theirs (layer E, the evaluator's rows, checked in the evaluator view); our standard steps
come after their bottom line (layers A–C: shared accounting levers, bridges to a standard outcome, the
conversion to the scale; normalization.md section 1). Disagreements never go silently into their
numbers: a reader can find the cell where we stop agreeing.

Read first: **docs/normalization.md** (the principle, the conversion per outcome kind, shared
conversions 2.7, money moved 2.8, won reforms 2.9, the invariants in section 3, the owner decisions of
2026-10-30 and 2026-10-31). The checks are
src/engine/invariants.ts; the schema is src/engine/schema.ts.

Worked examples to copy: the newest import of the same evaluator and kind of sheet (its links are the
ones yours needs); models/global-health/malaria-consortium-smc.json (`output.native`, `ours` section, PV
on `$discount_rate`, credit by share of resources).

**One consistent way** (owner, 2026-10-31; INV-2c checks it): wherever charityevals has its own
version of a conversion (an exchange rate between outcomes, a DALY definition, value of life,
discounting, species or sentience weights, a cash benchmark, currency rates in facts/fx.json), our view
uses ours, as a visible "changed for consistency" row, the evaluator's figure in `published`; never
keep the evaluator's own conversion in our view, or two charities would differ by their evaluators'
rates rather than their work. Every slider must move every model it concerns. Where an evaluator gives
a best guess and other cases (conservative, optimistic), our view takes the best guess like everywhere
else; the other cases become the range. The evaluator view (pins and `published`) still reproduces
every `expected` (the sheet's cached values).

## 1. Find the source

- Don't import unfinished work (the evaluator doesn't stand behind it yet): a sheet or tab marked "in
  progress", "draft" or "WIP" that the evaluator hasn't published. Record it in `inventory/` as "not
  imported: unfinished".
- An idea or incubation report's estimate is `theoretical` (`{ reason, runs?, url, checked }`): on the
  Ideas page, never ranked (normalization.md, decisions of 2026-10-31, 1). `charity` is the charity that
  took the idea up (`runs`: what it does today, cited) or the idea's own record (no `runs`). AIM ids
  `<charity>-aim`; `published` the report's month.
- An owner with `published: false` in owners.json asked us not to publish its models yet: don't import
  them; record them in `inventory/` as "not imported: owner's request".
- The evaluator's write-up and its sheet. Record publisher, title, URL, sheet URL, `published`
  (the ranking uses it), today as `retrieved`, and `license` (the source's own terms).
- The write-up's CEA section explains why each number is what it is: that is explainer material.

## 2. Get the rows

- **By hand** (hand-built model): `.venv/bin/python -I scripts/sheet-dump.py "<sheet url>" --cols A:F > dump.jsonl`
  in a scratch folder. Read the main tab fully; follow cross-tab references only until you can tell
  a leaf (copy the value, cite the cell) from a step worth modelling.
- **In bulk**: `python3 scripts/convert-sheet.py sheet.xlsx --spec spec.json --out models/grants/<owner>`
  (Guesstimate: `scripts/convert-guesstimate.py`). Bulk models live in `models/grants/`, carry
  `bulk: true`, and still follow every rule below. The spec sets `estimate_basis` (what the dollar
  is: `past_average`, `marginal` or `unit_cost`; section 5); the GiveWell importer sets `marginal`.
  - GiveWell grant sheets: `scripts/import-givewell-grants.py` (runs `scripts/link-parameters.py`),
    then `python3 scripts/link-resource-shares.py`. The other link-*.py scripts rewrite every model:
    don't run them; copy the newest sibling's links by hand (deaths, discount, `@cash`, shared facts).
  - A multiple of cash taken from the sheet's own live GiveDirectly tab converts with that tab's
    figure, not `@cash` (else valuing income more lowers the result).
  - Then `scripts/missing-data.ts` (classified, §5), `scripts/beneficiary-countries.ts` (INV-20), `scripts/summaries.ts`, `scripts/bulk-writeups.ts`, and record the
    import in `inventory/`. Many at once: [references/batch.md](references/batch.md).

## 3. Reproduce the evaluator (layer E)

- Every model has a `charity` (charities/) and an `owner` (owners.json). A charity another evaluator
  already models gets a new model id `<charity>-<owner>`, never a second charity record.
- One row per meaningful sheet row, same order, in sections matching the sheet's headings (no
  `kind`: evaluator is the default).
- Inputs: `kind` (`observed`, `estimate`, `judgment`) and `source.cell` always, plus title/url where
  the sheet names one. A subjective figure is `judgment` whoever made it: an evaluator's guessed
  probability or "best guess" cost, a credit or responsibility share, years a win counts, a moral
  weight; a figure read from a dataset (GBD, a survey, accounts) is `observed`. Ranges only from the
  source (GiveWell Inputs tab, ACE bounds, RP intervals), meaning: `interval` (GiveWell's
  25th-75th percentiles 0.5; default 0.9) and `shape` where the source's tool says; a range you add says
  "range is ours". No range on a calendar year or timeline index (unit "Year"). Every input states
  its `domain` (INV-27).
- Formulas in src/engine/expr.ts syntax; a missing function goes into `FUNCTIONS` with a test.
- `expected` = the sheet's cached value on every formula row, including the evaluator's bottom line.
  Set `output.native` to that row and its unit (INV-6: the evaluator's bottom line reproduces).
- Shared data from facts (`@kenya.ppp_factor_2017`, `@givewell*`, `@givewell_shared` (GiveWell's house
  constants: resource sharing, long-term income block, funders' money, CYP and stillbirth values),
  `@gbd_disability_weights`, `@moral_weights`, `@sad_factors`, `@wellby_factors`): reuse before adding;
  new shared data goes into the facts file. Before typing a number, search facts/ (preflight flags a
  typed copy; only place and year justify a different value, recorded as a waiver). Another evaluator's
  copy of GiveWell's figure reads the `@givewell_shared` fact, its own number in `published`.
- Where our view uses another number inside layer E (a shared fact, a correction): the row holds ours,
  `published` holds the evaluator's, and the explainer says "changed for consistency", their number
  and why. The evaluator view uses `published`, so the sheet still reproduces.
- A programme that fits no step gets a bridge to the scale (normalization.md 2.6) with ranged judgments.
- **Mark** (normalization.md 2.16, 2.18, 2.25) side-effect rows `side_effect` where it enters, lives
  that never start `never_started`, and a one-off event's chance `single_event` (`{ with }` for chances that move together,
  `{ one_of }` for scenarios), never a yearly rate or a share of many.

## 4. Shared levers (layer A), pinned in the evaluator view

`evaluator: { name, assumptions }` pins every assumption layer E reads to the evaluator's own value
(INV-5, INV-8), so their sheet still reproduces:
`resource_shares: 0`, their `discount_rate`, `uov_per_daly` (else 2), `daly_per_child_death: 116.25262 / uov_per_daly`,
their `uov_per_ln_consumption` where the sheet uses its own, and for AIM (Ambitious
Impact) SADs models `chicken_vs_person: 0.463966` (`@aim_sads.chicken_2024`) with `rp_species_weights: 0`.

- **Deaths** read `@moral_weights.<age band> * $life_value_multiplier` (a `@death_ages` mix for many ages);
  in a WELLBY model only through `wellbys_from_uov` in an `ours` section (INV-17, normalization.md 2.3).
- **Depression** reads the shared GBD anchor (`@depression.*`, `@wellby_factors.*`; normalization.md 2.3);
  HLI models pin `daly_per_wellby` at 0.575 in the evaluator view.
- **Future benefits** read `$discount_rate`. A frozen present value (a cached `=PV(…)`) is rebuilt
  from the sheet's inputs (`pv`, `pv_annuity_due`) with the sheet's value as `expected`. Decay rates
  and "opportunities get worse" rates are the sheet's own inputs, not the discount rate. An evaluator
  that doesn't discount (HLI) gets our discounting step in an `ours` section, pinned to 0.
- **Credit by share of resources** (`$resource_shares`). On: every contributor's money and staff's
  forgone pay share the outcome.
  - Leverage, funging and crowding-in/out steps become `if($resource_shares, <none>, <theirs>)`.
  - Where the sheet divides by the grantee's spending, divide by all contributors' spending when on
    (`if($resource_shares, total_spending_by_all_contributors, …)`).
  - The evaluator's own credit share (ACE's "contribution by other organisations") stays and applies
    in both modes.
  - Staff pay: an `ours` section with `staff_cost_share` (the program's own data, else the sector
    defaults in `SECTORS`, scripts/link-resource-shares.py), `salary_gap`, `salary_sacrifice`,
    `donor_cost_share = … if($resource_shares, salary_sacrifice, 0)`, and the per-donor-dollar row.
  - For GiveWell models, scripts/link-resource-shares.py does all of this.
- **Mobilised or own delivery** (`mobilised`; normalization.md 2.24, INV-22): `true` where the good is
  done with resources others commit only because of the organisation (money moved, a government's or
  company's delivery of what it advised or won, research adopted), `false` for own delivery. If true: a
  row `mobiliser_share = $mobiliser_share` in an `ours` section, the row after `output.native`
  multiplied by it, and `mobiliser_share: 1` in `evaluator.assumptions`. No cut twice (normalization.md
  2.10, 2.12, 2.24): a credit share counting adopters is re-judged to co-advocates (theirs in
  `published`; audit-model notes `credit-adopters`); ours replaces the evaluator's, never stacks.
  scripts/link-mobiliser-share.py
  does the field, row and pin from its RULES (by evaluator and kind of programme): run it last.

## 5. Our steps to the scale (layers B and C)

- `output.unit` is `uov`, `daly`, `wellby`, `ced` or `tco2e` (INV-1). **One consistent way** (above;
  normalization.md 1 and 2.7): every conversion the evaluator made in its own way reads the shared
  version in our view: `$uov_per_ln_consumption`, `@moral_weights`, `@depression.dalys_per_phq9_point_year`,
  `@cash.uov_per_dollar` (behind a multiple of cash), `@fx` (the IRS yearly average where the IRS lists
  the currency, else the World Bank's, for the year the rate is for; scripts/link-fx.py),
  `$discount_rate`. A concept two models use with different values and no shared version gets a new
  shared fact. `$uov_per_daly` in a row only with the evaluator's implied rate pinned.
  A model whose outcome mixes kinds (AIM's "DALY-equivalents" folding in income and deaths) is split
  into its parts, each converted with our rates.
- A floor in text ("more than 10x") is taken at the floor, labelled "at least".
- **A past average is not the next dollar.** Where the model's cost-effectiveness is an organisation's (or
  programme's) past spending over what that spending won (campaign or policy wins, papers, money moved;
  not a unit cost of delivery, not a projected budget), multiply by `@next_dollar.<charity id, - as _>`
  (facts/next_dollar.json; write it by normalization.md 2.10 if missing) in an `ours` section (`published` 1). Set
  the model's `estimate_basis`: `past_average`, `marginal` (the next grant or planned work) or
  `unit_cost` (a price per item delivered); INV-18 checks that only `past_average` reads the slider.
- **Missing data** (normalization.md 2.12, INV-21): classify the model in scripts/missing-data.ts
  (`thin_share`, reason; glossary "measured / thin") and run it. Validity adjustments stay; a generic
  weak-evidence haircut becomes 1 in our view (`SWAPS`, theirs in `published`).
- **Climate** (normalization.md 2.5): the output is tonnes per dollar (`1 / cost per tonne`, in `tco2e`);
  rows `years_until_avoided` (wait discounted at `$discount_rate`), `air_pollution_weight` and
  `extra_deaths_per_tco2e` and `methane_share` (methane's part of the tonnes) in an `ours` section, each sourced or a ranged judgment.
- Counterfactuals subtracting what the founders or money would have done elsewhere aren't used in our
  view (the ranking is that comparison); funging and leverage follow section 4's lever.
- **Life-equivalents** (GiveWell's 2017/2019 sheets): GiveDirectly's cost per life-equivalent reads
  `@moral_weights.uov_per_death_under5 * $life_value_multiplier / @cash.uov_per_dollar` (the sheet's in
  `published`); one labelled as a multiple of cash stays a cash multiple at the sheet's own ratio.
- **Years of benefit** a sheet sums at face value are discounted: `pv_annuity_due(1, years_discount_rate, years)` with
  `years_discount_rate = $discount_rate` (`published` = the evaluator's rate, 0 if none); an "opportunities get worse"
  rate stays and `$discount_rate` goes on top (INV-9b catches years summed at face value). Pin in `evaluator.assumptions` only what some row reads (INV-5b).
- **Won reforms** (corporate pledges, laws, regulations; normalization.md 2.9): the years a win counts read
  `$win_years_counted` (the evaluator's years in `published`, or "date without the campaign" = expected date +
  `$win_years_counted`); the wait until it takes effect and the years counted are discounted at `$discount_rate`;
  cage-free and broiler pledges kept read `@sad_factors.commitment_fulfilment_cage_free` / `_broiler`; coalition
  credit is `if($resource_shares, <charity's share of the campaigning groups' resources>, <evaluator's credit, kind judgment>)`.
  Meals replaced or animals spared multiply by `@sad_factors.production_response` (`published` 1).
- **Meta charities** (evaluators, fundraisers, effective-giving and research organisations: money
  moved, raised or influenced; INV-12, normalization.md 2.8): never the evaluator's own multiple of
  cash, counterfactual share or success chance in our view. Write the shared rows with
  `python3 scripts/moved-money.py <model> <destination set> [net]` (destinations read live with
  `#model-id`) and multiply money moved by `moved_dollar_net_value` (or a result already in counterfactual
  "EA dollars" by `moved_dollar_value`); a new organisation's chance of success reads
  `@meta.success_chance_new_org`, the evaluator's figure in `published`. Career changes use the shared
  `career_change_value`.
- Every row between `output.native` and `output.row` sits in a section with `kind: "ours"` and has
  no `expected` (INV-7).
- **Every way the work has impact** is in the model: a step the evaluator leaves out (what would have
  happened anyway, the charity's credit, a side effect) gets a row in our section, ×1 with its reason or a
  value; a programme or outcome neither models goes in `gaps` (build-cea Convention 14).
- The `summary` and write-up give the model's own reasons and never compare with other charities, a
  median, an average or peers: those move whenever models land (lint code `comparison`). Linking is fine.
- **Animals: the species step** (INV-3, normalization.md 2.4). Split SADs by species (`sads_<s>`,
  shares from facts such as `@sad_factors.meal_sads_share_<s>`), convert each with
  `ced_<s> = sads_<s> / @aim_sads.<s>_<v> * if($rp_species_weights, @welfare_ranges.<s>_vs_chicken, @aim_sads.<s>_<v> / @aim_sads.chicken_2024)`
  copied exactly, sum them into the output, and list the species in `output.species`. `<v>` is the
  SAD version whose weights are built into the figure the row divides in our view (the fact's note says);
  two versions for one species: a second pair `sads_<s>_<v>` / `ced_<s>_<v>`. Counts that
  aren't SADs use `ced_<s> = pain_days_<s> * @welfare_ranges.<s>_vs_chicken`. Only `ced_*` rows read
  `@welfare_ranges` or `@aim_sads`.
- **One SADs figure per physical change** (SAME-CHANGE): a row giving SADs for a change in
  facts/sad_factors.json (one with a `change` note) reads the fact, with the evaluator's figure in
  `published`, as in step 3.
- Outcomes not on the scale (papers, people reached, policy wins) need a bridge: our judgments, with
  ranges and reasons, in an `ours` section; a model without one isn't finished.

## 6. Ranking, the charity record, its logo, giving routes (giving-routes skill)

- Rules in src/engine/ranking.ts: per evaluator and program, the newest model by `source.published`
  (the sheet's own date, not the first grant page that links it) counts, hand-built or bulk alike
  (hand-built first on the same date). Side sheets never count (skeleton, value-of-information,
  breakeven, optionality, threshold, sensitivity copies: they test a decision, not estimate the
  charity), found by content as well as title (INV-16).
  The bottom line is the best-guess column at the grant's location or, for a sheet of many locations,
  the median of all of them, funded or not (the others as variants); never a bound or scenario column
  (INV-16 checks the location against the title). One dot
  per evaluator; the charity's row shows its primary evaluator's figure. Where the charity has `lines`,
  your model id must match a line's `models` pattern (edit the pattern), or it doesn't rank.
- charities/<id>.json gets `spending` (programme expenses, USD, the year, the accounts' URL and page) and
  `lines` (the accounts' finest split, each with `dollars`, `source` and, where a model of it exists, a
  `models` pattern over model ids), summing to programme spending (normalization.md 2.17); other
  currencies at facts/fx.json's rate. Each evaluator's figure stands alone, never blended with another's;
  under 90% coverage, a caveat. A model with location variants gets `locations` (every
  location, unfunded ones at 0, each with `weight_source`). Never guess a figure.
- **Logo** (a new charity record, and a new evaluator in owners.json as `owner-<id>`): `npx tsx scripts/fetch-logos.ts --only <id>` (the charity's own icon from its `website`, re-encoded
  to public/logos/<id>.webp and recorded in generated/logos.json). Then look at the file: a CMS default, a
  generic globe, a photo or someone else's mark is not its logo. If the fetch fails or picks wrong (16px
  favicon, bot wall, a Wix or Squarespace default), find the charity's own logo file on its site and run
  `--source <id>=<url>` (`--bg <id>=#rrggbb` for a white mark), and add the URL to OVERRIDES in the script
  so a full re-run keeps it. No website (a closed charity): its incubator's or a giving platform's copy.
  `npm run check` fails for any charity that isn't an idea without a logo.

## 7. Write-up

`writeups/<id>.md` for a charity's main model (`npm run check` fails without one). Copy the shape of
writeups/sinergia-animal.md and writeups/givedirectly.md:

- `###` headings, in this order, skipping any with nothing to say: Summary, What the charity does,
  How the impact happens, How the model works, What drives the result, Where we differ from
  <evaluator>, Biggest uncertainties, What isn't modelled, Sources.
- The summary opens with one plain sentence on what the charity does, then the result as a live
  figure: `**<span data-figure="headline" data-model="<id>">130</span> years of healthy life per 1,000 dollars**`.
- Results are always years of healthy life per 1,000 dollars, never multiples of GiveDirectly or another
  benchmark, and never set against other charities, a median or peers (they shift whenever models land). A number that moves with the sliders is a live figure; a fixed number says whose it is
  ("ACE's own figure, 94"). Other model numbers are placeholders (docs/prose-numbers.md), never typed.
- "Where we differ": one bullet per changed-for-consistency row and per step of ours (species
  weights, discounting, value of life, staff pay, credit by share of resources), with the
  evaluator's number.
- Links: references/pages.md.
- Plain language. Glossary terms (SADs, WELLBYs, DALYs, units of value, funging, leverage,
  counterfactual, moral weight, welfare range) get info tips from src/lib/glossary.ts: don't define
  them inline.
- **Story** in the model file (docs/story.md).

## 8. Verify

- `npx tsx scripts/preflight.ts <id>` passes. An `expected` mismatch means the translation is wrong:
  fix it, never `expected`. A flag checked by hand and found false (a coincidence of values, a word used
  otherwise) gets a waiver with its reason in src/engine/normalization-waivers.json; the allowlist
  stays empty. Remove stale waivers. An unstable simulation: fix the cause it prints in our view.
- `npx tsx scripts/summaries.ts`, `npm run check` (it fails on a missing logo or giving file), `npx vitest run`, `npx tsc --noEmit`, the page
  (`npm run dev`: the charity's logo shows, not initials); in a batch run these come after merging (references/batch.md).

## 9. Report

The evaluator's result (native unit) and ours in years of healthy life per 1,000 dollars, in both views;
how many `expected` values reproduce; the three biggest swings; every changed-for-consistency row
(their number, ours); every judgment that isn't the source's (ranges added, rows merged, tabs
skipped); funding weights added and their sources.
