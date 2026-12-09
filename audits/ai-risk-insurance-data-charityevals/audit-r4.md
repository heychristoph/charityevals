# Audit: ai-risk-insurance-data-charityevals, round 4
Result: 3.614e-6 daly/$ = 0.0036 years of healthy life per 1,000 dollars (range 0.000 to 0.04252, 22% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Verdict: pass
Model-sha: 4cd2e438f1bce8c9a5ef26ad0546606c55c288205fbb4245bb326c72aacaef54
Rules: 0.11.1
Scope: unchanged. Idea model (theoretical). Scoped check of one change: the story wording "if the charity succeeds" became "counting the chance the new charity fails" (/tmp/fixnotes/story-fix.md). No row, input or result changed.
Preflight: pass (low: distributions.json out of date, pre-existing)
Previous round: round 3 passed with no open high or medium.

No new high or medium. The story figure `cost_total / (deaths_averted * total_adj * donor_cost_share)` now includes `total_adj`, which contains `success_adj` (row `total_adj` = ... * `success_adj`), so it is the unconditional expectation and "counting the chance the new charity fails" is true. Only the sentence dropped `/ success_adj`; no row changed, result unchanged (0.003614). Step arithmetic is consistent: step 3 applies `total_adj * donor_cost_share` (its text names the chance it fails) and step 4's ratio closes to `result`.

Carried-over low from round 3 (not reopened): the `ai_misuse_value_share` explainer says '10%' where the fact is 0.08.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
