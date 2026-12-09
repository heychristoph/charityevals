# Audit: global-south-intervention-research-charityevals, round 11 (scoped verification after merging main)
Result: 0.001609 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: d56f14c71a63511fc14e51e1f77aef11a091bf1a9f1535d3550c3fc3fad60ebe
Rules: 0.11.4
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Default +4%, animal-focused preset ×0.47: main's animal-welfare cause value (#cause:animal-welfare, identical to main's tree), not this model; ranking (trials, then regions and funders level) holds. The 0/0 guard (Codex review) returns 0 instead of NaN when no spending is changed, verified with gs_farm_animal_spending at 0.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.

Re-stamped (9 Dec 2026): Value-preserving at the defaults: the studies' use after year five counts at most half the lifetime when the lifetime is shorter than the years used (max(L - U/2, L/2)), so the result rises with the lifetime at short horizons (Codex review); headline unchanged. Mechanical: headline unchanged, against 911ea5f8.

Re-stamped (9 Dec 2026): Explainer text for the same change: the post-budget use rule spelled out. Mechanical: headline unchanged, against HEAD.
