# Audit: law-following-ai-eval-charityevals, round 9 (scoped verification)
Result: -0.01596 years of healthy life per $1,000 (range -0.02830 to 0.001216, 78% of draws at or below zero); round 8: -0.01605 (range -0.02815 to 9.463e-4, 79%)
Verdict: pass
Model-sha: 7eab71c5699b6a564fea361e293fd2e7e84ca90b61dd9abe10e191766087f889
Rules: 0.15.2
Scope: commit b874cf4b (false assurance / safety stamp moved out of unmodelled_benefits_adj into the shared safety_washing_share): the double count, the new best and range of unmodelled_benefits_adj against its explainer, routes, gaps and write-up, typed numbers the change touched, and any new high or medium. No source or scope re-audit.
Previous round: round 8 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 8) | double count | unmodelled_benefits_adj | Resolved: the safety-stamp item is out of the explainer, best (-8% to -5%) and low (-20% to -15%); the route (line 290) points to safety_washing_share as modelled; the gap entry is removed; write-up lines 51, 110 and 118 point to {{row:safety_washing_share}}. The explainer's items now sum to about -4.85%, matching -5%. | - | result about 0.6% less negative |
| 2 | low | write-up | line 110 | 'A good score can be used as a safety stamp' is a description of the harm, now priced in the shared row; fine. | - | none |

## Checks
- Remaining items in the explainer: +0.15, +2, -3, -2, -2 = -4.85%, best -5%; range -15% to +12% stays a judgment range.
- Headline from audit-model.ts (-0.01596); the move from round 8 (-0.01605) is the removed -3% on the pre-speed-up value.
- No typed number was touched by the change.
- Placeholders in the model and write-up all name existing rows (checked by script).
- Grep of model and write-up: no sentence says the AI cut includes Rethink's backfire chance (the remaining 'backfire step included' text is on the pandemic and nuclear rows, where it is true), and no speed-up share.
- safety_washing_share is in the formula of the result; the item no longer appears in the catch-all list, its route points to it as modelled, and its gap entry is gone.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
