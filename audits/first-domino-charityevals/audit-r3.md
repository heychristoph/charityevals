# Audit: first-domino-charityevals, round 3

Result: 0.02310 uov/$ = 0.4525 years of healthy life per 1,000 dollars (range 0.01455–3.267, 4% of draws at or below zero, as audit-model prints them: the page's); cause median 0.8579 (×0.53). Verdict: pass.
Model-sha: 7a921fb06f5f3dddb769c2131106323c7d171b0ee2bb1aa96164bef9b27ea150
Rules: 0.8.0
Scope: unchanged from rounds 1 and 2. This is an idea model of First Domino's own plan (policy-research-meta; build-idea-cea). The dollar is a dollar of its first five years' budget, $2.36M. That gives 19 projects started and 9.5 organisations founded, two thirds of them talent organisations. No accounts exist yet.
Preflight: pass. Two lows, both expected: generated/distributions.json and generated/usage.json are stale (`npx tsx scripts/summaries.ts`). audit-model: 0 lint findings, no invariant violated.
Previous round: r2 (0 high, 1 medium, 5 low). This is a scoped verification of each round-2 finding and of what the fixes changed. R2-2 touched a money row, so I recomputed the live rows and the route shares on this model.

## Round-2 findings

| r2 # | Severity | Status | Check |
|---|---|---|---|
| R2-1 | medium | **resolved** | The `cost`, `reach`, `effect` and `adjustments` section explainers now read word for word as round 2 proposed. None of the carried-over text remains: no AI engineer, no compute credits, no Ambitious Impact record, no "AI-first charities". The `moved_money`, `careers`, `outcome` and `donor` section texts are the shared ones and fit this model. |
| R2-2 | low | fixed | The costs are split by organisation type. `founded_talent_costs_value` = spending × `talent_org_share` × budget × `prior_dollar_value` × `mobiliser_share`, live 2,235. `founded_giving_costs_value` = spending × `giving_org_share` × budget × `gh_prior_dollar_value` × `mobiliser_share`, live 3,965. `founded_costs_value` is their sum, 6,200, and it is subtracted once in `founding_value`. `giving_org_share = 1 - talent_org_share` (0.33) has no range of its own, so it moves with the talent share. `gh_money_moved` reads it too. The result went from 0.4742 to 0.4525 (−4.6%), as round 2 predicted. |
| R2-3 | low | fixed | A `gaps` entry is added: "Bequests recorded by partner effective giving organisations", left out, with direction and size ("about 8% if half the giving money is recorded by partners"). The write-up's "What isn't modelled" has the matching "Credit shared with partner giving organisations" line. |
| R2-4 | low | fixed | `founded_missing_data_adj` now multiplies `moved_value`, not `gh_money_moved`. It is applied once, as before, so the result did not change. Both of the story's counts (careers 0.021 and donations $52.7 per $1,000, "caused") are now before the missing-data step. The write-up's "Ceiling" sentence ("before the missing-data discount") is now true for both. |
| R2-5 | low | fixed | (a) `founding_side_harms`, (b) `moved_dollar_value` and (c) `money_moved` carry the proposed texts. |
| R2-6 | low | fixed | The write-up now says "the result fell by about a third". The result is no longer typed. 0.666 → 0.474 is −29%, which is close enough. |

## Changes checked beyond the findings

- **Route shares** (shares of the result, live): careers 46,917 × 0.802 / 54,524 = 0.69. Giving 18,888 × 0.802 / 54,524 = 0.28. Costs −6,200 × 0.802 / 54,524 = −0.09. Catch-all benefits 0.18 × 59,605 × 0.802 / 54,524 = 0.16. Harms −0.04 × the same = −0.04. They sum to 1.00. The `routes` shares (0.69, 0.28, 0.09) and their notes ("about 47,000", "$124,000 caused … about 19,000", "about 6,200 units of value off") match. So does the write-up's route table.
- **Chance of no good or harm** rose from 1% to 4% of draws. I traced it to R2-2. The giving organisations' running costs are now valued at GiveDirectly (0.0293 per dollar against 0.0081), so they weigh about three times as much. Costs, unlike the outcomes, take no missing-data discount. So draws with a low missing-data discount and a high `@meta.prior_vs_cash` now turn negative more often. This follows from the site's rules, so it is not a finding.
- **No new high or medium.** The new rows read shared rows only (`prior_dollar_value`, `gh_prior_dollar_value`, `mobiliser_share`, `$missing_data_discount`). There is no retyped number, no range on a remainder, and no step applied twice. The sign is unchanged. The summary, `theoretical` and the story read live values. No site text compares with other charities or a median.
- **Sources.** No changed number depends on a source, so nothing was fetched. The new rows are arithmetic on rows verified in rounds 1 and 2.

## New findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R3-1 | low | presentation | write-up "What drives the result" | Two swing descriptions are slightly stale after R2-2. The mobiliser's share now moves the result from 0.066 to 2.04, but the write-up says "about 0.07 to 2.1". Career changes a year now move it 0.203 to 0.987 (4.9×), but the write-up says "about fourfold". | audit-model tornado, this round. | Write "from about 0.07 to 2" and "about fivefold". | none |

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| (none re-fetched) | | | No number that changed this round rests on a source. Rounds 1 and 2 cover the anchors. |

## Drivers

1. `mobiliser_share` (slider, 5% to 100%: 0.066 to 2.04). A site setting.
2. `$missing_data_discount` (slider: 0.044 to 1.09).
3. `careers_per_org_year` (judgment, 3 to 25: 0.203 to 0.987), anchored on HIP's and CFI's counts.
4. The shared career figures `@meta.career_forgone_pay_default` and `@meta.career_counterfactual_share_default` (judgments: 0.215 to 0.809 each).
5. `org_years_running` (judgment, 3 to 12: 0.233 to 0.821). `giving_moved_per_org_year` (0.338 to 1.169) and `founding_counterfactual_share` (0.226 to 0.724) are close behind.

What would most improve the model: Profesionales con Impacto's own count of career changes from a first cohort, in place of `careers_per_org_year`'s anchor.

Counts: 0 high, 0 medium, 1 low.

Verdict: pass.
