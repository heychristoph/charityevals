# Audit: labri-charityevals, round 5 (re-verification of coverage gap)

Result: 0.73 years of healthy life per $1,000 (was 0.73). Verdict: pass.
Model-sha: e9616ebff2ae79aebf1639122b350ab601861eaca97727adfb34087291310d07
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap only: Cambodia scoping, the ADB research project and the tool beyond the Philippines are the period's lag_share (20%, our estimate), already out of cost_total = spend x overhead x (1 - lag_share); no cost cut (it would count the cut twice) and the headline does not move.
Previous round: round 4: pass.

| Severity | Finding | Fix |
|---|---|---|
| Low | Checked the cost is not cut twice: cost_total already carries (1 - lag_share) and the gap adds no row. | None needed. |

No open high or medium.
