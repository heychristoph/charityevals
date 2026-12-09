# Audit: animal-simulation-data-charityevals, round 6
Result: 0.1279 ced/$ = 3.393e-4 years of healthy life per 1,000 dollars (range 0.000–0.00852, 83% of draws at or below zero, as audit-model prints them); cause median as audit-model prints it. Verdict: pass.
Verdict: pass
Model-sha: fda78ff72586c92eb8ed43ff9aac143e16d9f1c3ec5b911362333b8737e89570
Rules: 0.10.1
Scope: scoped verification of the owner's story-wording change (2026-12-09, /tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pass (blocking: none). Lows only: stale generated/distributions.json and simulation-spread notes, pre-existing.
Previous round: round 5 passed; no open high or medium.

Checked: The sentence now ends "counting the chance its data is adopted and the chance the new charity fails" (was "... if the charity succeeds"). The figure 1000 * collisions_averted / cost_total reads collisions_averted = units_affected_per_year * p_success * discounted_years * total_adj, and total_adj includes success_adj. The step text ("after the chance of adoption, the adjustments and the chance the charity fails") matches. An expectation, so the words are true.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

## Sources checked
None re-fetched: no sourced number changed this round.

## Drivers
Unchanged from the previous round.
