# Audit: ai-consultation-engagement-charityevals, round 13 (scoped verification of rule cattle-lows-fixes)
Result: -0.001551 ced/$ = -0.000009175 years of healthy life per 1,000 dollars (range -0.2222 – 0.03703, 49% of draws at or below zero, as audit-model prints them). Verdict: pass.
Model-sha: 96ec50e6dc1aba8ff872b0a3f25150673a7d177e57cfafca8e7d6b19c7b53675
Rules: 0.19.4
Scope: only what rule cattle-lows-fixes changed for this model. `git diff HEAD~3 -- models/` is empty; the Model-sha is the same as round 12 and the write-up and charity files are unchanged. The headline moved -0.000005609 (0.19.3) to -0.000009175 (0.19.4, -64% in size) through shared rows only: the four lives-added rows `animal_dalys_per_person_year_<g>` (the cattle term now in three parts: dairy by milk, sheep and goats by their meat, beef by beef and buffalo meat), reached via `$uov_per_ln_consumption` and the payers' lost income.
Preflight: passes (no blocking problem); lows only (net-near-zero simulation notes, one route without a share, generated/distributions.json and usage.json out of date until scripts/summaries.ts is rerun).
Previous round (r12): no high or medium. Low 1 (write-up "about 0.018") stays a low.

Checks:
1. The move is the rule's alone and sized as predicted. Model and write-up unchanged (above); the rule audit's r1 finding 4 predicted -5.609e-6 to -9.17e-6; audit-model now prints -9.175e-6. The animals' gain is unchanged by construction; only the payers' loss (`ced_from_uov`) shrinks or grows by hundredths of a per cent, and the net is about 0.026% of the gross (gain 5.9459 chicken days a dollar, net -0.001551), so a 0.01% change in the loss moves the result by tens of per cent. Same situation as round 12.
2. Sign unchanged: negative before and after (-5.609e-6, -9.175e-6), and structural (the loss slightly exceeds the gain at default weights). The draws at or below zero stay 49%; range -0.2222 – 0.03703 (was -0.2221 – 0.03703); tornado ends unchanged to three figures (e.g. `step_vs_reform_cost_ratio` 0.02462 – -0.07039, was 0.02463 – -0.07038).
3. Text not stale. The summary reads the result, the cost per suffering-adjusted day and the loss-to-gain multiple live (`{{result}}`, `{{row:compliance_cost_per_sad}}`, `{{row:sign_turn_weight_multiple}}`, now about 1.0003); "close to zero" and "about half of the draws are at or below zero" hold (49%). The write-up's 3%, 76%, +11%, 10% and 5% are shares of the gross, which the rule does not touch; it names no person-year, cattle share or milk figure. Nothing states the old -5.6e-6.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "The version modelled" | Still "about 0.018 years of healthy life per 1,000 dollars at the ratio's low end"; the tornado gives 0.02462 at `step_vs_reform_cost_ratio` 0.3. Carried from rounds 10 to 12. | Tornado line: `step_vs_reform_cost_ratio 0.3000 – 3.000 → 0.02462 – -0.07039`. | "about 0.025". | Text only |
