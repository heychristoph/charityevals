# Audit: animal-welfare-academic-research-charityevals, round 9 (scoped verification after merging main)
Result: 0.0007116 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: 42b10f1a24dd99ac58fab3e7b09da25e653994a596dd36b5a29ea5c57c4260e0
Rules: 0.11.3
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Value-preserving: the file differs from main only by this branch's earlier move of values into shared facts (welfare_research); the move is main's rules', verified on main's version.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.
