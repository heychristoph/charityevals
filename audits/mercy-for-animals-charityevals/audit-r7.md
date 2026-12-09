# Audit: mercy-for-animals-charityevals, round 7 (re-verification of rules coalition-credit and pledge-cost)
Result: 0.5491 ced/$ = 0.003249 years of healthy life per 1,000 dollars (range 6.633e-4 - 0.01694, 1% of draws at or below zero); unchanged by the fix (`git show fa80b24f` touches only `beneficiaries`, `beneficiaries_note` and the `OURS` entry). Result shares by branch at the defaults, recomputed from the row values (ced, net of the cost): hens 73.8% (0.405), broilers 22.2% (0.120 broilers plus 0.0015 Transfarmation), shrimp 4.1% (0.0225); gross of the cost 77.8 / 19.0 / 3.2.
Verdict: fail
Model-sha: 28f97fd07c7877463955bb71d4ebbd023a94ef68af03631d243e8021c75f5c3d
Rules: 0.14.0
Scope: `git show fa80b24f` (the model's `beneficiaries` and `beneficiaries_note`, scripts/beneficiary-countries.ts) against round 6 finding 1, every share recomputed with the engine (`audit-model.ts`, row values at the defaults).
Previous round: round 6 (fail: 1 medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `beneficiaries`, `beneficiaries_note`, scripts/beneficiary-countries.ts | The new shares (hens about 79%, broilers about 17%, shrimp about 4%) copy round 6's figures and do not match the rows. `ced_chicken` (0.5337) is the hens' 2024 stream plus Transfarmation (`hen_sads_2024` 7.779M SADs + `tf_outcome` 0.023M); `ced_chicken_2025` (0.1506) is the enriched-cage hens (`hen_sads_2025` 0.194M) plus the broilers (`br_sads` 1.454M), so the broilers hold 88% of it. Hens: 0.5321 + 0.0177 = 0.5498 gross; broilers 0.1328; Transfarmation 0.0015; shrimp 0.0225. The cost (`ced_from_uov` -0.1576) splits by `hen_compliance_uov` -1378.8 and `br_compliance_uov` -121.2 into -0.1448 hens and -0.0127 broilers. Net shares of 0.5491: hens 0.405 (73.8%), broilers and Transfarmation 0.122 (22.2%), shrimp 4.1%. Hens are 74%, not 79%; broilers 22%, not 17% (the hens' share was overstated by 5 points, as the SADs' 73% had been about right for the hens by luck). The shrimp 4% and the "a fifth of a chicken" remark hold (ced per SAD 0.469 shrimp against 2.155 chicken: 0.22). By country at the model's own splits (hens: US 70%, Brazil 9.6%, Mexico 9.6%, Canada 6%, India 4% of the hens, i.e. the main weights' original proportions; broilers 80% US, 20% Canada via `br_us_share`): USA 0.700, Brazil 0.071, Mexico 0.071, Canada 0.089, India 0.030, world 0.041. The fix's Canada 0.06 is 3 points low, Brazil and Mexico 0.08 are 1 point high, India 0.04 is 1 point high. | row values at defaults (`ced_chicken`, `ced_chicken_2025`, `hen_sads_2024`, `hen_sads_2025`, `br_sads`, `tf_outcome`, `ced_shrimp`, `ced_from_uov`, `hen_compliance_uov`, `br_compliance_uov`, `br_us_share`) | Set `beneficiaries` to {"USA":0.70,"BRA":0.07,"MEX":0.07,"CAN":0.09,"IND":0.03,"world":0.04} and the note to "Hens out of cages (about 74%, net of their compliance cost) ... broilers under the Better Chicken Commitment in the US and Canada (about 22%) ... shrimp ... (about 4%: ...)", in the model and in the `OURS` entry of scripts/beneficiary-countries.ts; run `npx tsx scripts/beneficiary-countries.ts` to carry it to generated files. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared pools | facts/coalition_credit.json | read | unchanged since round 6 |

## Drivers
Unchanged: `daly_per_sad`, `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `chicken_vs_person`, `hen_switches_cap`, `hen_touch_share`.

Preflight: passes (no blocking line); low: simulation out of date.

Sanity check: 0.0032, 2.2x the ranked animal-welfare median, 1% of draws at or below zero; plausible.
