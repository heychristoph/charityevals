# Audit: international-rescue-committee-charityevals-resettlement, round 8 (scoped verification)

Result: 5.877e-7 daly/$ = 0.0005877 years of healthy life per $1,000 (range 3.22e-4 – 0.001272, 0% of draws at or below zero, as audit-model prints them: the page's); global-health median 0.355 (×0.0017). Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 780d89f5bf621c841f1dfad8a381f203af7dd9563328c8c6ef12b5ddac286adf
Rules: 0.19.13
Scope: rule freed-public-money (docs/normalization.md 2.20, 18 December 2026). Rows added: `public_dollar_next_use_value` (US federal payers' cost), `public_drawn_in_value` = `program_spend × (leverage_funging_adj − 1) × value`, the bridge `dalys_from_public_drawn_in`; `outcome_total` takes it away. Headline 0.0005564 (HEAD) → 0.0005877 (+5.6%), as the re-stamp line of round 7 says. Programmes ($364.1m US, $23.3m Europe, year to September 2025) unchanged.
Preflight: blocking only "no gaps list" (high, pre-existing since before round 7; out of scope). Two low "generated" lines. audit-model's far-below and spread lines are pre-existing.
Previous round: round 7 passed (no open high or medium).

Checks of the change:
- Classification: right. `leverage_funging_adj` (0.95, 0.8–1.05, both branches): "most of the line is paid by federal, state and local grants ... a donor's dollar fills gaps the grants leave and may partly replace public money". The money freed is public.
- Sign, basis and units: `program_spend` (both branches, both of which take the step) × −0.05 × 3.72e-5 uov/$ = −721 uov = −14.1 healthy years, 5.3% of `outcome_total`; subtracted, so it adds. Correct. The European 6% at the US payers' figure is stated in the explainer; Europe's payers are poorer on the survey scale, so it is slightly low (under 0.3% of the result).
- Text: summary, explainers and the generated write-up hold no figure the change makes wrong beyond finding 2.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | `public_dollar_next_use_value` | Reads the federal payer multiple (1.4). The public money a donor's dollar can displace is mostly the discretionary state and local grants the explainer names ($35m allocated in state and local budgets in 2025); federal reception and placement and ORR money is set per arrival and does not fall when private money rises. | `leverage_funging_adj` explainer; facts/public_funds.json `us_state_local_payer_multiple` (1.05) | Use `@public_funds.us_state_local_payer_multiple` for the displaced share, or a judged federal share (e.g. 0.3, 0.1–0.6) mixing the two multiples, and say which in the explainer. | +1.8% at all state and local (0.0005877 → 0.0005981) |
| 2 | low | presentation | summary | "About half the result is the legal branch": 112.7 × 0.99 / 265.3 = 42% now (44% at HEAD). | rows `legal_dalys`, `outcome_total` | "About two-fifths of the result". | none |
| 3 | low | presentation | `public_drawn_in_value` explainer | The GiveWell wording ("as GiveWell counts other philanthropic money as cost") overstates GiveWell: its funging scenarios cover only governments and the Global Fund/PMI, and it has no scenario for a private funder's money freed. | GiveWell CEA release notes 2017 V5, change 16 | "GiveWell's funging step covers only governments' and multilaterals' money and counts other philanthropic money as cost; the site does the same." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@public_funds.*`, `@united_states.ce_expenditure_per_person_2024` | facts (shared) | read | the site's payers' cost of public money (2.14, 2.23) |
| GiveWell's funging practice | files.givewell.org CEA_release_notes_2017_V5.pdf | verified | scenarios only government / Global Fund replacing the charity |

## Drivers
Unchanged by this change: `$missing_data_discount`, `$uov_per_daly`, `legal_death_risk`, `svc_counterfactual_adj`, `legal_removal_share`. `leverage_funging_adj` is outside the top 12; it now barely moves the result, since a freed public dollar (7.3e-7 healthy years) is worth about what a dollar of the work is (6.8e-7 before the step).

Findings by severity: high 0, medium 0, low 3.
