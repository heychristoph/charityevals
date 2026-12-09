# Audit: global-south-intervention-research-charityevals, round 11 (scoped verification after merging main)
Result: 0.001609 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: 23db8fb955e7d171c46aa29db9d2f209f7742ab86feb21d2d4649e1fa17bf29a
Rules: 0.11.4
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Default +4%, animal-focused preset ×0.47: main's animal-welfare cause value (#cause:animal-welfare, identical to main's tree), not this model; ranking (trials, then regions and funders level) holds. The 0/0 guard (Codex review) returns 0 instead of NaN when no spending is changed, verified with gs_farm_animal_spending at 0.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.
