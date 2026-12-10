# Audit: rule cattle-transport (facts and rule) and its follow-up cattle-transport-fixes, round 2

Rules: 0.18.1. Scoped verification on the strongest model (the fixes touched top drivers: the lives-added channel, the dairy serving).
Scope: round 1's high and mediums (inventory/rule-changes/cattle-transport-audit-r1.md) and the changes made for them:
scripts/_cattle-transport-fixes.py, scripts/_cattle-transport-facts.py, the record inventory/rule-changes/cattle-transport-fixes.md,
`git diff origin/main -- facts assumptions src/engine/lives-added.test.ts docs/normalization.md`, src/lib/exchange-rates.test.ts;
new problems those changes could bring (the five `animal_dalys_per_person_year_*` rows, `lives.bovine_supply_*`, the life-level dairy
blend, the percentile ranges, the meal-mix judgments, dairy-bred beef without the dam), the builder's open note on culled dairy cows,
and the AIM supermarket import's evaluator view. The three models' rounds are separate (audits/<id>/).

Verdict: **pass** (no open high or medium; 4 lows below).

## Round 1, high and mediums

| # | Round 1 | Status | Evidence |
|---|---|---|---|
| 1 | high: the lives-added rows drop the person-year's cattle share | **resolved** | All five `animal_dalys_per_person_year_*` formulas add `+ @sad_factors.meal_sads_share_cattle * @lives.bovine_supply_<g> / @lives.bovine_supply_world / @aim_sads.cattle_2024 * if($rp_species_weights, @welfare_ranges.cattle_vs_chicken, @aim_sads.cattle_2024 / @aim_sads.chicken_2024)` (the world row without the ratio), the same species step as `meal_ced_per_sad`. Recomputed by hand from the facts: world 133.3 chicken days a person-year (record: 133.3; 140.8 before the rule), low-income 26.2, lower-middle 51.6, upper-middle 186.7, high-income 241.1; the cattle term is 14%, 8%, 4%, 6% and 5% of them. src/engine/lives-added.test.ts checks every group by hand and that the cattle term is in it. The record's "3.4% less" sentence is corrected (cattle-transport.md line 5: 3.2% fewer SADs, 5.3% less harm in chicken days). |
| 2 | medium: dairy blend at the milking year, not the life | **resolved** | `sads_per_dairy_cow_life_2026` best √(137.1 × 852.9) = 342 (script `--print`: 341.85); cow-year derived (342 − calf 1.73 − rearing) / 5.06 = 65.4; both notes say so. Dairy serving 348.6 days / (4.5 × 2,750) × 0.25 × 0.586453 = 0.00413 (recomputed independently: 0.0041304). |
| 3 | medium: ranges as the sum of every end at once | **resolved** | Each row's low and high are now the 5th and 95th percentiles of its components drawn independently by the engine's own split log-normal (scripts/_cattle-transport-facts.py `draw`, the same Z90 split as src/engine/montecarlo.ts; normal floored at zero where a low is zero), 200,000 draws, seed 1; AIM's figure kept as the high end where higher. Re-run (`--print`) reproduces every stored value: cow-year 15.4–65.4–166, life 90.5–342–853, calf 1.22–1.73–3.20, veal 1.74–2.49–5.27, feedlot 7.86–30.6–76.5, pasture 15.2–44.4–76.5, cattle short journey 0.0861–0.127–0.279, sea 0.511–1.11–3.01. Dairy serving 0.00071–0.00413–0.0103 (low now 1/5.8 of the best, was 1/20), the yield drawn separately (2,000–9,000 kg as its 5th–95th). Documented in docs/normalization.md 2.4, in every row's PAIN note and in the script's docstring. Method sound: independence between components is the simulation's own assumption for ranged inputs. |
| 4 | medium: meal-mix parameters unranged, unanchored; dairy-bred beef at the veal figure | **resolved** | The meal note gives each judgment a best guess, range and anchor (a)–(g); dairy-bred animals now at the feedlot figure × (1 − 0.529, the dam's share of the itemised feedlot figure) = 14.4. Anchors fetched (table below): GLEAM's 44%, replacement rates 10–35% and fertility 72–84% (Table B2), USDA NASS's 23.483 million fed cattle marketed in 2025, EFSA's 4.3 million cattle moved between member states and ~3 million exported by sea, 3 million sheep moved and ~3 million sheep and goats exported by sea, FAOSTAT's 298.2 million cattle slaughtered in 2023. Each moves the meal by under 1% across its range, as stated. |

Round 1's lows: 5, 6, 7, 8, 9, 12, 13, 14 fixed as the record says (checked: four-figure shares, the sheep sentence in `aim_sads.cattle_2024`, the pasture heat-stress text, 2.4's general rule, "lawful slaughter is in no row"). 10, 11 and 15 stay open as lows (11, the owner's sign-off on `cattle_vs_chicken` 1.48 against decision 6's "cattle = pig ratio (1.55)", is still for the owner: docs/normalization.md line 2346 unchanged).

## What was recomputed

- Facts: `python3 scripts/_cattle-transport-facts.py --print` reproduces every stored cattle and transport row (above).
- The meal, independently of the fixes script (scratch, reading only the stored facts): fish 200.0, birds 73.4, pigs and other mammals 6.0,
  cattle, sheep and goats 4.81 days (dairy cows 0.0067 × 348.6, beef animals 0.037 × 34.18, sheep and goats 0.136 × 8.89); in 2024 units
  95.212 a person-year, 0.086951 a meal; shares 0.57324 / 0.35742 / 0.039723 / 0.029622. Stored: 95.21, 0.08695, 0.5732 / 0.3574 / 0.03972 /
  0.02962. Match.
- `lives.bovine_supply_*`: fetched Our World in Data's CSV of https://ourworldindata.org/grapher/per-capita-meat-type (FAOSTAT items 2731, 2732,
  2023): beef and buffalo + sheep and goat = low-income 3.376119 + 2.6710515 = 6.047, lower-middle 4.3712444 + 1.9882263 = 6.359, upper-middle
  9.965249 + 2.9073052 = 12.87, high-income 19.841278 + 1.7064888 = 21.55, world 9.077431 + 2.3316343 = 11.41. Verified to every digit.
- Imports: `npx tsx scripts/check.ts` line for the AIM supermarket import: "supermarket-plant-protein-ratio-aim 171.697 ced/$ evaluator 191
  0.48 years/$1k … 115 expected values reproduced". The evaluator view still reproduces.
- src/lib/exchange-rates.test.ts, sum test 9 → 3 decimals: justified. The four shares are stored to four significant figures (round 1's
  finding 5 asked for it), so their sum can be off 1 by up to about 1.1e-4 from rounding alone; it is 0.99994 (6e-5 short). 3 decimals
  (|Δ| < 5e-4) admits rounding and still fails on any real error of the kind round 1 found (a dropped share is ≥ 0.0296); 4 decimals
  (< 5e-5) would fail on rounding alone. The 6e-5 shortfall understates `meal_ced_per_sad` by 0.006%: normalising the four shares to sum
  to 1 in a scratch copy moves the most sensitive model, ai-consultation-engagement, by 0.5% and every other model by less. Not hiding an error.
  The ratio test's new 0.836 is 0.08695 / 0.104.

## The builder's open note: culled dairy cows in the beef count

A real double count. `beef_py` 0.037 is FAOSTAT's cattle slaughtered over world population (298.2 million in 2023, OWID's
animals-slaughtered-for-meat, fetched: 298.2 / 8.06 billion = 0.0370), which includes the culled dairy cows; `dairy_py` 0.0067 (about 54
million a year: one cow's life per her lifetime's milk, i.e. the cows culled each year, a fifth of a herd that is 5.06 years in milk) counts the same cows again in the dairy part with
her whole life and her journey to slaughter. The meal note's own reasoning on GLEAM's 44% ("the culled cows are the dairy part here") says
they belong there only. Size, recomputed: taking them out of the beef count (0.037 → 0.0303) moves the meal −0.14% (0.08695 → 0.08683), the
person-year 95.21 → 95.08, and the cattle share 0.02962 → 0.02825 (−4.6%); the builder's ~0.15% is right. On models (scratch copy of the facts,
audit-model): animal-law-enforcement −0.16%, PETA vegan outreach under 0.05%, ai-consultation-engagement −21% (finding 1 for why this is low).
The same head count likely also holds calves slaughtered for veal, which the dairy part already carries at the calf figure, a smaller overlap
in the same direction.

## Findings

| # | Severity | Item | Finding | Evidence | Fix | Effect |
|---|---|---|---|---|---|---|
| 1 | low | `sads_per_meal_replaced` and its shares, `lives.sads_per_person_year` (scripts/_cattle-transport-fixes.py `beef_py`) | Culled dairy cows counted twice: as dairy cows (their life and journey) and among the 0.037 beef animals a person-year (all cattle slaughtered). | Above. | Count beef animals as cattle slaughtered less the culled dairy cows: `beef_py` 0.0303 (0.037 − 0.0067), saying so in the meal note ("FAOSTAT's 298.2 million cattle slaughtered in 2023, less the dairy cows culled, which are the dairy part"); restate the meal (0.08683), the four shares (0.5740 / 0.3579 / 0.03978 / 0.02825) and the person-year (95.08). | Meal −0.14%; cattle share −4.6%; models ≤ 0.16% except ai-consultation-engagement (−21% of a net that is 0.02% of its gross: its benefit and cost, 5.946 and 5.947 chicken days a dollar, cancel to −0.0011; rounding the shares alone moves it 0.5%; absolute move 1.4e-6 years per $1,000 against a page range of −0.22 to 0.037; same sign and page text). Judged on the shared figures, low. |
| 2 | low | `lives.bovine_supply_*` (the cattle term of the five lives-added rows) | Dairy cows (49% of the cattle part in 2024 units: 0.0067 × 348.6 × 0.586 = 1.37 of 2.82) are scaled by each group's meat, not its milk; the note says so. Milk tracks income differently: FAOSTAT milk excluding butter, 2023 (OWID per-capita-milk-consumption, fetched): low-income 30.95, lower-middle 77.82, upper-middle 63.24, high-income 192.08, world 87.99 kg; ratios 0.35 / 0.88 / 0.72 / 2.18 against the meat ratios 0.53 / 0.56 / 1.13 / 1.89. Follows the site's existing convention (laying hens are scaled by poultry meat, not eggs), so not a new inconsistency. | With the dairy part scaled by milk (effective bovine ratios 0.444 / 0.716 / 0.929 / 2.032): the channel −2.3% (low-income), +2.2% (lower-middle), −0.8% (upper-middle), +0.4% (high-income). Scratch copy: animal-law-enforcement +0.2%, ai-consultation-engagement +35% (−6.5e-6 → −4.2e-6, same cancelling net as finding 1). | Add `lives.dairy_supply_<group>` (FAOSTAT item 2848, the OWID chart above, 2023) and split the cattle term in each of the five rows into its dairy part (the meal's dairy cows, 0.486 of the cattle share, as a shared row `sad_factors.meal_cattle_dairy_part`) × dairy ratio and the rest × the bovine ratio; do the same for laying hens by egg supply in the chicken term when it is next touched (one consistent way). | Channel ±2% by group |
| 3 | low | `sads_per_meal_replaced`, dairy-bred beef animals | The feedlot figure without the dam still carries weaning separation (0.27 days itemised), castration (0.47) and dehorning (0.22), parts of which the dairy calf figure already counts for the same animal (separation at birth, disbudding of 60%, early castration of 15% of dairy-born calves). | Items in scripts/_cattle-transport-facts.py; about 0.9 of 12.2 itemised feedlot days. | Value a dairy-bred animal at the feedlot figure less its dam's share and less its weaning-separation item (a dairy calf is separated at birth, in the calf figure), and say in the meal note that the calf figure's early castration (15% of dairy-born calves) and disbudding overlap the feedlot part's castration and dehorning for these animals by under a day. | Under 0.01% of the meal |
| 4 | low | `sads_per_dairy_cow_life_2026` high | Stored 853 (three figures) where the rule says the high end is AIM's 852.9. | facts/sad_factors.json. | Store 852.9. | None |

No new high or medium. The life-level blend (342, the cow-year 65.4 derived from it, documented in 2.4 and both notes), the percentile ranges
(method sound, documented), the meal-mix judgments and their anchors (fetched, all verified) and the dairy-bred valuation (finding 3 aside)
are as the rule says.

## Sources checked

| Row / component | URL | Status | Note |
|---|---|---|---|
| `lives.bovine_supply_*` (5 rows) | https://ourworldindata.org/grapher/per-capita-meat-type | verified | CSV, 2023, items 2731 + 2732, every value to the stored digits |
| Milk per person (finding 2) | https://ourworldindata.org/grapher/per-capita-milk-consumption | verified | CSV, 2023, item 2848 |
| Cattle slaughtered 298.2 million (anchors (d), (e); finding 1) | https://ourworldindata.org/grapher/animals-slaughtered-for-meat | verified | World 2023: 298,177,696 cattle |
| GLEAM 44% of beef from the dairy herd; dairy replacement 10–35%, fertility 72–84% | https://www.fao.org/3/i3461e/i3461e.pdf | verified | Section 4.1.1 ("56 percent … specialized beef sector and 44 percent by the dairy herd"); Table B2 |
| US fed cattle marketed 2025, 23.483 million | https://esmis.nal.usda.gov/sites/default/release-files/795783/cofd0226.pdf | verified | "Feedlots, Inventory, and Marketings by Size of Feedlot", all feedlots 2025 |
| EFSA cattle transport: 4.3 million between member states; ~3 million exported by sea | https://doi.org/10.2903/j.efsa.2022.7442 | verified | Full text via Europe PMC (PMC9449995); the publisher's page refuses scripts (403) |
| EFSA small ruminants: 3 million sheep between member states; ~3 million sheep and goats by sea | https://doi.org/10.2903/j.efsa.2022.7404 | verified | Full text via Europe PMC (PMC9449987) |

## Drivers

The fixes move what round 1 said they would: the lives-added channel now carries the person-year's cattle (5% of it worldwide, 14% in
low-income countries), the dairy serving rises 20% to 0.00413, the meal +0.2%. The figures still rest on the geometric middle with AIM's
unexplained dairy and beef totals and on judged pain hours for lameness and heat stress; what would most improve them is unchanged: AIM
publishing its cattle breakdown by condition. Models whose benefit and cost nearly cancel (ai-consultation-engagement) move by tens of
per cent for any change of a tenth of a per cent in the lives-added channel; their percentage moves measure the cancellation, not an error.
