# Audit: ai-consultation-engagement-charityevals, round 5
Result: 0.2823 ced/$ = 7.488e-4 years of healthy life per 1,000 dollars (range -0.165–0.101 ced/$, 52% of draws at or below zero, as audit-model prints them); cause median as audit-model prints it. Verdict: pass.
Verdict: pass
Model-sha: 7cf1dd3a9c7251dd726db1a0426920391e393c3626bd7ff4284a72d283b0ea53
Rules: 0.10.1
Scope: scoped verification of the owner's story-wording change (2026-12-09, /tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pass (blocking: none). Lows only: stale generated/distributions.json and simulation-spread notes, pre-existing.
Previous round: round 4 passed (name-only re-stamp); no open high or medium.

Checked: The story sentence ends "counting the chance the new charity fails" (steps' text unchanged). The figure is 1000 * (ced_chicken + ced_pig + ced_fish): sads_per_dollar = outcome_total / cost_total, and outcome_total = downstream_value * total_adj, where total_adj includes success_adj (organisation_success survival, failure_money_share, failure_cost_share). So the figure is an expectation that already includes the shared success step; the words are true.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

## Sources checked
None re-fetched: no sourced number changed this round.

## Drivers
Unchanged from the previous round.
