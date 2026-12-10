# Audit: rogue-incident-detection-charityevals, round 6
Scoped verification of the story-wording change (change notes: /tmp/fixnotes/story-fix.md). Previous round passed with no open high or medium. Only the story sentence and step text changed ("if the charity succeeds" to "counting the chance the new charity fails"); no row, input or result changed. Pre-existing preflight lines (missing routes/gaps list, stale generated simulation) are lows outside this round.

The story formula cost_total / (deaths_averted * total_adj * donor_cost_share) no longer divides by success_adj; total_adj includes success_adj, so the figure is the unconditional expectation and "counting the chance the new charity fails" is true. The step text already says the chance of failure is applied. No open high or medium.

Low (pre-existing): generated simulation out of date.
Verdict: pass
Model-sha: 866be4685ed9c139a3fab8800c32bcddb66297f42c34ae6f9ad2643a2e56e016
Rules: 0.11.1

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
