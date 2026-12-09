# Audit: agent-reputation-layer-charityevals, round 4
Result: 1.457e-5 daly/$ = 0.0146 years of healthy life per 1,000 dollars (range 0.000–0.187, 21% of draws at or below zero, as audit-model prints them); cause median as audit-model prints it. Verdict: pass.
Verdict: pass
Model-sha: fd71ac482c9edb91e9aa4072bd8a21d4b939c9e6c266c06669ba6c21a7e63bb0
Rules: 0.11.1
Scope: scoped verification of the owner's story-wording change (2026-12-09, /tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pass (blocking: none). Lows only: stale generated/distributions.json and simulation-spread notes, pre-existing.
Previous round: round 3 passed; no open high or medium (lows 1-2 are the builder's, not reopened).

Checked: The story formula dropped "/ success_adj": it now reads cost_total / (deaths_averted * total_adj * donor_cost_share), total_adj including success_adj (organisation_success, failure_money_share, failure_cost_share), and the sentence ends "in expectation, counting the chance the new charity fails". The figure is the unconditional expectation; the steps' closing op still reproduces the result. Words true.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

## Sources checked
None re-fetched: no sourced number changed this round.

## Drivers
Unchanged from the previous round.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
