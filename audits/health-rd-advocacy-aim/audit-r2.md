# Audit: health-rd-advocacy-aim, round 2
Result: 2.902e-4 daly/$ = 0.1080 years of healthy life per 1,000 dollars (range 0.000–0.000, 98% of draws at or below zero, as audit-model prints them: the page's); cause median 0.7769 (×0.139). Verdict: fix needed.
Model-sha: 578b8f898032227119de36f3944f3092d3153cff86e93391214e9eb2ebecc624
Rules: 0.5.9
Scope: round 2 is a scoped verification. It checks only round 1's four highs and the changes made for them in commit 9e6ef360 (model, facts/survey_consumption.json, scripts/aim-links.json, writeups/health-rd-advocacy-aim.md), plus any new high or medium those changes introduced. Round 1's scope finding stands: AIM's October 2020 considered-idea report, its "CEA point estimate" tab, `theoretical` without `runs`.
Preflight: pass. The only lines are the known stale generated/ ones and a low simulation note on `@aid_value.oda_vs_cash` (the net is near zero once displaced aid is netted; round 1 expected this).
Previous round:
- #1 (high, double counting, `economic_dalys`): **resolved.** The new `gdp_loss_not_from_deaths` (judgment, share, {0.1, 0.25, 0.5}, interval 0.9, `published` 1) is anchored on the WB 2017 and KPMG 2014 passages and multiplies `economic_dalys`. The explainer no longer says "AIM's choice, kept", and the summary names the quarter.
- #2 (high, units, `gdp_loss_bearers_consumption`): **resolved.** It is renamed `gdp_loss_bearers_income` and reads the new fact `@survey_consumption.world_gdp_per_person_2019` (11,418) with no survey ratio and `published` 3919. I re-fetched the fact (below). The old fact `world_na_consumption_per_person_2019` is gone and nothing in the repository reads it any more (only stale agent worktrees mention it).
- #3 (high, normalization, `income_years_per_daly`): **resolved.** The row is now `$uov_per_daly / (ln(2) * $uov_per_ln_consumption)`, the decision 2026-10-31 item 4 form, with `published` 2.8. The evaluator pin `uov_per_ln_consumption` is now 1/ln 2 (1.4427), as in growth-policy-advocacy-aim. Every `expected` still reproduces. At the defaults the row is 2.30.
- #4 (high, normalization, `dalys_per_death`): **resolved.** The formula matches alliance-for-reducing-microbial-resistance-charityevals `amr_world_value_per_death` character for character, times `$life_value_multiplier / $uov_per_daly`, with `published`/`expected` 30. It is 22.28 DALYs per death at the defaults. The explainer gives the reason.

All four together land where round 1 projected: health 1,485 + economic 467.5 − displaced 997.7 = 954.6 net DALYs, 1.026 → 0.108 years per $1,000. The L2 change (`staff_cost_share` 0.8 from B3, `estimate`, domain share) and the L1/L3/L4 wording are fine and introduce nothing new. It has no effect at the defaults (`$resource_shares` off). The write-up's new "Biggest uncertainties" paragraph is accurate: 10m ÷ 1.91m ≈ 5×, and the result falls below zero at `oda_vs_cash` 2 (−0.0049). It makes no comparison with other charities, a median or peers.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| N1 | medium | structure / presentation | `story` | The fix commit left the model file with **two `story` keys**. It updated the one-line story at line 49 and also appended a second, pre-fix `story` object at the end of the file (lines 935–976). JSON.parse keeps the last, so the page, `story.ts` and `npm run check` all use the **stale** story. Its step reads "deaths and economic losses from drug-resistant infections averted", but our view now counts only a quarter of those losses. Its questions ask about `gdp_impact_2020`, which is not among the drivers, and leave out the value of the displaced aid, which the updated line-49 story asks about and which now decides the sign (4% of the spread, the top tornado input, and negative at 2). `story.ts --set` rewrites only the line before `"rows"`, which is shadowed, so the tool can't repair this. | `python3` duplicate-key check on the model: `DUP ['story']`. `git show 9e6ef360` adds the block at the end (`+ "story": {` after `"theoretical"`). `story.ts health-rd-advocacy-aim` DRIVERS: `fact:aid_value.oda_vs_cash` 4%, `gdp_impact_2020` absent. | Delete the trailing `"story": {...}` object (lines 935–976) and the comma after `"theoretical": {...}` before it. Keep the line-49 story, which already has the `displaced_value_per_dollar` question and the "part of the economic losses that isn't the dead's own lost work" step. Re-run `npx tsx scripts/story.ts health-rd-advocacy-aim --check`. | none (text only) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@survey_consumption.world_gdp_per_person_2019` (new fact, #2) | https://api.worldbank.org/v2/country/WLD/indicator/NY.GDP.PCAP.CD?format=json&date=2019 | verified | `"date":"2019","value":11417.5958587724` (fetched 2026-12-01); current US$, matches the quote and the value 11,418 |
| `gdp_loss_not_from_deaths` (#1) | documents.worldbank.org/.../final-report.pdf; KPMG 2014 | verified in round 1 | The quote in the row ("AMR impacts were modeled as shocks to labor supply and livestock productivity") is round 1's verified passage |
| `dalys_per_death` mix (#4) | facts/death_ages.json (GRAM 2021), shared | shared fact | Formula identical to the ARMoR model's |

## Drivers
Top inputs at the defaults (audit-model tornado, after the fixes):
1. `@aid_value.oda_vs_cash`, a shared judgment (0.4–2 → 0.176 to −0.005). The displaced aid is now about half of the gross benefit, so the sign turns on it.
2. `discount_rate`, shared slider (the benefits come 11–30 years out).
3. `mobiliser_share`, shared slider.
4. `missing_data_discount`, shared slider.
5. `win_years_counted`, shared slider.

Among the model's own inputs, `increase_in_annual_uk_r_and_d_spending_on_amr`, `ongoing_charity_costs` and `probability_of_success` are AIM's judgments (round 1). `gdp_loss_not_from_deaths` (our judgment, 0.1–0.5 → about −29% / +49%) is the new one. What would most improve the model: fix N1, then (round 1's suggestion) replace `gdp_loss_not_from_deaths`'s judgment with a sourced mortality/morbidity split of the labour-supply shock (RAND Europe RR911).
