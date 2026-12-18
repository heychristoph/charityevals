# Audit: international-rescue-committee-charityevals-resettlement, round 9 (scoped verification)

Result: 5.981e-7 daly/$ = 0.0005981 years of healthy life per $1,000 (range 3.25e-4 – 0.001275, 0% of draws at or below zero, as audit-model prints them: the page's); global-health median 0.355 (×0.0017). Verdict: **pass** (0 high, 0 medium, 1 low).
Model-sha: 2a860bc711747eb5b838b149f285d1ff837203ba37cd3916fb667c5c2bed4de0
Rules: 0.19.14
Scope: round 8's lows applied under rule freed-public-money (docs/normalization.md 2.20 as of 0.19.14): `public_dollar_next_use_value` at state and local payers, `public_drawn_in_value` explainer reworded, summary "about two-fifths". Headline 0.0005564 (HEAD, 0.19.12) → 0.0005981 (+7.5%); against round 8's 0.0005877, +1.8%, as round 8's finding 1 predicted. Programmes ($364.1m US, $23.3m Europe, year to September 2025) unchanged.
Preflight: blocking only "no gaps list" (high, pre-existing; out of scope). Two low "generated" lines. audit-model's far-below line is pre-existing.
Previous round: round 8 passed (no open high or medium). Its lows: 1 (payer multiple) resolved, `@public_funds.us_state_local_payer_multiple`, the explainer saying why (federal reception and placement money is set per arrival); 2 (summary share) resolved, legal 112.7 × 0.99 / 270.0 = 41%, "about two-fifths"; 3 (GiveWell wording) resolved.

Checks of the change:
- Formula: `@public_funds.mcpf × $uov_per_ln_consumption / (us_state_local_payer_multiple × @united_states.ce_expenditure_per_person_2024)`, the same expression United Way, the Bail Project and the other US state-and-local readers use, and 2.23's recipe (2.14's survey scale for US payers). 4.96e-5 uov/$; × 387.4m × −0.05 = −962 uov = −18.8 healthy years, 7.0% of `outcome_total`, subtracted.
- Sign: at state and local payers a freed public dollar (9.7e-7 healthy years) is now worth more than a dollar of the work before the step (251.1 / 0.95 / 387.4m = 6.8e-7), so a lower `leverage_funging_adj` raises the result (0.8 → 0.000635, 1.05 → 0.000573). That is the rule working; the explainer doesn't say so (finding 1).
- Text: the summary's other claims and the generated write-up (result live) hold.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `leverage_funging_adj` explainer | Doesn't say that, with the freed state and local money valued at its next use, below 1 now raises the result (as Dogs Trust's explainer says). | scratch runs at 0.8 and 1.05 | Append: "The public money freed (or drawn in) is valued at its next use (public_drawn_in_value, docs/normalization.md 2.20); at state and local payers' cost a freed dollar is worth a little more than a dollar of this work at the defaults, so below 1 raises the result slightly." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@public_funds.mcpf`, `us_state_local_payer_multiple`, `@united_states.ce_expenditure_per_person_2024` | facts (shared) | read | the site's payers' cost of public money (2.14, 2.23) |

## Drivers
Unchanged: `$missing_data_discount`, `$uov_per_daly`, `legal_death_risk`, `svc_counterfactual_adj`, `legal_removal_share`. `leverage_funging_adj` is outside the top 12.

Findings by severity: high 0, medium 0, low 1.

Re-stamped (18 Dec 2026), rule freed-public-money: Audit round text lows applied (explainer wording on funging's sign and GiveWell's scope). Mechanical: headline 0.0005564 → 0.0005981 (+7.5%), 6 rows changed, against HEAD.
