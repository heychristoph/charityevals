# Audit: dogs-trust-charityevals-rabies, round 5

Result: 0.01204 uov/$ = 0.2358 years of healthy life per $1,000 (range 0.0762–0.758, 0% of draws at or below zero, as audit-model prints them: the page's); global-health median 0.355 (×0.66). Verdict: pass (0 high, 0 medium, 1 low).
Model-sha: 3e884b9cd6fff4ddc4d7827fb9d539f5d09787b25c94fcb3ab6d4ad5a1e0b7ef
Rules: 0.19.14

Scope: a scoped verification of round 4's fix (rule freed-public-money, docs/normalization.md 2.20 as of 0.19.14). Rows changed: `public_dollar_next_use_value` (formula), `india_dose_share` (new judgment), `leverage_funging_adj` and `public_drawn_in_value` (explainers). Headline 0.2102 (HEAD, 0.19.12) → 0.2358 (+12.2%); against round 4's 0.2137, +10.3%, as round 4's finding 1 predicted (0.2358). Programmes, year and spending unchanged.
Preflight: blocking only "no gaps list" (high, pre-existing; out of scope). Two low "generated" lines (simulation and usage not regenerated).
Previous round: finding 1 (high, units) resolved: `public_dollar_next_use_value` = `(india_dose_share × @givewell_shared.cf_value_government_india + (1 − india_dose_share) × @givewell_shared.cf_value_government) × $government_value_multiplier` = (0.5 × 0.00123 + 0.5 × 0.005057) × 11.6 = 0.0365 uov/$, the fix as written. Finding 3 (low, GiveWell wording) resolved. Finding 2 (low, the freed money not discounted for the wait) not applied; lows don't re-open a round.

Checks of the change:
- Units: right. `cf_value_government` and `cf_value_government_india` are in GiveWell's units; `$government_value_multiplier` (2.27, health split: rabies control is health spending) puts them on the site's scale, as the 37 other plain reads of `cf_value_government` in models/ and the one other read of the India figure with the health multiplier do. `outcome_total` is in the site's uov (0.01204 × 1000 / 51.06 = 0.2358).
- `india_dose_share` 0.5 (0.4–0.6): anchored on the model's beneficiary mix (IND 0.5, from Mission Rabies' 2025 review, "India over half"). The rest takes the standard figure, as 2.20 says (a country figure only where GiveWell has one).
- Sign-flip claim: verified. Before the step, a programme dollar does 1.027e5 / 0.95 / 6.877e6 = 0.0157 uov; a freed government dollar is worth 0.0365 (2.3×, "about twice"). audit-model's tornado: `leverage_funging_adj` 0.85 → 0.2650, 1.05 → 0.2066, so lower raises the result, as both explainers say. The joint low of the model's own ranges is now just below zero (−0.010): money drawn in at 1.05 outweighs the work at every input's low end at once; 0% of the simulation's draws are at or below zero.
- Text: the summary names no driver or share the change moves; both write-ups (dogs-trust-charityevals.md, the generated rabies page) show the result live. Nothing made wrong.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `public_dollar_next_use_value` explainer | "its African-government figure for the rest": the rest is Malawi and Guinea (0.30) but also Cambodia, Bangladesh, Timor-Leste and Laos (0.20). The standard figure is right for them (2.20: the country figure only where GiveWell has one); the wording isn't. | `beneficiaries` | "GiveWell's standard figure (from its African programme countries) for the other countries". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@givewell_shared.cf_value_government` | GiveWell ITN CEA DRC 2027-29, Inputs!H235 (fact's source) | fact as stored (verified in round 4) | 0.005057, GiveWell units |
| `@givewell_shared.cf_value_government_india` | GiveWell in-line chlorination CEA (India) 2023, Inputs!H282 | fact as stored | 0.00123, GiveWell units |
| `india_dose_share` anchor | Mission Rabies 2025 review (via `beneficiaries_note`) | as cited | judgment |

## Drivers
Unchanged: `$missing_data_discount`, `incidence_ratio`, `coverage_sustainment_adj`, `daly_per_child_death`, `goa_deaths_averted`. `leverage_funging_adj` is ninth (0.2066–0.2650), now with the sign the rule gives it.

Findings by severity: high 0, medium 0, low 1.

Re-stamped (18 Dec 2026), rule freed-public-money: Audit round text lows applied (explainer wording on funging's sign and GiveWell's scope). Mechanical: headline 0.2102 → 0.2358 (+12%), 6 rows changed, against HEAD.
