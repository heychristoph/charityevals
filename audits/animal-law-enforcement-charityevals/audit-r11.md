# Audit: animal-law-enforcement-charityevals, round 11 (scoped verification of rule cattle-transport)
Result: -0.006473 ced/$ = -0.0000383 years of healthy life per 1,000 dollars (range -0.004955 – 0.003041, 93% of draws at or below zero, as audit-model prints them); cause median 0.001863 (×-0.021). Verdict: pass.
Model-sha: d55b37121458d07b28d41e22af2750a600ab3098e4401c3b236f9fd56c14c71c
Rules: 0.17.0
Scope: only what rule cattle-transport changed for this model. The model file and write-up are byte-identical to round 10 (same Model-sha); the headline moved -0.00003571 → -0.0000383 (-7.3%) through shared rows only: the lives-added term inside `$uov_per_ln_consumption` (`payer_uov_per_dollar`, `public_payer_uov_per_dollar`, then `compliance_uov`, `inspection_public_cost_uov`, `people_uov`, `ced_from_uov`).
Preflight: not re-run beyond the check that nothing in the model changed (round 10: one blocking line, no routes list, pre-existing and unchanged).
Previous round (r10): pass, no open high or medium.

Checks:
1. The move is the rule's: no row, value or text changed; the pig benefit (`ced_pig` 0.2245, on the 2026 pig figures) is untouched and the payers' loss (`ced_from_uov` -0.2309) grows as money carries less animal harm. Direction right.
2. Applied as it says: partly. The lives-added rows drop the person-year's cattle share (rule audit finding 1, high there); with the cattle term added in a scratch copy this model is -0.00003772 (the rule's move -5.6% instead of -7.3%). A 1.5% difference: low here, fixed by the shared fix.
3. Text: the summary's hard-coded "(1.03 times)" is the payers' loss over the pig's gain: 0.2309 / 0.2245 = 1.029 now (1.027 before): still right. "about zero, slightly negative" right. The write-up reads its numbers live.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | shared `animal_dalys_per_person_year_*` via `payer_uov_per_dollar` | The lives-added channel leaves out the person-year's cattle share, overstating this model's move. | Scratch copy: -0.0000383 → -0.00003772. | The shared fix (rule audit, finding 1); no edit to this model. | +1.5% |
