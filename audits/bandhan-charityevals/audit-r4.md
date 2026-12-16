# Audit: bandhan-charityevals, round 4 (re-verification of coverage gap)

Result: 0.25 years of healthy life per $1,000 (was 0.25). Verdict: pass.
Model-sha: db6dfdffe8985acbbc0c3b9c646d70329225ca7cd1df4997f6b6abe0b332c838
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap only: the training sold to Bandhan Bank (INR 111.2M x 0.9 cost share) is already out of the cost (fee_services_share in program_spend), so the cost is unchanged and the headline does not move. Gap share 0.092 = INR 100.1M / INR 1,088.1M programme spending.
Previous round: round 3: pass.

| Severity | Finding | Fix |
|---|---|---|
| Low | The gap share was rounded to 0.09; the note computes 9.2%. | Set to 0.092. |
| Low | Cost already excludes the work (program_spend = program_expenses x (1 - fee_services_share)), so no cost cut was needed or made; the note says so. | None needed. |

No open high or medium.

Re-stamped (16 Dec 2026): the left-out gap for training sold to Bandhan Bank removed: that work is paid by the bank's fee, not by donations, and the cost already excludes it (fee_services_share), so it is not uncovered donated spending (coverage 91% -> 100%). Mechanical: headline unchanged.
