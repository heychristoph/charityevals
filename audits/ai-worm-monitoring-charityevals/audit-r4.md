# Audit: ai-worm-monitoring-charityevals, round 4
Result: 0.06246 daly/$ = 0.0625 years of healthy life per 1,000 dollars (range 0.000–0.826, 21% of draws at or below zero, as audit-model prints them); cause median as audit-model prints it. Verdict: pass.
Verdict: pass
Model-sha: aa2c2611513e9f9cbd61a8a7b98899bacc40c0b56ad6c5a4e7c3e6f86afd7f7c
Rules: 0.11.1
Scope: scoped verification of the owner's story-wording change (2026-12-09, /tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pass (blocking: none). Lows only: stale generated/distributions.json and simulation-spread notes, pre-existing.
Previous round: round 3 passed; no open high or medium.

Checked: The story formula dropped "/ success_adj": it now reads cost_total / (deaths_averted * total_adj * donor_cost_share) with total_adj including success_adj (organisation_success, failure_money_share, failure_cost_share), and the sentence ends "in expectation, counting the chance the new charity fails". The figure is the unconditional expectation; the step "after ... the chance it fails" and the closing op (cost_total * result / (1000 * deaths_averted * total_adj * donor_cost_share)) still reproduce the result. Words true.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

## Sources checked
None re-fetched: no sourced number changed this round.

## Drivers
Unchanged from the previous round.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
