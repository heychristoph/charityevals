# Audit: mercy-for-animals-charityevals, round 8 (re-verification of rules coalition-credit and pledge-cost)
Result: 0.5491 ced/$ = 0.003249 years of healthy life per 1,000 dollars (range 6.633e-4 - 0.01694, 1% of draws at or below zero); unchanged by the fix (`git show 34215f5d` touches only `beneficiaries`, `beneficiaries_note` and the `OURS` entry, besides generated files and audit notes). Result shares by branch at the defaults, recomputed from the row values (ced, net of the cost): hens 73.8% (0.405), broilers and Transfarmation 22.2% (0.122), shrimp 4.1% (0.0225).
Verdict: pass
Model-sha: 1106117d9695f95500956d651f36a70093ef1b2ffc4ef00ed5166e6d1014a235
Rules: 0.14.0
Scope: `git show 34215f5d -- models/animal-welfare/mercy-for-animals-charityevals.json scripts/beneficiary-countries.ts` against round 7 finding 1 (its exact fix), every share recomputed with the engine (`audit-model.ts`, row values at the defaults).
Previous round: round 7 (fail: 1 medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | Round 7 finding 1 is fixed as specified. `beneficiaries` is {"USA":0.70,"BRA":0.07,"MEX":0.07,"CAN":0.09,"IND":0.03,"world":0.04}, the note says hens about 74% (net of their compliance cost), broilers about 22% (with Transfarmation), shrimp about 4%, and the model and the `OURS` entry of scripts/beneficiary-countries.ts carry the same values and text. The rows agree: hens 0.5321 (`ced_chicken` 0.5337 less Transfarmation 0.0015) + 0.0177 (share of `ced_chicken_2025` by `hen_sads_2025` 0.194M of 1.648M) = 0.5498 gross; broilers 0.1328; shrimp 0.0225; the cost -0.1576 splits by `hen_compliance_uov` -1378.7 and `br_compliance_uov` -121.2 into -0.1448 hens and -0.0127 broilers. Net: hens 0.405 (73.8%), broilers and Transfarmation 0.1216 (22.1%), shrimp 0.0225 (4.1%), total 0.5491. By country (hens 0.405 at the model's splits, broilers 80% US and 20% Canada via `br_us_share` 0.8): USA 0.70, Brazil 0.07, Mexico 0.07, Canada 0.09, India 0.03, world 0.04, all equal to the stored shares to two decimals. | row values at defaults (`ced_chicken`, `ced_chicken_2025`, `hen_sads_2024`, `hen_sads_2025`, `br_sads`, `tf_outcome`, `ced_shrimp`, `ced_from_uov`, `hen_compliance_uov`, `br_compliance_uov`, `br_us_share`); `audit-model.ts` reports 0 findings | none | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared pools | facts/coalition_credit.json | read | unchanged since round 7 |

## Drivers
Unchanged: `daly_per_sad`, `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `chicken_vs_person`, `hen_switches_cap`, `hen_touch_share`.

Preflight: passes (no blocking line).

Sanity check: 0.0032, 2.6x the ranked animal-welfare median (0.001231), 1% of draws at or below zero; plausible.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
