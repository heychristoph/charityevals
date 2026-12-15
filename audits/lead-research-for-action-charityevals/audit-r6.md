# Audit: lead-research-for-action-charityevals, round 6 (re-verification of coverage gap)

Result: 0.027 years of healthy life per $1,000 (was 0.027). Verdict: pass.
Model-sha: 8e962659178639ba5de465b6566e831ff4a55a4eb7c5446c15a9e9f727b27d9e
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap only: Kenya sampling and the study in a further country are the period's lag_share (35%, our estimate), already out of cost_total = spend x overhead x (1 - lag_share); no cost cut (it would count it twice) and the headline does not move.
Previous round: round 5: pass.

| Severity | Finding | Fix |
|---|---|---|
| Low | Checked the cost is not cut twice: cost_total already carries (1 - lag_share) and the gap adds no row. | None needed. |

No open high or medium.
