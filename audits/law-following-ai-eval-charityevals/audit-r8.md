# Audit: law-following-ai-eval-charityevals, round 8 (scoped verification)
Result: -0.01605 years of healthy life per $1,000 (range -0.02815 to 9.463e-4, 79% of draws at or below zero)
Verdict: fail
Model-sha: e4bc0ad97361e712c658d62be334847878db7f4ec605ad25e49931803abe58fe
Rules: 0.15.2
Scope: round 7's open medium (line 118 "easier deployment" in the catch-all) and the edit of b4c42945 for it, plus any new high or medium. No source or scope re-audit.
Previous round: round 7 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 7) | write-up | line 118 | Resolved: "easier deployment" removed from the catch-all list and stated as counted in healthy years via {{row:capabilities_dollars_per_dollar}}. | - | none |
| 2 | medium (new, same defect the builder fixed in social-manipulation-evals) | double count | unmodelled_benefits_adj | Its explainer (and route lists near lines 148 and 295, write-up line 51 and 110, 118) still carry "a good score used as a safety stamp, about -3%" (best), while the formula also adds safety_washing_share (formula: `... * (1 + unmodelled_benefits_adj + safety_washing_share + hazard_harm_share)`): the stamp is counted twice, about -3% of the value before the speed-up. | Remove the stamp item from unmodelled_benefits_adj (best and low, explainer), point the route entries and write-up lines 51, 110 to {{row:safety_washing_share}}. | about +3% of the modelled value |

## Checks
- Model unchanged by b4c42945; headline and Model-sha as in round 7.
- Placeholders all name existing rows (checked by script).
- Grep of the write-up: no backfire-included wording, no speed-up share.
